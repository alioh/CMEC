# -*- coding: utf-8 -*-
"""Builds the static CMEC site into dist/ (the folder that is committed to GitHub Pages).

Every page exists in Arabic (/CMEC/...) and English (/CMEC/en/...). All pages share:
  - assets/cmec.css and assets/cmec.js (the interactive app; one copy, cached)
  - the static, crawlable text from site_content.py (one translations file for both languages)
Run:  python3 build.py
"""
import json, subprocess, html, re, hashlib, os, shutil
from site_content import SITE, DISCLAIMER, SOURCES, AUTHOR, P, ORDER, EXAMPLE

URL = "https://alioh.github.io/CMEC/"
GA_ID = "G-NXDBXQYVGG"
PUBLISHED = "2026-12-10"   # first public commit
MODIFIED = "2026-12-23"    # last content change (update when page text changes)
# Google Search Console HTML-file verification: set to ("googleXXXX.html", "google-site-verification: googleXXXX.html")
GSC_VERIFICATION = None
# Google Search Console meta-tag verification (added to the Arabic home page /CMEC/ only)
GSC_META = '<meta name="google-site-verification" content="gbu-u2MGIQ5LHElnj4eJzDLq25MNBeVJpCPSyAx6qXQ" />'

SRC = os.path.dirname(os.path.abspath(__file__))
# Output: dist/ when run from a working folder; the repo root when run from the repo's src/ folder
DIST = os.environ.get("CMEC_OUT") or (os.path.dirname(SRC) if os.path.basename(SRC) == "src" else os.path.join(SRC, "dist"))
E = lambda s: html.escape(str(s), quote=True)
TAGS = re.compile(r"<[^>]+>")
plain = lambda s: html.unescape(TAGS.sub("", s))

# ---------- inputs ----------
app_html = open(os.path.join(SRC, "app.html"), encoding="utf-8").read()
data_js = "\n".join(open(os.path.join(SRC, f), encoding="utf-8").read() for f in ["data.js", "cases.js", "guide.js", "quiz.js"])
app_js = open(os.path.join(SRC, "app.js"), encoding="utf-8").read()

dump = re.sub(r"(^|\n)const ", r"\1var ", data_js) + """
;process.stdout.write(JSON.stringify({PHASES,LESSONS,CASES:Object.fromEntries(Object.entries(CASES).map(([k,c])=>[k,{sumAr:c.sumAr,sumEn:c.sumEn}])),nq:QUIZ.length,nd:QUIZ_DESC.length,SCI_TOPICS,QUIZ_SOURCES}))"""
D = json.loads(subprocess.run(["node", "-"], input=dump, capture_output=True, text=True, check=True).stdout)

css = re.search(r"<style>(.*?)</style>", app_html, re.S).group(1)
css += """
/* static, crawlable page text */
.col{min-width:0}
.seo .card h2{margin-top:0}.seo h3{margin:16px 0 4px;font-size:16px}.seo p{line-height:1.9}
.seo ul,.seo ol{padding-inline-start:22px;line-height:1.9}.seo li{margin:4px 0}
.crumbs{font-size:13px;color:var(--ink2);margin:0 2px 10px}.crumbs a{color:inherit}.crumbs span[aria-current]{color:var(--ink)}
.intro h1{margin:0 0 8px;font-size:26px;line-height:1.4}.intro p{margin:6px 0;color:var(--ink2)}
.faq h3{font-size:15.5px}.faq p{margin:2px 0 10px;color:var(--ink2)}
.toollinks{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;list-style:none;padding:0!important}
.toollinks a{display:block;padding:10px 12px;border:1px solid var(--line);border-radius:10px;text-decoration:none;color:var(--ink);background:var(--surface2)}
.toollinks a b{display:block}.toollinks a span{font-size:13px;color:var(--ink2)}
.srcs-list li{margin:6px 0}.upd{font-size:13px;color:var(--ink2)}
a.hcard{text-decoration:none}a.iconbtn{text-decoration:none;color:inherit}
body.offpage .seo{display:none}
@media print{.seo{display:none}}
"""
fonts = "\n".join(l for l in app_html.splitlines() if "fonts.g" in l)
chrome = app_html[app_html.index('<header class="topbar">'):app_html.index('<script>/*DATA*/</script>')]
bundle = data_js + "\n" + app_js
ver = hashlib.sha1((css + bundle).encode()).hexdigest()[:10]

# ---------- helpers ----------
def path_of(key): return "" if key == "home" else key + "/"
def abs_url(key, lang): return URL + ("en/" if lang == "en" else "") + path_of(key)
def root_of(key, lang): return "../" * ((lang == "en") + (key != "home")) or "./"
def rel(key, lang, from_key, from_lang): return root_of(from_key, from_lang) + ("en/" if lang == "en" else "") + path_of(key)
def crumb(key, lang): return P[key][lang].get("crumb") or SITE[lang]["home"]
def otherlang(lang): return "en" if lang == "ar" else "ar"

SHORT = {
 "checklist": ("قائمة التحقق الكاملة بست مراحل مع مالك وموعد لكل بند.", "The full six-phase checklist with an owner and due date for every item."),
 "capacity-calculator": ("احسب السعة الآمنة بطريقة الدليل الأخضر واعرف القيد الحاكم.", "Calculate safe capacity with the Green Guide method and find the governing constraint."),
 "raci-matrix": ("من ينفّذ ومن يملك القرار في كل قرار، مع فحص الأخطاء.", "Who does and who owns each decision, with error checks."),
 "risk-assessment": ("مصفوفة الاحتمالية × الأثر، وخريطة التبعات ونقطة الرافعة.", "Likelihood × impact matrix, consequence map and leverage point."),
 "evacuation-plan": ("سعة الإخلاء الطارئ وبروتوكول الإخلاء بأربع مراحل.", "Emergency evacuation capacity and the four-stage protocol."),
 "event-day": ("مستويات الإنذار، مؤقت القرار 5 دقائق، وسجل القرارات.", "Alert levels, a 5-minute decision timer and a decision log."),
 "crowd-disasters": ("ست كوارث حشود موثّقة ودروسها لمدير الحشود.", "Six documented crowd disasters and their lessons."),
 "quiz": ("أسئلة تدريبية مع الإجابات والتعليل.", "Practice questions with answers and reasoning."),
 "about": ("من بنى الموقع، ومصادره، وإخلاء المسؤولية.", "Who built the site, its sources and the disclaimer."),
}

def block(items):
    out = []
    for it in items:
        if isinstance(it, tuple):
            tag, lis = it
            out.append(f"<{tag}>" + "".join(f"<li>{x}</li>" for x in lis) + f"</{tag}>")
        else:
            out.append(f"<p>{it}</p>")
    return "".join(out)

def calc_example():
    x = EXAMPLE
    valid = x["built"] - x["oos"]; hold = valid * x["S"] * x["P"]
    entry = x["gates"] * min(660, x["rate"])
    flow = sum(c * w * r for c, w, r in x["exits"]); exitc = flow * 8; emerg = flow * x["evac"]
    caps = {"hold": hold, "entry": entry, "exit": exitc, "emerg": emerg}
    gov = min(caps, key=caps.get)
    return dict(valid=valid, hold=hold, entry=entry, flow=flow, exit=exitc, emerg=emerg, safe=caps[gov], gov=gov)

def n(v): return f"{round(v):,}"

def example_html(lang):
    x, r = EXAMPLE, calc_example()
    (c1, w1, r1), (c2, w2, r2) = x["exits"]
    if lang == "ar":
        gov = {"hold": "سعة الاستيعاب", "entry": "سعة الدخول", "exit": "سعة الخروج", "emerg": "سعة الإخلاء الطارئ"}[r["gov"]]
        return (f"<p>ملعب سعته الإنشائية {n(x['built'])} مقعد، منها {n(x['oos'])} خارج الخدمة، وعامل S = {x['S']} وعامل P = {x['P']}، وفيه {x['gates']} بوابة بمعدل {x['rate']} شخصاً في الساعة، و{c1} مخرجاً بدرج عرض كل منها {w1} م، و{c2} مخارج مستوية عرض كل منها {w2:g} م، وزمن الإخلاء الطارئ {x['evac']} دقائق.</p>"
                f"<ol><li>سعة الاستيعاب = ({n(x['built'])} − {n(x['oos'])}) × {x['S']} × {x['P']} = <b>{n(r['hold'])}</b></li>"
                f"<li>سعة الدخول = {x['gates']} × {x['rate']} = <b>{n(r['entry'])}</b></li>"
                f"<li>معدل التدفق = ({c1} × {w1} × {r1}) + ({c2} × {w2:g} × {r2}) = <b>{n(r['flow'])}</b> شخصاً في الدقيقة</li>"
                f"<li>سعة الخروج = {n(r['flow'])} × 8 = <b>{n(r['exit'])}</b></li>"
                f"<li>سعة الإخلاء الطارئ = {n(r['flow'])} × {x['evac']} = <b>{n(r['emerg'])}</b></li></ol>"
                f"<p><b>السعة الآمنة المعتمدة = {n(r['safe'])}</b>، والقيد الحاكم هو {gov}. لرفعها يجب زيادة عرض المخارج أو عددها، لأن زيادة البوابات لن تغيّر النتيجة.</p>")
    gov = {"hold": "holding capacity", "entry": "entry capacity", "exit": "exit capacity", "emerg": "emergency evacuation capacity"}[r["gov"]]
    return (f"<p>A stadium with a built capacity of {n(x['built'])} seats, {n(x['oos'])} of them out of service, S = {x['S']} and P = {x['P']}, {x['gates']} gates at {x['rate']} people per hour, {c1} stairway exits {w1} m wide each, {c2} level exits {w2:g} m wide each, and an emergency evacuation time of {x['evac']} minutes.</p>"
            f"<ol><li>Holding capacity = ({n(x['built'])} − {n(x['oos'])}) × {x['S']} × {x['P']} = <b>{n(r['hold'])}</b></li>"
            f"<li>Entry capacity = {x['gates']} × {x['rate']} = <b>{n(r['entry'])}</b></li>"
            f"<li>Exit flow rate = ({c1} × {w1} × {r1}) + ({c2} × {w2:g} × {r2}) = <b>{n(r['flow'])}</b> people per minute</li>"
            f"<li>Exit capacity = {n(r['flow'])} × 8 = <b>{n(r['exit'])}</b></li>"
            f"<li>Emergency evacuation capacity = {n(r['flow'])} × {x['evac']} = <b>{n(r['emerg'])}</b></li></ol>"
            f"<p><b>Approved safe capacity = {n(r['safe'])}</b>, and the governing constraint is {gov}. To raise it, exit width or the number of exits must increase; adding gates would not change the result.</p>")

def checklist_html(lang):
    crit = " <small>(حرج)</small>" if lang == "ar" else " <small>(critical)</small>"
    out = []
    for i, p in enumerate(D["PHASES"], 1):
        g = p["goalAr"] if lang == "ar" else p["goalEn"]
        s = f'<section class="card"><h2>{i}. {E(p[lang])}</h2><p>{E(g)}</p>'
        for gr in p["groups"]:
            s += f"<h3>{E(gr[lang])}</h3><ul>" + "".join(f"<li>{E(it[1] if lang == 'ar' else it[2])}{crit if it[3] else ''}</li>" for it in gr["items"]) + "</ul>"
        out.append(s + "</section>")
    return "".join(out)

def cases_html(lang):
    out = []
    lab = ("السبب الجذري", "المؤشر المغفل", "الأداة لمنع التكرار", "اقرأ الحالة كاملة") if lang == "ar" else ("Root cause", "Ignored signal", "Tool to prevent it", "Read the full case")
    for k, c in D["LESSONS"].items():
        A = lambda a, e: c[a] if lang == "ar" else c[e]
        summ = D["CASES"].get(k, {}).get("sumAr" if lang == "ar" else "sumEn", "")
        out.append(f'<section class="card" id="lesson-{k}"><h2>{E(A("ar","en"))}</h2><p>{E(summ)}</p>'
                   f'<ul><li><b>{lab[0]}:</b> {E(A("rootAr","rootEn"))}</li><li><b>{lab[1]}:</b> {E(A("sigAr","sigEn"))}</li><li><b>{lab[2]}:</b> {E(A("toolAr","toolEn"))}</li></ul>'
                   f'<p><b>{E(A("lessonAr","lessonEn"))}</b></p><p><a href="#case={k}" data-case="{k}">{lab[3]} ←</a></p></section>'.replace(" ←", " →" if lang == "en" else " ←"))
    return "".join(out)

def quiz_topics_html(lang):
    t = ("مواضيع الأسئلة", "تغطي الأسئلة المراحل الست لقائمة التحقق ومفاهيم علم الحشود:") if lang == "ar" else ("Topics covered", "The questions cover the six checklist phases and key crowd-science concepts:")
    items = [E(p[lang]) for p in D["PHASES"]] + [E(s[0] if lang == "ar" else s[1]) for s in D["SCI_TOPICS"]]
    return f'<section class="card"><h2>{t[0]}</h2><p>{t[1]}</p><ul>' + "".join(f"<li>{x}</li>" for x in items) + "</ul></section>"

def sources_html(lang, full=False):
    S = SITE[lang]
    items = []
    for ar, en, url in (SOURCES if full else SOURCES[:3]):
        t = E(ar if lang == "ar" else en)
        items.append(f'<li><a href="{E(url)}" rel="noopener" target="_blank"><bdi>{t}</bdi></a></li>' if url else f"<li>{t}</li>")
    more = ("" if full else (f'<p class="small muted">مصادر علم الحشود والحالات الدراسية مذكورة في صفحاتها، والقائمة الكاملة في <a href="{{ABOUT}}">صفحة عن الموقع</a>.</p>' if lang == "ar"
            else f'<p class="small muted">Crowd-science and case-study sources are listed on their pages; the full list is on the <a href="{{ABOUT}}">about page</a>.</p>'))
    return (f'<section class="card" id="sources"><h2>{S["sources_h"]}</h2><ol class="srcs-list">{"".join(items)}</ol>{more}'
            f'<h3>{S["disclaimer_h"]}</h3><p>{E(DISCLAIMER[lang])}</p><p class="upd">{S["updated"]}: <time datetime="{MODIFIED}">{MODIFIED}</time></p></section>')

def faq_html(lang, faq):
    return (f'<section class="card faq" id="faq"><h2>{SITE[lang]["faq_h"]}</h2>' +
            "".join(f"<h3>{E(q)}</h3><p>{E(a)}</p>" for q, a in faq) + "</section>")

def toollinks_html(key, lang):
    S = SITE[lang]
    lis = "".join(f'<li><a href="{rel(k, lang, key, lang)}"><b>{E(crumb(k, lang))}</b><span>{E(SHORT[k][0 if lang == "ar" else 1])}</span></a></li>'
                  for k in ORDER if k not in ("home", key))
    h = S["tools_h"] if key != "home" else ("الأدوات والصفحات" if lang == "ar" else "Tools and pages")
    return f'<section class="card"><h2>{h}</h2><ul class="toollinks">{lis}</ul></section>'

# ---------- JSON-LD ----------
def jsonld(key, lang, faq):
    d = P[key][lang]; u = abs_url(key, lang)
    person = {"@type": "Person", "@id": AUTHOR["url"] + "/#person", "name": AUTHOR["name"], "url": AUTHOR["url"]}
    website = {"@type": "WebSite", "@id": URL + "#website", "name": "CMEC – " + SITE["ar"]["name"] + " / " + SITE["en"]["name"],
               "alternateName": ["CMEC", "Crowd Manager Event Checklist", "دليل مدير الحشود"], "url": URL, "inLanguage": ["ar", "en"], "publisher": {"@id": person["@id"]}}
    page = {"@type": "AboutPage" if key == "about" else ("FAQPage" if False else "WebPage"), "@id": u + "#webpage", "url": u, "name": d["title"], "description": d["desc"],
            "inLanguage": lang, "isPartOf": {"@id": URL + "#website"}, "author": {"@id": person["@id"]}, "publisher": {"@id": person["@id"]},
            "datePublished": PUBLISHED, "dateModified": MODIFIED, "primaryImageOfPage": URL + "og.png"}
    graph = [website, person, page]
    if key != "home":
        bc = {"@type": "BreadcrumbList", "@id": u + "#breadcrumb", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": SITE[lang]["home"], "item": abs_url("home", lang)},
            {"@type": "ListItem", "position": 2, "name": crumb(key, lang), "item": u}]}
        page["breadcrumb"] = {"@id": bc["@id"]}; graph.append(bc)
    if key == "home":
        graph.append({"@type": "WebApplication", "@id": URL + "#app", "name": "CMEC – Crowd Manager Event Checklist", "url": u, "applicationCategory": "BusinessApplication",
                      "operatingSystem": "Any (web browser)", "inLanguage": ["ar", "en"], "isAccessibleForFree": True,
                      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "SAR"}, "author": {"@id": person["@id"]},
                      "featureList": [crumb(k, lang) for k in ORDER if k not in ("home", "about")]})
    if key == "capacity-calculator":
        graph.append({"@type": "WebApplication", "@id": u + "#calculator", "name": d["h1"], "url": u, "applicationCategory": "UtilitiesApplication",
                      "operatingSystem": "Any (web browser)", "inLanguage": lang, "isAccessibleForFree": True,
                      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "SAR"}, "author": {"@id": person["@id"]}, "isPartOf": {"@id": URL + "#website"}})
    if faq:
        graph.append({"@type": "FAQPage", "@id": u + "#faq", "inLanguage": lang, "isPartOf": {"@id": u + "#webpage"},
                      "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]})
    return json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)

# ---------- page ----------
def page(key, lang):
    d = P[key][lang]; S = SITE[lang]; root = root_of(key, lang); o = otherlang(lang)
    faq = d.get("faq") or []
    head_redirect = ""
    if lang == "ar":   # old ?lang=en links -> the static English page
        head_redirect = ('<script>(function(){if(new URLSearchParams(location.search).get("lang")==="en"){var m=document.createElement("meta");m.name="robots";m.content="noindex";'
                         f'document.head.appendChild(m);location.replace("{rel(key, "en", key, "ar")}"+location.hash)}}}})()</script>\n')
    og_locale, og_alt = ("ar_SA", "en_US") if lang == "ar" else ("en_US", "ar_SA")
    head = f'''<!DOCTYPE html>
<html lang="{lang}" dir="{"rtl" if lang == "ar" else "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0f3d63">
{head_redirect}<script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag('js',new Date());gtag('config','{GA_ID}');</script>
<title>{E(d["title"])}</title>
<meta name="description" content="{E(d["desc"])}">
<meta name="author" content="{AUTHOR["name"]}">
<meta name="robots" content="index,follow,max-image-preview:large">
{GSC_META + chr(10) if key == "home" and lang == "ar" else ""}<link rel="canonical" href="{abs_url(key, lang)}">
<link rel="alternate" hreflang="ar" href="{abs_url(key, "ar")}">
<link rel="alternate" hreflang="en" href="{abs_url(key, "en")}">
<link rel="alternate" hreflang="x-default" href="{abs_url(key, "ar")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CMEC – {E(S["name"])}">
<meta property="og:locale" content="{og_locale}"><meta property="og:locale:alternate" content="{og_alt}">
<meta property="og:title" content="{E(d["title"])}">
<meta property="og:description" content="{E(d["desc"])}">
<meta property="og:url" content="{abs_url(key, lang)}">
<meta property="og:image" content="{URL}og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{E(d["title"])}">
<meta name="twitter:description" content="{E(d["desc"])}">
<meta name="twitter:image" content="{URL}og.png">
<link rel="icon" type="image/svg+xml" href="{root}logo.svg">
{fonts}
<link rel="stylesheet" href="{root}assets/cmec.css?v={ver}">
<script type="application/ld+json">{jsonld(key, lang, faq)}</script>
</head>
<body>
'''
    # ----- static text before the tool -----
    if key == "home":
        pre = (f'<section class="hero"><div><h1>{E(d["h1"])}</h1>' + "".join(f"<p>{x}</p>" for x in d["intro"]) +
               f'<div class="row"><a class="btn pri big" id="heroCta" href="{rel("checklist", lang, key, lang)}" data-tab="profile">{"ابدأ خطة فعالية" if lang == "ar" else "Start an event plan"}</a>'
               f'<button class="btn big navb" data-gtoggle="1">{"تعلّم المحتوى" if lang == "ar" else "Learn the content"}</button></div><div id="heroProg"></div></div></section>')
    else:
        pre = (f'<nav class="crumbs" aria-label="{S["crumb_aria"]}"><a href="{rel("home", lang, key, lang)}">{S["home"]}</a> › <span aria-current="page">{E(d["crumb"])}</span></nav>'
               f'<section class="card intro"><h1>{E(d["h1"])}</h1>' + "".join(f"<p>{x}</p>" for x in d["intro"]) + "</section>")
    # ----- static text after the tool -----
    post = ""
    for h2, items in d.get("sections", []):
        body = example_html(lang) if items == ["EXAMPLE"] else block(items)
        post += f'<section class="card"><h2>{E(h2)}</h2>{body}</section>'
    if key == "checklist": post += checklist_html(lang)
    if key == "crowd-disasters": post += cases_html(lang)
    if key == "quiz": post += quiz_topics_html(lang)
    if faq: post += faq_html(lang, faq)
    post += toollinks_html(key, lang)
    post += sources_html(lang, full=key in ("home", "about")).replace("{ABOUT}", rel("about", lang, key, lang))

    body = chrome
    body = body.replace('<a class="brand" href="#" data-tab="home" id="homeLink">', f'<a class="brand" href="{rel("home", lang, key, lang)}" data-tab="home" id="homeLink">')
    body = body.replace('<b id="t-title"></b>', f'<b id="t-title">{E(S["name"])}</b>')
    body = body.replace('<button id="langBtn" class="iconbtn" aria-label="language">EN</button>',
                        f'<a id="langBtn" class="iconbtn" href="{rel(key, o, key, lang)}" hreflang="{o}" lang="{o}" aria-label="{"English" if o == "en" else "العربية"}">{"EN" if o == "en" else "ع"}</a>')
    body = body.replace(' <main id="main"></main>\n',
                        f' <div class="col">\n  <div id="pre" class="seo">{pre}</div>\n  <main id="main"><noscript><div class="card">{S["noscript"]}</div></noscript></main>\n  <div id="post" class="seo">{post}</div>\n </div>\n')
    src = ("المحتوى التعليمي وقائمة التحقق مقتبسان بتصرّف ومُعدّلان، وفكرتهما الأساسية مبنية على برنامج «إدارة الحشود في الفعاليات الرياضية – مسار مدير الحشود» (معهد إعداد القادة / وزارة الرياضة).",
           "تم بناء الموقع كمرجع بواسطة", "عن الموقع") if lang == "ar" else (
           "The learning content and checklist are adapted and modified, with the core idea based on the “Crowd Management in Sports Events – Crowd Manager track” programme (Leaders Development Institute / Ministry of Sport).",
           "This site was built as a reference by", "About")
    body = body.replace('<footer id="foot"></footer>', f'<footer id="foot">{E(src[0])}<br>{src[1]} <a href="https://alioh.com" rel="author">alioh.com</a> · <a href="{rel("about", lang, key, lang)}">{src[2]}</a></footer>')
    assert 'id="pre"' in body and 'id="langBtn" class="iconbtn" href' in body
    tail = (f'<script>window.CMEC_PAGE={json.dumps({"key": key, "lang": lang, "root": root})};</script>\n'
            f'<script src="{root}assets/cmec.js?v={ver}"></script>\n</body>\n</html>\n')
    return head + body + tail, pre + post

# ---------- write ----------
if DIST.endswith("dist") and os.path.isdir(DIST): shutil.rmtree(DIST)
os.makedirs(os.path.join(DIST, "assets"), exist_ok=True)
open(os.path.join(DIST, "assets", "cmec.css"), "w", encoding="utf-8").write(css)
open(os.path.join(DIST, "assets", "cmec.js"), "w", encoding="utf-8").write(bundle)
for f in ["logo.svg", "og.png"]:
    for cand in (os.path.join(SRC, f), os.path.join(os.path.dirname(SRC), f), os.path.join("/tmp/cmec-live", f)):
        if os.path.exists(cand) and os.path.abspath(cand) != os.path.abspath(os.path.join(DIST, f)):
            shutil.copy(cand, DIST); break

texts = {}
for lang in ("ar", "en"):
    for key in ORDER:
        out, txt = page(key, lang)
        p = os.path.join(DIST, "en" if lang == "en" else "", path_of(key))
        os.makedirs(p, exist_ok=True)
        open(os.path.join(p, "index.html"), "w", encoding="utf-8").write(out)
        texts[(key, lang)] = txt

# sitemap with hreflang alternates
urls = []
for key in ORDER:
    for lang in ("ar", "en"):
        alts = "".join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{abs_url(key, l2)}"/>' for l, l2 in (("ar", "ar"), ("en", "en"), ("x-default", "ar")))
        pr = "1.0" if key == "home" else "0.8"
        urls.append(f"<url><loc>{abs_url(key, lang)}</loc><lastmod>{MODIFIED}</lastmod><priority>{pr}</priority>{alts}</url>")
open(os.path.join(DIST, "sitemap.xml"), "w", encoding="utf-8").write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + "\n".join(urls) + "\n</urlset>\n")
open(os.path.join(DIST, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\nSitemap: {URL}sitemap.xml\n")

# llms.txt and llms-full.txt
def txt_of(h):
    h = re.sub(r"<(h1|h2)[^>]*>", "\n\n## ", h); h = re.sub(r"<h3[^>]*>", "\n\n### ", h)
    h = re.sub(r"<li[^>]*>", "\n- ", h); h = re.sub(r"</(p|section|ul|ol|h1|h2|h3)>", "\n", h)
    h = re.sub(r"<nav.*?</nav>", "", h, flags=re.S)
    t = html.unescape(TAGS.sub("", h)); return re.sub(r"\n{3,}", "\n\n", t).strip()
L = ["# CMEC – Crowd Manager Event Checklist (دليل مدير الحشود)", "",
     "> A free, bilingual (Arabic/English) web tool for crowd managers at any event: a six-phase crowd management checklist, a safe capacity calculator based on the Green Guide method, a RACI matrix, risk assessment, evacuation planning, an event-day mode and lessons from crowd disasters. Plans are stored only in the user's browser.", "",
     "> أداة ويب مجانية بالعربية والإنجليزية لمدير الحشود في أي فعالية: قائمة تحقق من ست مراحل، وحاسبة السعة الآمنة بطريقة الدليل الأخضر، ومصفوفة RACI، وتقييم المخاطر، وخطة الإخلاء، ووضع يوم الفعالية، ودروس كوارث الحشود. تُحفظ الخطط في متصفح المستخدم فقط.", "",
     f"Author: {AUTHOR['name']} ({AUTHOR['url']}). Last updated: {MODIFIED}. Source code: https://github.com/alioh/CMEC", "", "## Pages (English)", ""]
for key in ORDER: L.append(f"- [{P[key]['en'].get('crumb') or 'Home'}]({abs_url(key, 'en')}): {P[key]['en']['desc']}")
L += ["", "## الصفحات (العربية)", ""]
for key in ORDER: L.append(f"- [{P[key]['ar'].get('crumb') or 'الرئيسية'}]({abs_url(key, 'ar')}): {P[key]['ar']['desc']}")
L += ["", "## Sources", ""] + [f"- {en}" + (f": {url}" if url else "") for ar, en, url in SOURCES]
L += ["", "## Disclaimer", "", DISCLAIMER["en"], "", DISCLAIMER["ar"], "", f"Full text: {URL}llms-full.txt", ""]
open(os.path.join(DIST, "llms.txt"), "w", encoding="utf-8").write("\n".join(L))
F = [L[0], "", L[2], "", L[4], "", L[6], ""]
for lang in ("en", "ar"):
    for key in ORDER:
        F += [f"\n\n# {P[key][lang]['title']}", f"URL: {abs_url(key, lang)}", "", txt_of(texts[(key, lang)])]
open(os.path.join(DIST, "llms-full.txt"), "w", encoding="utf-8").write("\n".join(F) + "\n")

# 404 page (served by GitHub Pages for any missing path, so links are absolute)
open(os.path.join(DIST, "404.html"), "w", encoding="utf-8").write(f'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag('js',new Date());gtag('config','{GA_ID}');</script>
<title>الصفحة غير موجودة – Page not found | CMEC</title><link rel="icon" type="image/svg+xml" href="/CMEC/logo.svg">
<link rel="stylesheet" href="/CMEC/assets/cmec.css?v={ver}"></head>
<body><main style="max-width:720px;margin:60px auto;padding:0 16px"><section class="card">
<h1>الصفحة غير موجودة</h1><p>ربما تغيّر الرابط. جرّب الصفحة الرئيسية أو إحدى الأدوات:</p>
<ul>{"".join(f'<li><a href="/CMEC/{path_of(k)}">{E(crumb(k, "ar"))}</a></li>' for k in ORDER)}</ul>
<hr><div dir="ltr" lang="en"><h2>Page not found</h2><p>The link may have changed. Try the home page or one of the tools:</p>
<ul>{"".join(f'<li><a href="/CMEC/en/{path_of(k)}">{E(crumb(k, "en"))}</a></li>' for k in ORDER)}</ul></div>
</section></main></body></html>
''')
if GSC_VERIFICATION:
    open(os.path.join(DIST, GSC_VERIFICATION[0]), "w").write(GSC_VERIFICATION[1] + "\n")

# ---------- report ----------
def words(h):
    return len(re.findall(r"[\w\u0600-\u06FF]+", plain(h)))
for (key, lang), t in texts.items():
    expl = t.split('<section class="card faq"')[0].split('<section class="card"><h2>' + (SITE[lang]["tools_h"] if key != "home" else "X"))[0]
    print(f"{lang} {key:20s} explanatory words: {words(expl)}")
print("version", ver, "pages", len(texts))
