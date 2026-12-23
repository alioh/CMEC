# -*- coding: utf-8 -*-
"""All static, crawlable text for every CMEC page, in Arabic and English.
build.py renders every page and language from this one file, so the two languages never drift.
Plain strings; <a>, <b>, <code> are allowed inside paragraphs. FAQ answers are plain text
(they are copied verbatim into FAQPage JSON-LD)."""

SITE = {
    "ar": {"name": "دليل مدير الحشود", "suffix": " | دليل مدير الحشود", "home": "الرئيسية",
           "sources_h": "المصادر", "faq_h": "أسئلة شائعة", "tools_h": "أدوات أخرى في الموقع",
           "disclaimer_h": "إخلاء مسؤولية", "updated": "آخر تحديث", "about_link": "عن الموقع ومن بناه",
           "open_tool": "افتح الأداة", "noscript": "هذه الأداة تفاعلية وتحتاج إلى تفعيل JavaScript. ما زال بإمكانك قراءة الشرح أدناه.",
           "crumb_aria": "مسار التنقل"},
    "en": {"name": "Crowd Manager Checklist", "suffix": " | Crowd Manager Checklist", "home": "Home",
           "sources_h": "Sources", "faq_h": "Frequently asked questions", "tools_h": "Other tools on this site",
           "disclaimer_h": "Disclaimer", "updated": "Last updated", "about_link": "About this site and who built it",
           "open_tool": "Open the tool", "noscript": "This tool is interactive and needs JavaScript. You can still read the explanation below.",
           "crumb_aria": "Breadcrumb"},
}

DISCLAIMER = {
    "ar": "الموقع أداة مساعدة للتخطيط والتعلّم، ولا يُغني عن الأنظمة واللوائح الرسمية ولا عن اعتماد الجهة المختصة بالسلامة (مثل الدفاع المدني والجهات الأمنية وإدارة المنشأة) لأي سعة أو خطة. الأرقام التي تحسبها الأدوات تقديرية وتعتمد على صحة البيانات المدخلة.",
    "en": "This site supports planning and learning. It does not replace official regulations, or the approval of the competent safety authority (such as civil defence, security agencies and venue management) for any capacity or plan. Figures produced by the tools are estimates and depend on the accuracy of the data entered.",
}

# Sources cited across the site (title_ar, title_en, url or None)
SOURCES = [
    ("الدليل الأخضر: Guide to Safety at Sports Grounds، الإصدار السادس (هيئة سلامة الملاعب الرياضية SGSA، 2018)",
     "Guide to Safety at Sports Grounds (“Green Guide”), sixth edition, Sports Grounds Safety Authority (SGSA), 2018",
     "https://sgsa.org.uk/green-guide/"),
    ("SGSA – حساب السعة الآمنة (Calculating safe capacity)", "SGSA – Calculating safe capacity",
     "https://sgsa.org.uk/calculating-safe-capacity"),
    ("برنامج «إدارة الحشود في الفعاليات الرياضية – مسار مدير الحشود»، معهد إعداد القادة / وزارة الرياضة (مادة تدريبية غير منشورة للعموم)",
     "“Crowd Management in Sports Events – Crowd Manager track” programme, Leaders Development Institute / Ministry of Sport, Saudi Arabia (training material, not publicly available)",
     None),
    ("Still وآخرون (2020): نموذج DIM-ICE لتحليل مخاطر الحشود", "Still et al. (2020): the DIM-ICE crowd risk model",
     "https://e-space.mmu.ac.uk/625559/"),
    ("Fruin (1971): مستويات الخدمة للمشاة (Level of Service)", "Fruin (1971): Designing for Pedestrians – a Level-of-Service concept",
     "https://trid.trb.org/view.aspx?id=116491"),
    ("جامعة ساسكس: أثر الهوية الاجتماعية على الإخلاء في الطوارئ الجماعية", "University of Sussex: effects of social identity on mass emergency evacuation",
     "https://www.sussex.ac.uk/research/labs/crowds-and-identities/projects/esrc"),
]

AUTHOR = {"name": "Ali Alohali", "url": "https://alioh.com"}

# key -> page definition. "faq" lists (q, a). "sections" lists (h2, [paragraph html or ("ul",[items]) / ("ol",[items])]).
P = {}

P["home"] = {
 "ar": {
  "title": "قائمة تحقق إدارة الحشود للفعاليات – السعة الآمنة وRACI والمخاطر | دليل مدير الحشود",
  "desc": "أداة مجانية بالعربية والإنجليزية لمدير الحشود في أي فعالية: قائمة تحقق من 6 مراحل، حاسبة السعة الآمنة بطريقة الدليل الأخضر، مصفوفة RACI، تقييم المخاطر، خطة الإخلاء، وضع يوم الفعالية، ودروس كوارث الحشود.",
  "h1": "دليل مدير الحشود: قائمة تحقق إدارة الحشود لأي فعالية",
  "intro": ["أداة مجانية لإدارة الحشود في أي فعالية: مباراة، حفل، مهرجان، معرض، أو تجمع عام. تساعدك على التعلّم، ثم على بناء خطة عمل كاملة لفعاليتك ومتابعتها حتى يوم الحدث وما بعده."],
  "sections": [
   ("ما هذا الموقع ومتى تستخدمه؟", [
    "دليل مدير الحشود (CMEC) قائمة تحقق عملية وأدوات حساب لمن يخطط لسلامة الجمهور في فعالية: مدير الحشود، ومنسق السلامة، ومدير المنشأة، والمنظِّم. استخدمه قبل الفعالية بأسابيع لبناء الخطة، وفي يومها لاتخاذ القرار وتوثيقه، وبعدها لمراجعة الدروس.",
    "تقسّم القائمة العمل إلى ست مراحل: الحوكمة والأدوار، السعة الآمنة والتصميم والتدفق، المخاطر والاستعداد للطوارئ، الحماية والوصول والتواصل والتنسيق، يوم الفعالية وإدارة الأزمة، ثم ما بعد الفعالية والتحسين المستمر. لكل بند مالك وموعد، وتُبرز البنود الحرجة باللون الأحمر حتى تُغلق.",
    "كل البيانات تُحفظ في متصفحك فقط، ويمكنك حفظ عدة فعاليات ومشاركتها برابط أو ملف أو تصديرها PDF وصورة.",
    "إلى جانب القائمة ستجد أدوات مستقلة لكل مهمة: حاسبة السعة الآمنة، ومصفوفة RACI، وتقييم المخاطر، وخطة الإخلاء، ووضع يوم الفعالية، إضافةً إلى محتوى تعليمي يشرح كل بند ببساطة، ودروس من ست كوارث حشود موثّقة، وأسئلة تدريبية لاختبار فهمك."]),
  ],
  "faq": [
   ("ما هي قائمة تحقق إدارة الحشود؟", "هي قائمة مرتبة بالمهام التي يجب أن يتحقق منها مدير الحشود قبل الفعالية وأثناءها وبعدها، مثل تحديد من يملك كل قرار، وحساب السعة الآمنة، وتقييم المخاطر، وخطة الإخلاء، ومراجعة ما بعد الحدث. هذا الموقع يقسّمها إلى ست مراحل ويتيح تعيين مالك وموعد لكل بند."),
   ("هل الموقع مجاني؟ وهل يحتاج تسجيلاً؟", "نعم، الموقع مجاني بالكامل ولا يحتاج تسجيلاً. بيانات خططك تُحفظ في متصفحك فقط ولا تُرسل لأي خادم."),
   ("هل يصلح لغير الفعاليات الرياضية؟", "نعم. المحتوى مأخوذ من برنامج لإدارة الحشود في الفعاليات الرياضية، لكن مبادئه تنطبق على الحفلات والمهرجانات والمعارض والتجمعات العامة، ويمكنك اختيار نوع الفعالية في ملفها."),
   ("كيف تُحسب السعة الآمنة؟", "تُحسب أربع سعات: سعة الاستيعاب، وسعة الدخول، وسعة الخروج، وسعة الإخلاء الطارئ، والسعة الآمنة المعتمدة هي أقلها. الطريقة مبنية على الدليل الأخضر، وتجد المعادلات ومثالاً محسوباً في صفحة حاسبة السعة الآمنة."),
   ("هل يغني الموقع عن اعتماد الجهات الرسمية؟", "لا. الموقع أداة مساعدة للتخطيط، ولا يغني عن الأنظمة الرسمية ولا عن اعتماد الجهة المختصة بالسلامة لأي سعة أو خطة."),
   ("هل يمكن مشاركة الخطة مع الفريق؟", "نعم. يمكنك مشاركة الفعالية كاملة برابط أو ملف، أو مشاركة ملخص بصيغة صورة أو PDF أو رسالة واتساب، أو تصدير المخاطر ومصفوفة RACI وسجل القرارات بصيغة CSV."),
  ],
 },
 "en": {
  "title": "Crowd Management Checklist for Events – Safe Capacity, RACI & Risk | Crowd Manager Checklist",
  "desc": "Free Arabic/English tool for crowd managers at any event: a 6-phase checklist, Green Guide safe capacity calculator, RACI matrix, risk assessment, evacuation plan, event-day mode and lessons from crowd disasters.",
  "h1": "Crowd Manager Checklist: crowd management for any event",
  "intro": ["A free crowd management tool for any event: a match, concert, festival, exhibition or public gathering. It helps you learn, then build a full action plan for your event and follow it through to event day and beyond."],
  "sections": [
   ("What this is and when to use it", [
    "The Crowd Manager Event Checklist (CMEC) is a practical checklist with calculators for anyone planning spectator safety at an event: crowd managers, safety coordinators, venue managers and organisers. Use it weeks before the event to build the plan, on the day to make and log decisions, and afterwards to review lessons.",
    "The checklist splits the work into six phases: governance and roles; safe capacity, design and flow; risk and emergency readiness; safeguarding, access, communication and coordination; event day and crisis management; and post-event review and improvement. Every item gets an owner and a due date, and critical items stay highlighted in red until they are closed.",
    "All data is stored only in your browser. You can keep several events, share them by link or file, or export a PDF or image.",
    "Alongside the checklist there are separate tools for each task: the safe capacity calculator, the RACI matrix, the risk assessment, the evacuation plan and event-day mode, plus learning content that explains every item simply, lessons from six documented crowd disasters, and practice questions to test your understanding."]),
  ],
  "faq": [
   ("What is a crowd management checklist?", "It is an ordered list of what a crowd manager must check before, during and after an event, such as who owns each decision, the safe capacity, the risk assessment, the evacuation plan and the post-event review. This site splits it into six phases and lets you assign an owner and a due date to every item."),
   ("Is the site free? Do I need an account?", "Yes, it is completely free and needs no account. Your plan data is stored only in your browser and is never sent to a server."),
   ("Does it work for events other than sport?", "Yes. The content comes from a programme on crowd management at sports events, but its principles apply to concerts, festivals, exhibitions and public gatherings, and you can set the event type in the event profile."),
   ("How is safe capacity calculated?", "Four capacities are calculated: holding, entry, exit and emergency evacuation capacity, and the approved safe capacity is the lowest of them. The method is based on the Green Guide; the formulas and a worked example are on the safe capacity calculator page."),
   ("Does the site replace official approval?", "No. The site supports planning; it does not replace official regulations or the approval of the competent safety authority for any capacity or plan."),
   ("Can I share the plan with my team?", "Yes. You can share the whole event by link or file, share a summary as an image, PDF or WhatsApp message, or export the risks, RACI matrix and decision log as CSV."),
  ],
 },
}

P["checklist"] = {
 "ar": {
  "title": "قائمة تحقق إدارة الحشود للفعاليات – 6 مراحل من الحوكمة إلى المراجعة | دليل مدير الحشود",
  "desc": "قائمة تحقق تفاعلية لمدير الحشود من 6 مراحل: الحوكمة والأدوار، السعة الآمنة والتدفق، المخاطر والطوارئ، الحماية والتواصل، يوم الفعالية، ومراجعة ما بعد الحدث، مع مالك وموعد لكل بند.",
  "h1": "قائمة تحقق إدارة الحشود: المراحل الست",
  "crumb": "قائمة التحقق",
  "intro": ["هذه قائمة التحقق الكاملة لمدير الحشود، مقسّمة إلى ست مراحل تبدأ من تحديد الصلاحيات وتنتهي بمراجعة ما بعد الحدث. استخدمها لبناء خطة فعاليتك: افتح كل مرحلة، وعيّن لكل بند مالكاً وموعداً، وضع علامة عند الإنجاز. البند لا يُحسب منجزاً إلا إذا كان له مالك، والبنود الحرجة تبقى ظاهرة في لوحة المتابعة حتى تُغلق.",
            "لوحة المتابعة أدناه تعرض نسبة الإنجاز في كل مرحلة، وعدد البنود الحرجة المفتوحة، والسعة الآمنة المعتمدة، وبعدها نص القائمة كاملاً للقراءة أو الطباعة."],
 },
 "en": {
  "title": "Event Crowd Management Checklist – 6 Phases from Governance to Review | Crowd Manager Checklist",
  "desc": "Interactive crowd manager checklist in 6 phases: governance and roles, safe capacity and flow, risk and emergency, safeguarding and communication, event day, and post-event review, with an owner and due date for every item.",
  "h1": "Crowd management checklist: the six phases",
  "crumb": "Checklist",
  "intro": ["This is the full crowd manager checklist, split into six phases that start with defining authority and end with the post-event review. Use it to build your event plan: open each phase, give every item an owner and a due date, and tick it when done. An item only counts as done when it has an owner, and critical items stay on the dashboard until they are closed.",
            "The dashboard below shows progress per phase, the number of open critical items and the approved safe capacity, followed by the full text of the checklist for reading or printing."],
 },
}

P["capacity-calculator"] = {
 "ar": {
  "title": "حاسبة السعة الآمنة للفعاليات – معادلات الدليل الأخضر | دليل مدير الحشود",
  "desc": "احسب السعة الآمنة لملعب أو منشأة فعاليات بطريقة الدليل الأخضر: سعة الاستيعاب وسعة الدخول وسعة الخروج وسعة الإخلاء الطارئ، مع المعادلات ومثال محسوب. مجانية بالعربية والإنجليزية.",
  "h1": "حاسبة السعة الآمنة للفعاليات (طريقة الدليل الأخضر)",
  "crumb": "حاسبة السعة الآمنة",
  "intro": ["السعة الآمنة هي أكبر عدد من الحضور يمكن استيعابه وإدخاله وإخراجه بأمان في الظروف العادية وفي الطوارئ. لا تساوي عدد المقاعد: تحسب الحاسبة أربع سعات مستقلة، وتعتمد أقلها، وتخبرك أي قيد هو الحاكم حتى تعرف أين تتدخل لرفع السعة أو أين يجب خفض عدد التذاكر.",
            "أدخل السعة الإنشائية والمقاعد خارج الخدمة وعاملَي S وP وعدد البوابات ومعدلها والمخارج وزمن الإخلاء الطارئ، وستظهر النتيجة فوراً مع خطوات الحساب."],
  "sections": [
   ("المعادلات المستخدمة", [
    ("ol", ["<b>سعة الاستيعاب</b> = (السعة الإنشائية − المقاعد خارج الخدمة) × S × P",
            "<b>سعة الدخول</b> = عدد البوابات × معدل البوابة (بحد أقصى 660 شخصاً في الساعة لكل بوابة)",
            "<b>معدل تدفق المخارج</b> = Σ (عدد المخارج × عرض المخرج بالمتر × معدل المرور: 66 شخصاً/م/دقيقة للدرج و82 للأرض المستوية)",
            "<b>سعة الخروج</b> = معدل تدفق المخارج × 8 دقائق",
            "<b>سعة الإخلاء الطارئ</b> = معدل تدفق المخارج × زمن الإخلاء الطارئ (بالدقائق)",
            "<b>السعة الآمنة المعتمدة</b> = أقل السعات الأربع، والسعة الأقل هي «القيد الحاكم»."])]),
   ("تعريف المصطلحات", [
    ("ul", ["<b>السعة الإنشائية:</b> عدد الأماكن المصممة في المنشأة أو القطاع.",
            "<b>المقاعد خارج الخدمة:</b> أماكن لا تُستخدم، مثل المقاعد المكسورة أو المحجوبة الرؤية أو المغلقة لأسباب أمنية.",
            "<b>عامل S (إدارة السلامة):</b> رقم بين 0 و1 يعكس جودة إدارة السلامة: الخطط والتدريب والمنظِّمون والاتصال.",
            "<b>عامل P (الحالة المادية):</b> رقم بين 0 و1 يعكس الحالة الإنشائية للمنشأة: الحواجز والممرات والدرج.",
            "<b>معدل البوابة:</b> عدد من يمرّون من بوابة واحدة في الساعة، ولا يُعتمد أكثر من 660.",
            "<b>زمن الإخلاء الطارئ:</b> الزمن المستهدف للوصول إلى منطقة آمنة؛ 8 دقائق عادةً، و2.5 دقيقة للمناطق عالية الخطورة."])]),
   ("مثال محسوب", ["EXAMPLE"]),
   ("الحدود والافتراضات", [
    ("ul", ["سعة الدخول محسوبة لساعة دخول واحدة؛ إذا كان وقت فتح البوابات أقل فالسعة الفعلية أقل.",
            "عاملا S وP تقدير مهني يجب أن يوثّق ويعتمد، ولا يُفترض أن يساويا 1 دون تقييم.",
            "المخرج المغلق أو المعطّل يوم الفعالية يُحسب صفراً، ويجب إعادة الحساب فوراً.",
            "الحساب لكل قطاع منفصل أدق من حساب المنشأة كاملة، لأن قطاعاً واحداً قد يكون القيد.",
            "النتيجة تقدير للتخطيط، والاعتماد النهائي للسعة من الجهة المختصة بالسلامة."])]),
  ],
  "faq": [
   ("ما الفرق بين السعة الإنشائية والسعة الآمنة؟", "السعة الإنشائية هي عدد الأماكن المصممة في المنشأة، أما السعة الآمنة فهي أقل قيمة بين سعة الاستيعاب وسعة الدخول وسعة الخروج وسعة الإخلاء الطارئ، وغالباً تكون أقل من السعة الإنشائية."),
   ("ما هو القيد الحاكم؟", "هو السعة الأقل من بين السعات الأربع، وهو الذي يحدد السعة الآمنة المعتمدة. إذا كان القيد هو الخروج مثلاً، فزيادة البوابات لن ترفع السعة؛ يجب تحسين المخارج."),
   ("كيف أختار قيمة عاملَي S وP؟", "كلاهما رقم بين 0 و1. عامل S يقيّم إدارة السلامة من خطط وتدريب ومنظمين، وعامل P يقيّم الحالة المادية للمنشأة. يُحدَّدان بتقييم مهني موثّق، وأي ضعف يخفض العامل ويخفض السعة."),
   ("لماذا لا يتجاوز معدل البوابة 660 شخصاً في الساعة؟", "لأن 660 هو الحد الأقصى المعتمد في طريقة الحساب لعبور بوابة واحدة في الساعة. إدخال رقم أكبر يعطي سعة دخول غير واقعية، لذلك تحتسب الحاسبة 660 كحد أقصى وتنبّهك."),
   ("ما معدل المرور في المخارج؟", "تستخدم الحاسبة 66 شخصاً لكل متر عرض في الدقيقة للمخارج ذات الدرج، و82 شخصاً لكل متر في الدقيقة للمخارج المستوية، وتضربها في عرض المخرج وعدده."),
   ("هل يمكن الاعتماد على النتيجة لإصدار تصريح؟", "لا. النتيجة تقدير يساعد في التخطيط والنقاش، والاعتماد الرسمي للسعة يكون من الجهة المختصة بالسلامة بعد التحقق الميداني."),
  ],
 },
 "en": {
  "title": "Safe Crowd Capacity Calculator (Green Guide method) | Crowd Manager Checklist",
  "desc": "Calculate the safe capacity of a stadium or event venue with the Green Guide method: holding, entry, exit and emergency evacuation capacity, with the formulas and a worked example. Free, in English and Arabic.",
  "h1": "Safe crowd capacity calculator (Green Guide method)",
  "crumb": "Safe capacity calculator",
  "intro": ["Safe capacity is the largest number of people that can be held, let in and let out safely, in normal conditions and in an emergency. It is not the number of seats: the calculator works out four separate capacities, takes the lowest, and tells you which one is the governing constraint, so you know where to act to raise capacity or where ticket numbers must come down.",
            "Enter the built capacity, seats out of service, the S and P factors, the number of gates and their rate, the exits and the emergency evacuation time, and the result appears instantly with the calculation steps."],
  "sections": [
   ("The formulas", [
    ("ol", ["<b>Holding capacity</b> = (built capacity − seats out of service) × S × P",
            "<b>Entry capacity</b> = number of gates × gate rate (maximum 660 people per gate per hour)",
            "<b>Exit flow rate</b> = Σ (number of exits × exit width in metres × rate of passage: 66 people/m/minute for stairways, 82 on level routes)",
            "<b>Exit capacity</b> = exit flow rate × 8 minutes",
            "<b>Emergency evacuation capacity</b> = exit flow rate × emergency evacuation time (minutes)",
            "<b>Approved safe capacity</b> = the lowest of the four capacities; that lowest one is the “governing constraint”."])]),
   ("Terms", [
    ("ul", ["<b>Built capacity:</b> the number of places the venue or section was designed for.",
            "<b>Seats out of service:</b> places that cannot be used, such as broken, obstructed-view or security-closed seats.",
            "<b>Factor S (safety management):</b> a number from 0 to 1 reflecting the quality of safety management: plans, training, stewarding and communication.",
            "<b>Factor P (physical condition):</b> a number from 0 to 1 reflecting the physical condition of the venue: barriers, gangways and stairs.",
            "<b>Gate rate:</b> how many people pass through one gate per hour; no more than 660 is used.",
            "<b>Emergency evacuation time:</b> the target time to reach a place of safety; usually 8 minutes, and 2.5 minutes for high-risk areas."])]),
   ("Worked example", ["EXAMPLE"]),
   ("Limits and assumptions", [
    ("ul", ["Entry capacity assumes one hour of ingress; if gates open for less time, the real figure is lower.",
            "S and P are professional judgements that must be documented and approved; do not assume 1 without an assessment.",
            "An exit that is closed or blocked on event day counts as zero, and the calculation must be redone at once.",
            "Calculating each section separately is more accurate than the whole venue, because one section may be the constraint.",
            "The result is a planning estimate; final approval of capacity belongs to the competent safety authority."])]),
  ],
  "faq": [
   ("What is the difference between built capacity and safe capacity?", "Built capacity is the number of places the venue was designed for. Safe capacity is the lowest of holding, entry, exit and emergency evacuation capacity, and it is often lower than the built capacity."),
   ("What is the governing constraint?", "It is the lowest of the four capacities, and it sets the approved safe capacity. If exit is the constraint, for example, adding gates will not raise capacity; the exits must be improved."),
   ("How do I choose the S and P factors?", "Both are numbers from 0 to 1. S rates safety management such as plans, training and stewarding, and P rates the physical condition of the venue. They are set by a documented professional assessment, and any weakness lowers the factor and the capacity."),
   ("Why is the gate rate capped at 660 people per hour?", "Because 660 is the maximum rate used in the method for one gate per hour. A higher figure gives an unrealistic entry capacity, so the calculator caps it at 660 and warns you."),
   ("What rate of passage is used for exits?", "The calculator uses 66 people per metre of width per minute for exits with stairways and 82 people per metre per minute for level exits, multiplied by the width and number of exits."),
   ("Can I use the result to get a permit?", "No. The result is an estimate to support planning and discussion; official approval of capacity comes from the competent safety authority after an on-site check."),
  ],
 },
}

P["raci-matrix"] = {
 "ar": {
  "title": "مصفوفة RACI لإدارة الحشود في الفعاليات | دليل مدير الحشود",
  "desc": "ابنِ مصفوفة RACI لقرارات الفعالية: من ينفّذ ومن يملك القرار ومن يُستشار ومن يُبلَّغ، مع فحص تلقائي لازدواجية السلطة وفجوات المسؤولية وأرقام تواصل لكل جهة.",
  "h1": "مصفوفة RACI لإدارة الحشود في الفعاليات",
  "crumb": "مصفوفة RACI",
  "intro": ["في الأزمة لا وقت لسؤال «من يقرر؟». مصفوفة RACI تحدد مسبقاً لكل قرار مهم في الفعالية دور كل جهة: مدير الحشود، والجهة الأمنية، وجهة السلامة، وإدارة المنشأة، وأي جهة تضيفها. أضف القرارات والجهات، واختر لكل خلية حرفاً، وستنبّهك الأداة فوراً إلى الأخطاء الشائعة.",
            "يمكنك أيضاً حفظ اسم المسؤول ورقم جواله لكل جهة، فتظهر أزرار الاتصال والواتساب مباشرة في وضع يوم الفعالية."],
  "sections": [
   ("معنى الحروف", [("ul", ["<b>R – المنفّذ:</b> من يقوم بالعمل فعلياً. قد يكون أكثر من جهة.",
                             "<b>A – صاحب القرار:</b> من يملك القرار ويُحاسَب عليه. جهة واحدة فقط لكل قرار.",
                             "<b>C – المستشار:</b> من يُؤخذ رأيه قبل القرار.",
                             "<b>I – المُبلَّغ:</b> من يُخبَر بالقرار بعد اتخاذه.",
                             "<b>A+R:</b> جهة تملك القرار وتنفذه في الوقت نفسه."])]),
   ("القواعد التي تفحصها الأداة", [("ul", ["أكثر من A في القرار نفسه: ازدواجية سلطة (خطأ).",
                                          "لا يوجد A: فجوة مسؤولية (خطأ).",
                                          "لا يوجد R: لا أحد ينفّذ (تنبيه).",
                                          "أكثر من 3 C: تكدّس استشارات يبطئ القرار (تنبيه)."]),
                                  "مثال من مادة البرنامج: قرار الإخلاء الجزئي يملكه مدير الحشود (A)، أما الإخلاء الشامل فيعود للقيادة الاستراتيجية أو قائد الحادث في نظام ICS."]),
  ],
  "faq": [
   ("ما هي مصفوفة RACI؟", "هي جدول يحدد لكل قرار أو مهمة من ينفّذ (R) ومن يملك القرار ويحاسب عليه (A) ومن يُستشار (C) ومن يُبلَّغ (I)، حتى لا تتداخل الصلاحيات أو تضيع المسؤولية."),
   ("لماذا يجب أن يكون لكل قرار A واحد فقط؟", "لأن وجود أكثر من صاحب قرار يعني ازدواجية سلطة وتضارب أوامر في الأزمة، وغياب صاحب القرار يعني أن لا أحد سيقرر في الوقت المناسب."),
   ("ما الفرق بين C و I؟", "الجهة C يُطلب رأيها قبل القرار، أما الجهة I فتُبلَّغ بالقرار بعد اتخاذه دون أن تشارك فيه."),
   ("من يملك قرار الإخلاء؟", "وفق مادة البرنامج: الإخلاء الجزئي يملكه مدير الحشود (A)، والإخلاء الشامل للقيادة الاستراتيجية أو قائد الحادث في ICS. اعتمد ما تحدده الأنظمة والجهات المختصة في فعاليتك."),
   ("هل يمكن إضافة جهات غير الموجودة؟", "نعم. أضف أي جهة بزر «+ جهة»، وعدّل أسماءها، واحذف ما لا تحتاجه، وتنتقل أسماء الجهات وأرقام تواصلها تلقائياً إلى وضع يوم الفعالية."),
  ],
 },
 "en": {
  "title": "RACI Matrix for Event Crowd Management | Crowd Manager Checklist",
  "desc": "Build a RACI matrix for event decisions: who is Responsible, Accountable, Consulted and Informed, with automatic checks for dual authority and responsibility gaps, and contact numbers for every agency.",
  "h1": "RACI matrix for event crowd management",
  "crumb": "RACI matrix",
  "intro": ["In a crisis there is no time to ask “who decides?”. A RACI matrix sets, in advance, the role of each party for every key event decision: the crowd manager, security, safety, venue management and any agency you add. Add decisions and parties, pick a letter for each cell, and the tool flags common mistakes immediately.",
            "You can also save the name and mobile number of each party's contact, so call and WhatsApp buttons appear directly in event-day mode."],
  "sections": [
   ("What the letters mean", [("ul", ["<b>R – Responsible:</b> who does the work. Can be more than one party.",
                                     "<b>A – Accountable:</b> who owns the decision and answers for it. Exactly one party per decision.",
                                     "<b>C – Consulted:</b> whose opinion is sought before the decision.",
                                     "<b>I – Informed:</b> who is told after the decision is made.",
                                     "<b>A+R:</b> a party that both owns and carries out the decision."])]),
   ("Rules the tool checks", [("ul", ["More than one A on the same decision: dual authority (error).",
                                     "No A: responsibility gap (error).",
                                     "No R: nobody executes (warning).",
                                     "More than 3 C: consultation overload that slows the decision (warning)."]),
                              "An example from the programme material: the crowd manager is Accountable (A) for a partial evacuation, while a full evacuation belongs to strategic command or the Incident Commander under ICS."]),
  ],
  "faq": [
   ("What is a RACI matrix?", "It is a table that sets, for each decision or task, who is Responsible (R), who is Accountable and owns the decision (A), who is Consulted (C) and who is Informed (I), so authority does not overlap and responsibility is not lost."),
   ("Why must each decision have exactly one A?", "Because more than one owner means dual authority and conflicting orders in a crisis, and no owner means nobody decides in time."),
   ("What is the difference between C and I?", "A Consulted party gives its opinion before the decision; an Informed party is told about the decision after it is made and does not take part in it."),
   ("Who owns the evacuation decision?", "According to the programme material, the crowd manager owns a partial evacuation (A), and a full evacuation belongs to strategic command or the Incident Commander under ICS. Follow what the regulations and competent authorities set for your event."),
   ("Can I add parties that are not listed?", "Yes. Add any party with the “+ Agency” button, rename or delete parties, and their names and contact numbers flow automatically into event-day mode."),
  ],
 },
}

P["risk-assessment"] = {
 "ar": {
  "title": "تقييم مخاطر الفعاليات – مصفوفة الاحتمالية والأثر ونقطة الرافعة | دليل مدير الحشود",
  "desc": "قيّم مخاطر فعاليتك بخمس خطوات: السياق، حصر المخاطر عبر خمس فئات، الدرجة = الاحتمالية × الأثر، الأولوية بالألوان، والضوابط ومالكها، ثم ارسم خريطة التبعات وحدد نقطة الرافعة.",
  "h1": "تقييم مخاطر الفعاليات: مصفوفة المخاطر ونقطة الرافعة",
  "crumb": "تقييم المخاطر",
  "intro": ["تقييم المخاطر يحوّل القلق العام إلى قائمة مرتبة: ما الذي قد يحدث، وما احتماله، وما أثره، ومن المسؤول عن منعه. أضف المخاطر في المصفوفة، واختر الفئة والاحتمالية والأثر من 1 إلى 5، وستُحسب الدرجة والأولوية تلقائياً وتُرتّب المخاطر من الأعلى.",
            "ثم استخدم خريطة التبعات لربط المخاطر ببعضها، وحدد الحلقات التي يغذي فيها خطر خطراً آخر، واختر نقطة الرافعة: العقدة التي إذا تدخلت فيها مبكراً أوقفت أكثر من سلسلة."],
  "sections": [
   ("الخطوات الخمس", [("ol", ["تحديد السياق: المنشأة، نوع الفعالية، فئات الجمهور، القيود التنظيمية.",
                              "حصر المخاطر (10 على الأقل) عبر خمس فئات: تشغيلية، بشرية، بنيوية، أمنية، بيئية.",
                              "حساب الدرجة: الاحتمالية × الأثر، لكل منهما من 1 إلى 5، فتكون الدرجة من 1 إلى 25.",
                              "تحديد الأولوية: أحمر 15–25، برتقالي 10–14، أصفر 5–9، أخضر 1–4.",
                              "لكل خطر أحمر أو برتقالي: ضابط وقائي، وضابط تصحيحي، ومالك (A) مربوط بمصفوفة RACI."])]),
   ("خريطة التبعات ونقطة الرافعة", ["كل خطر عقدة، والسهم من الخطر المؤثّر إلى المتأثّر. حدد ثلاث حلقات على الأقل، مثل الضغط الإجرائي والبيئي، والشائعات والسلوك الجماعي، والاستجابة الأمنية الحادة. عند كل عقدة اسأل «هل أستطيع التدخل هنا؟»، واختر العقدة المبكرة في السلسلة التي تتفرع منها أكثر الحلقات وتقع ضمن صلاحيتك، ثم ابنِ حلّين على الأقل عندها."]),
  ],
  "faq": [
   ("كيف تُحسب درجة الخطر؟", "الدرجة = الاحتمالية × الأثر، ويقيَّم كل منهما من 1 إلى 5، فتكون الدرجة بين 1 و25."),
   ("ما معنى ألوان الأولوية؟", "الأحمر من 15 إلى 25، والبرتقالي من 10 إلى 14، والأصفر من 5 إلى 9، والأخضر من 1 إلى 4. المخاطر الحمراء والبرتقالية تحتاج ضابطاً وقائياً وتصحيحياً ومالكاً."),
   ("ما فئات المخاطر الخمس؟", "تشغيلية، وبشرية، وبنيوية، وأمنية، وبيئية. يُستحسن تغطية 90% على الأقل من الفئات حتى لا تُهمل جوانب كاملة."),
   ("ما هي نقطة الرافعة؟", "هي العقدة في خريطة التبعات التي إذا تدخلت عندها مبكراً أوقفت أو أضعفت أكثر من سلسلة مخاطر، وتكون ضمن صلاحية مدير الحشود."),
   ("هل يمكن تصدير مصفوفة المخاطر؟", "نعم. يمكنك تصديرها بصيغة CSV، أو مشاركة ملخص المرحلة كصورة أو PDF أو رسالة."),
  ],
 },
 "en": {
  "title": "Event Risk Assessment – Likelihood × Impact Matrix and Leverage Point | Crowd Manager Checklist",
  "desc": "Assess event risks in five steps: context, identifying risks across five categories, score = likelihood × impact, colour priority, and controls with an owner; then map consequences and find the leverage point.",
  "h1": "Event risk assessment: risk matrix and leverage point",
  "crumb": "Risk assessment",
  "intro": ["A risk assessment turns general worry into an ordered list: what could happen, how likely it is, how bad it would be, and who is responsible for preventing it. Add risks to the matrix, choose a category and a likelihood and impact from 1 to 5, and the score and priority are calculated automatically, with the highest risks first.",
            "Then use the consequence map to link risks together, mark the loops where one risk feeds another, and choose the leverage point: the node where acting early stops more than one chain."],
  "sections": [
   ("The five steps", [("ol", ["Set the context: venue, event type, audience groups, regulatory constraints.",
                              "Identify risks (at least 10) across five categories: operational, human, structural, security, environmental.",
                              "Score each risk: likelihood × impact, each from 1 to 5, so the score runs from 1 to 25.",
                              "Set the priority: red 15–25, orange 10–14, yellow 5–9, green 1–4.",
                              "For every red or orange risk: a preventive control, a corrective control and an owner (A) linked to the RACI matrix."])]),
   ("Consequence map and leverage point", ["Each risk is a node, and each arrow runs from the risk that causes to the risk that is affected. Mark at least three loops, such as procedural and environmental pressure, rumours and collective behaviour, and a harsh security response. At each node ask “can I act here?”, choose the early node from which the most loops branch and that is within your authority, then build at least two solutions there."]),
  ],
  "faq": [
   ("How is a risk score calculated?", "Score = likelihood × impact, each rated from 1 to 5, so the score is between 1 and 25."),
   ("What do the priority colours mean?", "Red is 15 to 25, orange 10 to 14, yellow 5 to 9 and green 1 to 4. Red and orange risks need a preventive control, a corrective control and an owner."),
   ("What are the five risk categories?", "Operational, human, structural, security and environmental. Aim to cover at least 90% of the categories so that whole areas are not missed."),
   ("What is a leverage point?", "It is the node in the consequence map where acting early stops or weakens more than one chain of risks, and it is within the crowd manager's authority."),
   ("Can I export the risk matrix?", "Yes. You can export it as CSV, or share the phase summary as an image, PDF or message."),
  ],
 },
}

P["evacuation-plan"] = {
 "ar": {
  "title": "خطة الإخلاء والطوارئ للفعاليات – سعة الإخلاء وبروتوكول المراحل الأربع | دليل مدير الحشود",
  "desc": "خطط لإخلاء فعاليتك: احسب سعة الإخلاء الطارئ من عرض المخارج وزمن الإخلاء، واتبع بروتوكول الإخلاء بأربع مراحل، وحدد من يملك قرار الإخلاء الجزئي والشامل، وجاهزية خطة الطوارئ.",
  "h1": "خطة الإخلاء والطوارئ للفعاليات",
  "crumb": "خطة الإخلاء والطوارئ",
  "intro": ["خطة الإخلاء الجيدة تُكتب قبل الفعالية وتُختبر قبلها، لا تُرتجل في لحظة الحادث. هذه الصفحة تجمع ما تحتاجه: سعة الإخلاء الطارئ المحسوبة من مخارجك، وبنود خطة الطوارئ الديناميكية، وبنود جاهزيتها، مع مالك وموعد لكل بند.",
            "سعة الإخلاء تُحسب تلقائياً من بيانات المخارج وزمن الإخلاء في حاسبة السعة الآمنة؛ عدّلها هناك وستتحدث هنا."],
  "sections": [
   ("بروتوكول الإخلاء بأربع مراحل", [("ol", ["الكشف والتقدير: رصد الحادث وتقدير حجمه ومكانه.",
                                             "القرار والتصعيد: من يملك القرار يقرر، ويُصعَّد حسب الحدود المتفق عليها.",
                                             "التفعيل والتوجيه: إعلان الرسالة الموحدة، وفتح المسارات، وتوجيه الجمهور بالمنظمين واللوحات.",
                                             "التفريغ والتحقق: التأكد من خلو المنطقة ووصول الجميع إلى مناطق آمنة."])]),
   ("الحدود ومن يملك القرار", [("ul", ["الوصول إلى منطقة آمنة خلال 8 دقائق، و2.5 دقيقة للمناطق عالية الخطورة، مع مسارات خالية بنسبة 100%.",
                                       "الإخلاء الجزئي يملكه مدير الحشود (A)، والإخلاء الشامل للقيادة الاستراتيجية أو قائد الحادث في ICS.",
                                       "مسارات قرار مسبقة (إذا حدث كذا نفعل كذا) مع مؤشرات تفعيل لحظية لكل مسار.",
                                       "تدريب الفرق ومحاكاة واحدة على الأقل مع متغيرات طارئة قبل الفعالية."]),
                                 "<b>سعة الإخلاء الطارئ</b> = معدل تدفق المخارج (شخص/دقيقة) × زمن الإخلاء الطارئ بالدقائق، ومعدل التدفق = Σ (عدد المخارج × العرض بالمتر × 66 للدرج أو 82 للمستوي)."]),
  ],
  "faq": [
   ("ما الزمن المستهدف للإخلاء؟", "وفق طريقة الحساب المستخدمة: الوصول إلى منطقة آمنة خلال 8 دقائق، و2.5 دقيقة للمناطق عالية الخطورة، مع إبقاء مسارات الإخلاء خالية بالكامل."),
   ("كيف تُحسب سعة الإخلاء الطارئ؟", "سعة الإخلاء الطارئ = معدل تدفق المخارج في الدقيقة × زمن الإخلاء بالدقائق. ومعدل التدفق = مجموع (عدد المخارج × العرض بالمتر × 66 للدرج أو 82 للمخارج المستوية)."),
   ("من يقرر الإخلاء؟", "وفق مادة البرنامج: الإخلاء الجزئي يملكه مدير الحشود، والإخلاء الشامل للقيادة الاستراتيجية أو قائد الحادث في نظام ICS. حدّد ذلك مسبقاً في مصفوفة RACI."),
   ("ما مراحل بروتوكول الإخلاء؟", "أربع مراحل: الكشف والتقدير، ثم القرار والتصعيد، ثم التفعيل والتوجيه، ثم التفريغ والتحقق."),
   ("ماذا أفعل إذا أُغلق مخرج يوم الفعالية؟", "يُحسب المخرج المغلق صفراً. أعد حساب سعة الخروج والإخلاء، وإذا انخفضت السعة تحت عدد الحضور المتوقع للقطاع فاخفض الدخول إليه وحدّث الخطة وأبلغ الفرق."),
  ],
 },
 "en": {
  "title": "Event Evacuation & Emergency Plan – Evacuation Capacity and Four-Stage Protocol | Crowd Manager Checklist",
  "desc": "Plan your event evacuation: calculate emergency evacuation capacity from exit widths and evacuation time, follow the four-stage evacuation protocol, set who owns partial and full evacuation, and check emergency plan readiness.",
  "h1": "Event evacuation and emergency plan",
  "crumb": "Evacuation & emergency plan",
  "intro": ["A good evacuation plan is written and tested before the event, not improvised at the moment of the incident. This page brings together what you need: the emergency evacuation capacity calculated from your exits, the dynamic emergency plan items, and the readiness checks, each with an owner and a due date.",
            "Evacuation capacity is calculated automatically from the exit data and evacuation time in the safe capacity calculator; change them there and this page updates."],
  "sections": [
   ("The four-stage evacuation protocol", [("ol", ["Detect and assess: spot the incident and judge its size and location.",
                                                  "Decide and escalate: the decision owner decides, escalating within the agreed limits.",
                                                  "Activate and direct: issue the unified message, open routes and guide people with stewards and signs.",
                                                  "Clear and verify: confirm the area is empty and everyone has reached a place of safety."])]),
   ("Limits and decision owners", [("ul", ["Reach a place of safety within 8 minutes, or 2.5 minutes for high-risk areas, with routes 100% clear.",
                                          "The crowd manager owns a partial evacuation (A); a full evacuation belongs to strategic command or the Incident Commander under ICS.",
                                          "Pre-set decision paths (if this happens, we do that) with live trigger indicators for each path.",
                                          "Train the teams and run at least one exercise with unexpected variables before the event."]),
                                   "<b>Emergency evacuation capacity</b> = exit flow rate (people/minute) × emergency evacuation time in minutes, where flow rate = Σ (number of exits × width in metres × 66 for stairways or 82 for level routes)."]),
  ],
  "faq": [
   ("What is the target evacuation time?", "In the method used here: reach a place of safety within 8 minutes, or 2.5 minutes for high-risk areas, with evacuation routes kept completely clear."),
   ("How is emergency evacuation capacity calculated?", "Emergency evacuation capacity = exit flow rate per minute × evacuation time in minutes. Flow rate = the sum of (number of exits × width in metres × 66 for stairways or 82 for level exits)."),
   ("Who decides to evacuate?", "According to the programme material, the crowd manager owns a partial evacuation, and a full evacuation belongs to strategic command or the Incident Commander under ICS. Set this in advance in the RACI matrix."),
   ("What are the stages of the evacuation protocol?", "Four stages: detect and assess, then decide and escalate, then activate and direct, then clear and verify."),
   ("What should I do if an exit is closed on event day?", "A closed exit counts as zero. Recalculate exit and evacuation capacity; if capacity falls below the expected attendance for that section, reduce entry to it, update the plan and brief the teams."),
  ],
 },
}

P["crowd-disasters"] = {
 "ar": {
  "title": "دروس كوارث الحشود: هيلزبره وهيسل ولوف باريد وإيتايوون وغيرها | دليل مدير الحشود",
  "desc": "ست حالات دراسية لكوارث الحشود: هيلزبره 1989، هيسل 1985، لوف باريد 2010، بورسعيد 2012، ستاد دو فرانس 2022، وإيتايوون 2022: ما حدث، الخط الزمني، الأسباب، والدرس لمدير الحشود.",
  "h1": "دروس من كوارث الحشود",
  "crumb": "دروس الكوارث",
  "intro": ["أغلب كوارث الحشود لم تكن مفاجئة: سبقتها إشارات واضحة، وقرارات لم تُتخذ، وتصميم أو إدارة لم يتحملا الضغط. هذه ست حالات موثّقة، لكل منها صفحة فيها الحقائق الأساسية، وما حدث، وخط زمني، والأسباب، والربط بمفاهيم البرنامج، وبنود قائمة التحقق المرتبطة، وفيديوهات ومصادر.",
            "اقرأ النمط المشترك: سبب جذري في الحوكمة أو التصميم، وإشارة مبكرة تجاهلها أحد، وأداة كانت ستمنع الكارثة لو استُخدمت."],
 },
 "en": {
  "title": "Lessons from Crowd Disasters: Hillsborough, Heysel, Love Parade, Itaewon and more | Crowd Manager Checklist",
  "desc": "Six crowd disaster case studies: Hillsborough 1989, Heysel 1985, Love Parade 2010, Port Said 2012, Stade de France 2022 and Itaewon 2022: what happened, timeline, causes and the lesson for crowd managers.",
  "h1": "Lessons from crowd disasters",
  "crumb": "Disaster lessons",
  "intro": ["Most crowd disasters were not sudden: they were preceded by clear signals, decisions that were not taken, and design or management that could not take the pressure. These are six documented cases, each with its own page covering the key facts, what happened, a timeline, the causes, links to the programme's concepts, related checklist items, and videos and sources.",
            "Look for the common pattern: a root cause in governance or design, an early signal that someone ignored, and a tool that would have prevented the disaster had it been used."],
 },
}

P["event-day"] = {
 "ar": {
  "title": "وضع يوم الفعالية – مستويات الإنذار ومؤقت القرار 5 دقائق وسجل القرارات | دليل مدير الحشود",
  "desc": "أدوات مدير الحشود يوم الفعالية: مستويات إنذار بأربعة ألوان، إعلان الحادث، مؤقت قرار OODA خلال 5 دقائق، سجل قرارات مؤرخ، علامات السلوك، ورسائل جاهزة واتصال مباشر بالجهات.",
  "h1": "وضع يوم الفعالية: الإنذار والقرار والتوثيق",
  "crumb": "يوم الفعالية",
  "intro": ["يوم الفعالية هو وقت التنفيذ والقرار السريع، لا وقت التخطيط. هذا الوضع يضع أمامك ما تحتاجه في شاشة واحدة: مستوى الإنذار الحالي، وإعلان الحادث وإنهاؤه، والاتصال المباشر بالجهات من مصفوفة RACI، ورصد علامات السلوك في الحشد، ورسائل جاهزة للجمهور، وسجل قرارات بوقت كل قرار.",
            "صُمّم للاستخدام على الجوال في غرفة العمليات أو في الميدان، ويعمل على بيانات الفعالية المحفوظة في متصفحك."],
  "sections": [
   ("مستويات الإنذار الأربعة", [("ul", ["<b>أخضر:</b> مراقبة روتينية.", "<b>أصفر:</b> مراقبة معززة واستعداد.", "<b>برتقالي:</b> تدخل استباقي ومراقبة لصيقة.", "<b>أحمر:</b> تدخل فوري وتخصيص موارد عاجل."])]),
   ("علامات السلوك والرسائل الجاهزة", ["سجّل علامات السلوك التي تلاحظها في الحشد، مثل التدافع عند نقطة أو تجمّع غير معتاد أو توتر بين مجموعات، مع المنطقة ووقت الرصد، لتبني صورة واضحة قبل أن يتصاعد الموقف. وتوفر الصفحة رسائل جاهزة للجمهور بالعربية والإنجليزية يمكن نسخها أو إرسالها عبر واتساب، حتى تصدر الرسالة الموحدة بسرعة ومن مصدر واحد."]),
   ("مؤقت القرار وسجل القرارات", ["عند ظهور موقف يحتاج قراراً، ابدأ قراراً جديداً فيبدأ مؤقت مدته 5 دقائق وفق دورة OODA: الملاحظة، والتوجيه، والقرار، والتنفيذ. سجّل الموقف والخيارات والقرار ومن اتخذه، وهل كان تحت نظام ICS. كل قرار يُحفظ بوقته في السجل، ويمكن تصدير السجل للمراجعة بعد الفعالية."]),
  ],
 },
 "en": {
  "title": "Event-Day Mode – Alert Levels, 5-Minute Decision Timer and Decision Log | Crowd Manager Checklist",
  "desc": "Crowd manager tools for event day: four colour alert levels, incident declaration, a 5-minute OODA decision timer, a time-stamped decision log, behaviour signs, ready-made messages and direct contact with agencies.",
  "h1": "Event-day mode: alert, decide and log",
  "crumb": "Event day",
  "intro": ["Event day is the time for execution and fast decisions, not planning. This mode puts what you need on one screen: the current alert level, declaring and ending an incident, direct contact with agencies from the RACI matrix, logging behaviour signs in the crowd, ready-made public messages, and a decision log with the time of each decision.",
            "It is designed for use on a phone in the control room or in the field, and works on the event data stored in your browser."],
  "sections": [
   ("The four alert levels", [("ul", ["<b>Green:</b> routine monitoring.", "<b>Yellow:</b> enhanced monitoring, stand by.", "<b>Orange:</b> pre-emptive action, close watch.", "<b>Red:</b> immediate action, urgent resources."])]),
   ("Behaviour signs and ready-made messages", ["Log the behaviour signs you notice in the crowd, such as pushing at one point, an unusual build-up or tension between groups, with the zone and time, to build a clear picture before the situation escalates. The page also offers ready-made public messages in Arabic and English that can be copied or sent by WhatsApp, so the unified message goes out quickly and from one source."]),
   ("Decision timer and decision log", ["When a situation needs a decision, start a new decision and a 5-minute timer runs, following the OODA loop: observe, orient, decide, act. Record the situation, the options, the decision, who made it and whether it was under ICS. Every decision is saved with its time in the log, which can be exported for the post-event review."]),
  ],
 },
}

P["quiz"] = {
 "ar": {
  "title": "اختبر نفسك في إدارة الحشود – أسئلة تدريبية مع الإجابات | دليل مدير الحشود",
  "desc": "أسئلة تدريبية في إدارة الحشود: صح وخطأ واختيار من متعدد، وأسئلة وصفية بإجابات نموذجية، وتمرين RACI، ودراسة حالة لحساب السعة والمخاطر ونقطة الرافعة.",
  "h1": "اختبر نفسك في إدارة الحشود",
  "crumb": "اختبر نفسك",
  "intro": ["أسئلة تدريبية على أهم أفكار إدارة الحشود، مع الإجابة والتعليل ورابط لشرح كل موضوع. الأسئلة مستوحاة من أفكار برنامج مدير الحشود وليست منقولة منه، ومعها أسئلة إضافية من أبحاث علم الحشود العالمية مثل الكثافة ونموذج DIM-ICE وكارثة إيتايوون.",
            "تتكون الصفحة من: أسئلة صح وخطأ، وأسئلة اختيار من متعدد، وأسئلة وصفية بإجابات نموذجية، وتمرين على مصفوفة RACI، ودراسة حالة تحسب فيها السعة الآمنة وتحدد المخاطر ونقطة الرافعة. إجاباتك لا تُحفظ ولا تُرسل.",
            "اختر إجابتك أولاً ثم اقرأ التعليل، وإذا أخطأت فافتح الشرح المرتبط بالسؤال في المحتوى التعليمي. في الأسئلة الوصفية فكّر في إجابتك قبل فتح الإجابة النموذجية، وفي تمرين RACI اختر لكل جهة دورها ثم اضغط «تحقق» لمقارنة اختياراتك بالإجابة الصحيحة."],
 },
 "en": {
  "title": "Crowd Management Self-Test – Practice Questions with Answers | Crowd Manager Checklist",
  "desc": "Crowd management practice questions: true/false and multiple choice, descriptive questions with model answers, a RACI exercise and a case study on safe capacity, risks and the leverage point.",
  "h1": "Test yourself on crowd management",
  "crumb": "Self-test",
  "intro": ["Practice questions on the key ideas of crowd management, with answers, reasoning and a link to the explanation of each topic. The questions are inspired by the ideas of the crowd manager programme, not copied from it, plus extra questions from international crowd-science research such as density, the DIM-ICE model and the Itaewon disaster.",
            "The page has: true/false questions, multiple-choice questions, descriptive questions with model answers, a RACI exercise, and a case study where you calculate safe capacity and identify risks and the leverage point. Your answers are not saved or sent.",
            "Choose your answer first, then read the reasoning; if you got it wrong, open the linked explanation in the learning content. For descriptive questions, think through your answer before opening the model answer, and in the RACI exercise pick each party's role and press “Check” to compare your choices with the correct answer."],
 },
}

P["about"] = {
 "ar": {
  "title": "عن دليل مدير الحشود – من بناه ومصادره وإخلاء المسؤولية | دليل مدير الحشود",
  "desc": "عن دليل مدير الحشود (CMEC): من بناه، والبرنامج التدريبي والمصادر التي بُني عليها، وتاريخ آخر تحديث، وإخلاء المسؤولية، والخصوصية.",
  "h1": "عن دليل مدير الحشود",
  "crumb": "عن الموقع",
  "intro": ["دليل مدير الحشود (Crowd Manager Event Checklist – CMEC) أداة مجانية مفتوحة المصدر بناها <a href=\"https://alioh.com\" rel=\"author\">Ali Alohali</a>، مطوّر ويب مستقل، كمرجع عملي بعد دراسته برنامج «إدارة الحشود في الفعاليات الرياضية – مسار مدير الحشود» من معهد إعداد القادة ووزارة الرياضة.",
            "المحتوى التعليمي وقائمة التحقق مقتبسان بتصرّف ومُعدّلان من أفكار البرنامج، ومعهما مفاهيم من مراجع عالمية في سلامة الحشود، أبرزها الدليل الأخضر لسلامة الملاعب الرياضية، وأبحاث علم الحشود المذكورة في المصادر. الموقع ليس منتجاً رسمياً للمعهد أو الوزارة.",
            "يُحدَّث الموقع عند إضافة محتوى أو أدوات جديدة، ويظهر تاريخ آخر تحديث أسفل كل صفحة. الهدف أن يجد مدير الحشود والمنظّم في مكان واحد ما يحتاجه للتخطيط: قائمة تحقق، وأدوات حساب، وشرحاً مبسطاً، ودروساً من حوادث حقيقية."],
  "sections": [
   ("الخصوصية", ["بيانات خططك تُحفظ في متصفحك فقط (localStorage) ولا تُرسل لأي خادم. يستخدم الموقع Google Analytics لإحصاء الزيارات واستخدام الأدوات بشكل مجمّع فقط، دون إرسال محتوى خططك."]),
   ("الشيفرة المصدرية", ["الموقع مفتوح المصدر على GitHub: <a href=\"https://github.com/alioh/CMEC\">github.com/alioh/CMEC</a>. الاقتراحات والتصحيحات مرحّب بها عبر صفحة المشروع أو عبر <a href=\"https://alioh.com\">alioh.com</a>."]),
  ],
 },
 "en": {
  "title": "About the Crowd Manager Checklist – Author, Sources and Disclaimer | Crowd Manager Checklist",
  "desc": "About the Crowd Manager Event Checklist (CMEC): who built it, the training programme and sources it is based on, last updated date, disclaimer and privacy.",
  "h1": "About the Crowd Manager Checklist",
  "crumb": "About",
  "intro": ["The Crowd Manager Event Checklist (CMEC) is a free, open-source tool built by <a href=\"https://alioh.com\" rel=\"author\">Ali Alohali</a>, an independent web developer, as a practical reference after studying the “Crowd Management in Sports Events – Crowd Manager track” programme of the Leaders Development Institute and the Ministry of Sport, Saudi Arabia.",
            "The learning content and checklist are adapted and modified from the programme's ideas, together with concepts from international crowd-safety references, mainly the Guide to Safety at Sports Grounds (Green Guide) and the crowd-science research listed in the sources. The site is not an official product of the institute or the ministry.",
            "The site is updated when new content or tools are added, and the last update date appears at the bottom of every page. The aim is for crowd managers and organisers to find in one place what they need to plan: a checklist, calculators, plain explanations and lessons from real incidents."],
  "sections": [
   ("Privacy", ["Your plan data is stored only in your browser (localStorage) and is never sent to a server. The site uses Google Analytics only to count visits and tool use in aggregate, without sending the content of your plans."]),
   ("Source code", ["The site is open source on GitHub: <a href=\"https://github.com/alioh/CMEC\">github.com/alioh/CMEC</a>. Suggestions and corrections are welcome through the project page or via <a href=\"https://alioh.com\">alioh.com</a>."]),
  ],
 },
}

# Order used for navigation lists, sitemap and llms.txt
ORDER = ["home", "checklist", "capacity-calculator", "raci-matrix", "risk-assessment", "evacuation-plan", "event-day", "crowd-disasters", "quiz", "about"]

# Worked example for the calculator (numbers are computed in build.py and checked against app.js calc())
EXAMPLE = {"built": 40000, "oos": 1000, "S": 0.9, "P": 1.0, "gates": 50, "rate": 660,
           "exits": [(12, 2.5, 66), (6, 3.0, 82)], "evac": 8}
