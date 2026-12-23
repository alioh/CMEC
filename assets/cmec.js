/* CMEC – content data (Arabic / English). Source: Sports Crowd Management – Manager track (LDI / Ministry of Sport) */
const LESSONS = {
  H89: {ar:"هيلزبره 1989", en:"Hillsborough 1989",
    rootAr:"لا مالك لقرار السعة", rootEn:"No owner for the capacity decision",
    sigAr:"معدّل العبور مقابل المنتظرين", sigEn:"Pass-through rate vs. people waiting",
    toolAr:"RACI + السعة الآمنة", toolEn:"RACI + safe capacity",
    lessonAr:"السعة الآمنة وفصل التدفقات ووحدة القيادة قرارات حوكمة تُتخذ وتُملك مسبقاً.",
    lessonEn:"Safe capacity, flow separation and unity of command are governance decisions owned in advance."},
  HY85: {ar:"هيسل 1985", en:"Heysel 1985",
    rootAr:"اعتماد منشأة غير صالحة وفصل غير كافٍ", rootEn:"Unfit venue approved, weak segregation",
    sigAr:"قذف الأشياء عبر الفصل", sigEn:"Objects thrown across segregation",
    toolAr:"قائمة البنية والفصل", toolEn:"Structure & segregation checklist",
    lessonAr:"سلوك الجماهير المتنافسة يُدار بالتصميم والفصل الاستباقي قبل الاستجابة.",
    lessonEn:"Rival-fan behaviour is managed by design and proactive segregation before response."},
  LP10: {ar:"لوف باريد 2010", en:"Love Parade 2010",
    rootAr:"نقطة فشل مفردة (منفذ وحيد)", rootEn:"Single point of failure (one access route)",
    sigAr:"تباطؤ التدفق عند المنحدر", sigEn:"Flow slowing at the ramp",
    toolAr:"عتبات الإنذار بالبيانات", toolEn:"Data-driven alert thresholds",
    lessonAr:"تصميم التدفق قرار مخاطر استراتيجي؛ المنفذ الوحيد يُزال في مرحلة التصميم.",
    lessonEn:"Flow design is a strategic risk decision; a single access route must be removed at design stage."},
  PS12: {ar:"بورسعيد 2012", en:"Port Said 2012",
    rootAr:"مؤشرات بلا تفعيل", rootEn:"Indicators without activation",
    sigAr:"النزول المتكرر إلى الملعب", sigEn:"Repeated pitch incursions",
    toolAr:"مصفوفة التحديث + RACI", toolEn:"Update matrix + RACI",
    lessonAr:"خطة لا تُفعَّل عند المؤشر الصحيح = لا خطة؛ والفجوة بين الجهات أخطر من ضعف جهة واحدة.",
    lessonEn:"A plan not activated at the right indicator is no plan; gaps between agencies are worse than one weak agency."},
  SDF22: {ar:"ستاد دو فرانس 2022", en:"Stade de France 2022",
    rootAr:"لا إشراف موحّد", rootEn:"No unified oversight",
    sigAr:"تكدّس عند نقطة التفتيش", sigEn:"Crowding at the checkpoint",
    toolAr:"خطة اتصال + قائمة الامتثال", toolEn:"Communication plan + compliance checklist",
    lessonAr:"الرسالة الأولى الخاطئة أعلى كلفة من صمت مدروس قصير؛ ونزاهة التذاكر التزام.",
    lessonEn:"A wrong first message costs more than a short considered silence; ticket integrity is an obligation."},
  IT22: {ar:"إيتايوون 2022", en:"Itaewon 2022",
    rootAr:"تجمع كبير بلا منظّم ولا مالك لخطة الحشود", rootEn:"Large gathering with no organiser or crowd-plan owner",
    sigAr:"بلاغات متكررة عن ازدحام خطر لساعات", sigEn:"Repeated calls about dangerous crowding for hours",
    toolAr:"الحوكمة + مراقبة الكثافة", toolEn:"Governance + density monitoring",
    lessonAr:"غياب المنظّم لا يلغي الحاجة لخطة؛ الكثافة في الممرات الضيقة المنحدرة تُضبط عند المداخل قبل أن تصبح قاتلة.",
    lessonEn:"No organiser does not remove the need for a plan; density in narrow sloping passages is controlled at the entrances before it turns deadly."}
};

/* item: [id, ar, en, critical(1/0), outOfScope(1/0), lessonKey] */
const PHASES = [
 {id:"p1", ar:"الحوكمة والأدوار", en:"Governance & roles", whenAr:"قبل الفعالية بأسابيع", whenEn:"Weeks before",
  goalAr:"لا يبقى أي قرار حرِج بلا مالك واضح قبل الفعالية.", goalEn:"No critical decision is left without a clear owner before the event.",
  tools:["raci"],
  groups:[
   {ar:"الصلاحيات وحدودها", en:"Authority and its limits", items:[
    ["p1a1","توثيق ما يملكه مدير الحشود: خطة إدارة الحشود، مصفوفة المخاطر، التخطيط التشغيلي، السعة الآمنة، حوكمة الأدوار، القيادة والتنسيق في VOC/EOC، مراجعة ما بعد الحدث.","Document what the crowd manager owns: crowd management plan, risk matrix, operational planning, safe capacity, role governance, leading and coordinating in VOC/EOC, post-event review.",1,0,"H89"],
    ["p1a2","توثيق ما لا يملكه: الإنفاذ الأمني، قيادة الاستجابة الميدانية بدلاً من ICS، تشغيل أنظمة المراقبة فنياً، اعتماد الاشتراطات الهندسية، التدخل المباشر في مهام المشرف والمنظم.","Document what they do not own: security enforcement, leading field response instead of ICS, technical operation of monitoring systems, approving engineering requirements, direct intervention in supervisor/steward tasks.",0,0,""],
    ["p1a3","فصل مكتوب بين صلاحيات مدير الحشود والجهة الأمنية.","Written separation between crowd manager and security authority.",0,0,""],
    ["p1a4","تحديد جهة الحوكمة الاستراتيجية التي تعتمد السياسات ومعايير السلامة والميزانيات والقرارات السيادية (إلغاء، تأجيل، إخلاء شامل).","Identify the strategic governance body that approves policies, safety standards, budgets and sovereign decisions (cancel, postpone, full evacuation).",0,1,""]]},
   {ar:"مراكز العمليات ونقطة الانتقال", en:"Operations centres & hand-over point", items:[
    ["p1b1","تجهيز VOC بممثلي الجهات: إدارة الملعب، منظمو الحشود، الأمن، الصيانة، البث، الشرطة، الإسعاف.","Set up the VOC with all agencies: venue management, stewards, security, maintenance, broadcast, police, ambulance.",1,0,""],
    ["p1b2","تحديد EOC وجهاته (الدفاع المدني، الشرطة، الصحة، المرور، الجهات الحكومية) وشروط تفعيله: أزمة تتجاوز قدرات الملعب.","Define the EOC, its agencies (civil defence, police, health, traffic, government) and its activation trigger: a crisis beyond venue capability.",0,0,""],
    ["p1b3","تعريف صريح لنقطة الانتقال إلى ICS: من يعلن الحادث، ومن هو قائد الحادث (IC)، وأين مركز القيادة الميداني (ICP).","Explicit hand-over point to ICS: who declares the incident, who the Incident Commander (IC) is, where the Incident Command Post (ICP) is.",1,0,"H89"],
    ["p1b4","توثيق دور مدير الحشود بعد إعلان الحادث: إسناد بالمعلومات والموارد والتنسيق، لا إنفاذ.","Document the crowd manager's role after declaration: support with information, resources and coordination, not enforcement.",0,0,""],
    ["p1b5","قنوات تصعيد موثقة لكل مستوى، مع زمن استجابة مستهدف.","Documented escalation channels for each level, with a target response time.",0,0,""]]},
   {ar:"مصفوفة RACI", en:"RACI matrix", items:[
    ["p1c1","حصر القرارات الحرجة (8 على الأقل) وتوزيع R/A/C/I على 5 جهات على الأقل.","List critical decisions (at least 8) and assign R/A/C/I across at least 5 agencies.",1,0,""],
    ["p1c2","التحقق: A واحد فقط في كل صف، وR واحد على الأقل، وعدد قليل من C حتى لا يبطؤ القرار.","Check: exactly one A per row, at least one R, few Cs so decisions stay fast.",0,0,""],
    ["p1c3","تغطية القرارات الأساسية: السعة، إيقاف الدخول، إعادة توجيه التدفق، فتح وإغلاق البوابات، الشغب، الإخلاء الجزئي، الإسناد الطبي، الحريق، أعطال البوابات، الرسالة الموحدة.","Cover key decisions: capacity, stopping entry, re-routing flow, opening/closing gates, disorder, partial evacuation, medical support, fire, gate failures, the unified message.",0,0,""],
    ["p1c4","تحديد فجوتين على الأقل (صف بلا A أو بأكثر من A) ومعالجتهما.","Identify at least two gaps (row with no A or more than one A) and fix them.",0,0,""],
    ["p1c5","اعتماد المصفوفة رسمياً وتعميمها على كل الجهات.","Formally approve the matrix and share it with all agencies.",0,0,""]]},
   {ar:"تقييم النموذج الإشرافي (8 معايير)", en:"Supervisory model review (8 criteria)", items:[
    ["p1d1","مالك A واحد واضح لكل قرار حرِج.","One clear A for every critical decision.",0,0,""],
    ["p1d2","نقطة انتقال صريحة إلى ICS.","Explicit hand-over point to ICS.",0,0,""],
    ["p1d3","قنوات تصعيد موثقة مع زمن استجابة مستهدف.","Documented escalation channels with target response time.",0,0,""],
    ["p1d4","فصل واضح بين صلاحيات المدير والجهة الأمنية.","Clear separation between manager and security authority.",0,0,""],
    ["p1d5","مركز عمليات بأدوار ومهام محددة.","Operations centre with defined roles and tasks.",0,0,""],
    ["p1d6","آلية اعتماد للسعة الآمنة.","Approval mechanism for safe capacity.",0,0,""],
    ["p1d7","مصفوفة RACI مفعّلة بين الجهات.","RACI matrix active across agencies.",0,0,""],
    ["p1d8","حلقة مراجعة ما بعد الحدث والتحسين المستمر.","Post-event review and continuous-improvement loop.",0,0,""]]}
  ]},
 {id:"p2", ar:"السعة الآمنة والتصميم والتدفق", en:"Safe capacity, design & flow", whenAr:"قبل الفعالية بأسابيع", whenEn:"Weeks before",
  goalAr:"سعة معتمدة = الأدنى بين القيود، لا المتوسط ولا الإنشائية؛ وتصميم يمنع الاختناق قبل حدوثه.", goalEn:"Approved capacity = the lowest constraint, not the average and not the built capacity; a design that prevents bottlenecks.",
  tools:["capacity"],
  groups:[
   {ar:"جمع البيانات", en:"Data collection", items:[
    ["p2a1","السعة الإنشائية (عدد المقاعد)، وعدد المقاعد الخارجة عن الخدمة.","Built capacity (seats) and seats out of service.",0,0,""],
    ["p2a2","تقييم عامل P (الحالة المادية) وعامل S (إدارة السلامة)، وكلاهما بين 0 و1.","Assess factor P (physical condition) and factor S (safety management), both 0–1.",0,0,""],
    ["p2a3","التأكد من وجود شهادة سلامة المنشأة وصلاحيتها (اختصاص جهة السلامة والمنشأة).","Confirm the venue safety certificate exists and is valid (safety/venue authority's remit).",1,1,"HY85"],
    ["p2a4","عدد البوابات الدوّارة ومعدل الدخول الفعلي لكل بوابة.","Number of turnstiles and actual entry rate per gate.",0,0,""],
    ["p2a5","عدد المخارج وعرضها ونوعها: سلالم/منحدرات أو مستوية.","Number, width and type of exits: stairs/ramps or level.",0,0,""],
    ["p2a6","زمن الإخلاء المستهدف: عادي ≤ 8 دقائق، طارئ 2.5–8 دقائق، والمناطق عالية الخطورة 2.5 دقيقة.","Target evacuation time: normal ≤ 8 min, emergency 2.5–8 min, high-risk zones 2.5 min.",0,0,""]]},
   {ar:"الحساب (معادلات الدليل الأخضر)", en:"Calculation (Green Guide formulas)", items:[
    ["p2b1","سعة الاستيعاب = المقاعد الصالحة × S × P","Holding capacity = valid seats × S × P",0,0,""],
    ["p2b2","سعة الدخول = البوابات × 660 شخص/بوابة/ساعة (660 حد أعلى؛ يُستخدم المعدل الفعلي إن كان أقل).","Entry capacity = gates × 660 persons/gate/hour (660 is a ceiling; use the actual rate if lower).",0,0,""],
    ["p2b3","سعة الخروج = عرض × عدد المخارج × 66 (درج/منحدر) أو 82 (مستوٍ) × 8 د","Exit capacity = width × number of exits × 66 (stairs/ramp) or 82 (level) × 8 min",0,0,""],
    ["p2b4","سعة الإخلاء الطارئ = عرض × عدد المخارج × 66 أو 82 × زمن الإخلاء","Emergency evacuation capacity = width × exits × 66 or 82 × evacuation time",0,0,""],
    ["p2b5","السعة المعتمدة = الأدنى بين القيود، مع تحديد القيد الحاكم وتوثيقه.","Approved capacity = the lowest constraint; identify and document the governing constraint.",1,0,"H89"],
    ["p2b6","حساب السعة لكل منطقة أو مدرج على حدة، ثم للملعب كاملاً.","Calculate per zone/stand, then for the whole venue.",0,0,""],
    ["p2b7","مراجعة حدود الكثافة لمناطق الوقوف: 4–4.7 شخص/م² كحد أقصى.","Check standing-area density limits: 4–4.7 persons/m² maximum.",0,0,""],
    ["p2b8","اعتماد السعة رسمياً من مالك القرار (A) وإبلاغ التذاكر والتشغيل.","Formal capacity approval by the decision owner (A); inform ticketing and operations.",1,0,""]]},
   {ar:"التصميم والتدفق", en:"Design & flow", items:[
    ["p2c1","رسم خريطة كاملة (100%) لنقاط الاختناق.","Map 100% of bottlenecks.",1,0,""],
    ["p2c2","فحص أنواع الاختناق: منفذ وحيد، تضييق مفاجئ، تقاطع مسارين، درج أو منعطف حاد، بوابة سعتها أقل من التدفق الوارد.","Check bottleneck types: single access, sudden narrowing, crossing flows, stairs or sharp turns, a gate slower than incoming flow.",0,0,""],
    ["p2c3","لا نقاط فشل مفردة: لكل منطقة أكثر من منفذ.","No single points of failure: every zone has more than one route.",1,0,"LP10"],
    ["p2c4","فصل مسارات الدخول عن مسارات الخروج.","Separate entry routes from exit routes.",0,0,"LP10"],
    ["p2c5","عرض الممرات يتناسب مع معدل التدفق.","Corridor widths match the flow rate.",0,0,""],
    ["p2c6","توزيع البوابات لتخفيف ضغط الذروة، وتحديد بوابات احتياطية.","Distribute gates to ease peak load; designate backup gates.",0,0,""],
    ["p2c7","نقاط التفتيش في مساحات مفتوحة بعدد كافٍ من النقاط والمنظمين، لا على منحدر أو في ممر ضيق.","Checkpoints in open areas with enough lanes and stewards, not on a ramp or narrow corridor.",0,0,"SDF22"],
    ["p2c8","فصل مادي بين الجماهير المتنافسة: بوابات ومسارات ومدرجات منفصلة مع منطقة عازلة.","Physical segregation of rival fans: separate gates, routes and stands with a buffer zone.",1,0,"HY85"],
    ["p2c9","عزل المقاعد الخارجة عن الخدمة بحواجز ولوحات، وإيقاف بيع تذاكرها.","Close off out-of-service seats with barriers and signs; stop selling them.",0,0,""],
    ["p2c10","لوحات إرشادية واضحة ومتعددة اللغات.","Clear multilingual wayfinding signs.",0,0,""],
    ["p2c11","اختبار سيناريو إخلاء ضمن الزمن المستهدف قبل الفعالية.","Test an evacuation scenario within the target time before the event.",1,0,""],
    ["p2c12","اقتراح تعديلين على الأقل لتقليل زمن الإخلاء.","Propose at least two changes that reduce evacuation time.",0,0,""]]}
  ]},
 {id:"p3", ar:"المخاطر والاستعداد للطوارئ", en:"Risk & emergency readiness", whenAr:"قبل الفعالية", whenEn:"Before the event",
  goalAr:"مصفوفة مخاطر معتمدة، وخريطة تبعات تكشف نقطة الرافعة، وخطة طوارئ تتكيف مع المؤشرات.", goalEn:"An approved risk matrix, a consequence map that reveals the leverage point, and an emergency plan that adapts to indicators.",
  tools:["risks","chain"],
  groups:[
   {ar:"تقييم المخاطر (5 خطوات)", en:"Risk assessment (5 steps)", items:[
    ["p3a1","تحديد السياق: المنشأة، نوع الفعالية، فئات الجمهور، القيود التنظيمية.","Set the context: venue, event type, audience groups, regulatory limits.",0,0,""],
    ["p3a2","حصر المخاطر (10 على الأقل) عبر الفئات الخمس: تشغيلية، بشرية، بنيوية، أمنية، بيئية.","List risks (at least 10) across five categories: operational, human, structural, security, environmental.",1,0,""],
    ["p3a3","الدرجة = الاحتمالية × الأثر (1–5 لكل منهما، 1–25 للدرجة).","Score = likelihood × impact (1–5 each, 1–25 total).",0,0,""],
    ["p3a4","الأولوية: أحمر 15–25، برتقالي 10–14، أصفر 5–9، أخضر 1–4.","Priority: red 15–25, orange 10–14, yellow 5–9, green 1–4.",0,0,""],
    ["p3a5","لكل خطر أحمر أو برتقالي: ضابط وقائي، ضابط تصحيحي، ومالك (A) مربوط بـ RACI.","For each red/orange risk: a preventive control, a corrective control, and an owner (A) linked to RACI.",0,0,""],
    ["p3a6","تغطية 90% على الأقل من فئات الخطر، واعتماد المصفوفة رسمياً.","Cover at least 90% of risk categories; approve the matrix formally.",0,0,""]]},
   {ar:"خريطة التبعات ونقطة الرافعة", en:"Consequence map & leverage point", items:[
    ["p3b1","رسم سلسلة التبعات لكل خطر أحمر: كل خطر عقدة، والسهم من المؤثِّر إلى المتأثِّر.","Map the consequence chain for each red risk: each risk is a node, arrows go from cause to effect.",0,0,""],
    ["p3b2","تحديد 3 حلقات على الأقل: الضغط الإجرائي والبيئي، الشائعات والسلوك الجماعي، الاستجابة الأمنية الحادة.","Identify at least 3 loops: procedural & environmental pressure, rumours & collective behaviour, acute security response.",0,0,""],
    ["p3b3","تحديد نقطة الرافعة: نسأل عند كل عقدة «هل أستطيع التدخل هنا؟» ونختار العقدة التي تتفرع منها أكثر الحلقات، مبكرة في السلسلة وضمن الصلاحية.","Find the leverage point: ask at each node \"can I intervene here?\" and pick the node that feeds the most loops, early in the chain and within authority.",1,0,"LP10"],
    ["p3b4","بناء حلّين على الأقل عند نقطة الرافعة لخفض احتمالية الخطر.","Build at least two solutions at the leverage point to reduce likelihood.",0,0,""]]},
   {ar:"خطة الطوارئ الديناميكية", en:"Dynamic emergency plan", items:[
    ["p3c1","مسارات قرار مسبقة (إذا حدث كذا، نفعل كذا) مع بدائل جاهزة.","Pre-defined if–then decision paths with ready alternatives.",0,0,""],
    ["p3c2","مؤشرات تفعيل لحظية معرّفة لكل مسار.","Real-time activation indicators defined for each path.",0,0,"PS12"],
    ["p3c3","مصفوفة التحديث اللحظي: طفيف = مراقبة معززة، متوسط = تعديل ضمن الخطة، كبير = تفعيل البديل، سريع وحاد = تصعيد وإعادة تخطيط عبر EOC/ICS.","Real-time update matrix: minor = enhanced monitoring, moderate = adjust within plan, major = activate alternative, rapid & severe = escalate and re-plan via EOC/ICS.",1,0,"PS12"],
    ["p3c4","بروتوكول إخلاء بأربع مراحل: الكشف والتقدير، القرار والتصعيد، التفعيل والتوجيه، التفريغ والتحقق.","Four-stage evacuation protocol: detect & assess, decide & escalate, activate & direct, clear & verify.",1,0,""],
    ["p3c5","حدود الإخلاء: 8 دقائق إلى منطقة آمنة، 2.5 دقيقة للمناطق عالية الخطورة، ومسارات خالية 100%.","Evacuation limits: 8 min to a safe area, 2.5 min in high-risk zones, routes 100% clear.",0,0,""],
    ["p3c6","صاحب قرار الإخلاء: الجزئي لمدير الحشود (A)، والشامل للقيادة الاستراتيجية أو ICS.","Evacuation owner: partial = crowd manager (A); full = strategic leadership or ICS.",0,0,""],
    ["p3c7","تدريب الفرق ومحاكاة واحدة على الأقل مع متغيرات طارئة.","Train teams and run at least one simulation with injected variables.",0,0,""]]},
   {ar:"جاهزية خطة الطوارئ", en:"Emergency plan readiness", items:[
    ["p3d1","ضابط وقائي وتصحيحي لكل سيناريو.","Preventive and corrective control for each scenario.",0,0,""],
    ["p3d2","زمن إخلاء مستهدف قابل للقياس.","Measurable target evacuation time.",0,0,""],
    ["p3d3","حدود تصعيد ونقطة انتقال إلى ICS.","Escalation limits and ICS hand-over point.",0,0,""],
    ["p3d4","أدوار وملّاك في RACI لكل إجراء.","Roles and owners in RACI for every action.",0,0,""],
    ["p3d5","قابلية التحديث الديناميكي مختبرة مسبقاً.","Dynamic updating tested in advance.",0,0,""]]}
  ]},
 {id:"p4", ar:"الحماية والوصول والتواصل والتنسيق", en:"Safeguarding, access, communication & coordination", whenAr:"قبل الفعالية", whenEn:"Before the event",
  goalAr:"فعالية آمنة لكل الفئات، برسالة موحدة وتنسيق بلا فجوات؛ الفجوة بين الجهات أخطر من ضعف جهة واحدة.", goalEn:"A safe event for every group, one message and gap-free coordination; gaps between agencies are worse than one weak agency.",
  tools:[],
  groups:[
   {ar:"الحماية (Safeguarding)", en:"Safeguarding", items:[
    ["p4a1","تعيين مسؤول حماية (A) معروف لكل الفرق.","Appoint a safeguarding lead (A) known to all teams.",1,0,""],
    ["p4a2","سياسة حماية مكتوبة بعناصرها الأربعة: الالتزام، المعيار القابل للقياس (مثل الاستجابة للبلاغ ≤ 5 دقائق)، المالك، آلية المراجعة.","Written safeguarding policy with four parts: commitment, measurable standard (e.g. report response ≤ 5 min), owner, review mechanism.",0,0,""],
    ["p4a3","بروتوكول بلاغات معلن: الاستقبال ← التقدير ← الاستجابة ← التصعيد والتوثيق السري.","Published reporting protocol: receive → assess → respond → escalate & document confidentially.",0,0,""],
    ["p4a4","الأطفال: نقاط تجمّع، أساور تعريف، مسارات آمنة، وإجراء واضح للطفل التائه.","Children: meeting points, ID wristbands, safe routes, a clear lost-child procedure.",0,0,""],
    ["p4a5","كبار السن: مقاعد، وصول ميسّر، أماكن راحة.","Older people: seating, easy access, rest areas.",0,0,""],
    ["p4a6","الفئات الهشة: خصوصية ودعم نفسي عند الحاجة.","Vulnerable groups: privacy and psychological support when needed.",0,0,""],
    ["p4a7","إجراءات وقائية واستجابة منظمة للتهديدات على نمط قانون مارتن (حماية الأماكن العامة 2025).","Preventive measures and organised threat response in the spirit of Martyn's Law (Protect Duty 2025).",0,1,""]]},
   {ar:"تسهيل الوصول والوعي الثقافي", en:"Accessibility & cultural awareness", items:[
    ["p4b1","الوصول المادي: منحدرات، مصاعد، مقاعد ومسارات مخصصة.","Physical access: ramps, lifts, dedicated seating and routes.",0,0,""],
    ["p4b2","الوصول الحسي: إشارات بصرية وسمعية ولمسية، ولغة إشارة.","Sensory access: visual, audio and tactile cues, sign language.",0,0,""],
    ["p4b3","الوصول المعلوماتي: معلومات ميسّرة بلغات متعددة، منها لغة جماهير الضيوف.","Information access: easy-read, multilingual information incl. visiting fans' language.",0,0,""],
    ["p4b4","الوصول الخدمي: نقاط مساعدة ومرافقة معلنة، وأولوية بلا وصم أو عزل.","Service access: announced help points and escorts, priority without stigma or isolation.",0,0,""],
    ["p4b5","لكل متطلب وصول: مالك ومعيار تحقق قبل الحدث.","Every access requirement has an owner and a pre-event verification standard.",0,0,""],
    ["p4b6","تحليل تركيبة الجمهور وحساسياته الثقافية وتكييف التفتيش والتعامل.","Analyse audience mix and cultural sensitivities; adapt screening and conduct.",0,0,"SDF22"],
    ["p4b7","تدريب الفرق على التعامل المحترم والعادل والمتسق.","Train staff in respectful, fair and consistent conduct.",0,0,""],
    ["p4b8","تدخل لكل مصدر توتر: تنافس = فصل، ازدحام = إدارة انتظار وتواصل شفاف، سوء فهم = توضيح ووساطة، شعور بالظلم = إجراء عادل ومتسق.","An intervention per tension source: rivalry = segregation, crowding = queue management & transparency, misunderstanding = clarification & mediation, sense of unfairness = fair consistent procedure.",0,0,"HY85"],
    ["p4b9","اختبار الوصول قبل الحدث وآلية تغذية راجعة من الفئات.","Test access before the event; collect feedback from user groups.",0,0,""]]},
   {ar:"التواصل والاتصال الأزموي", en:"Communication & crisis messaging", items:[
    ["p4c1","مصدر واحد موثوق للمعلومة، ومالك للرسالة الموحدة، والإعلام ينسّق قبل أي نشر.","One trusted source, an owner for the unified message; media coordinates before anything is published.",0,0,"SDF22"],
    ["p4c2","3 قنوات اتصال على الأقل بالتوازي: إذاعة داخلية، شاشات، تطبيق/رسائل، منصات رسمية.","At least 3 parallel channels: PA, screens, app/SMS, official social accounts.",1,0,""],
    ["p4c3","رسائل معدّة مسبقاً للسيناريوهات (تأخير الدخول، إغلاق بوابة، إخلاء جزئي، نفي شائعة) بكل اللغات المطلوبة.","Pre-written messages for scenarios (entry delay, gate closure, partial evacuation, rumour denial) in every required language.",0,0,""],
    ["p4c4","مبادئ الرسالة: صدق وشفافية ضمن حدود الأمن، سرعة، اتساق، تعليمات قابلة للتنفيذ.","Message principles: honest and transparent within security limits, fast, consistent, actionable.",0,0,""],
    ["p4c5","رصد الشائعات وتفنيدها بالحقائق، ورسائل دورية تستبق الفراغ.","Monitor and rebut rumours with facts; send periodic updates to pre-empt information gaps.",0,0,""],
    ["p4c6","قناة اتصال احتياطية بين غرفة العمليات والأمن والميدان.","Backup radio/comms channel between ops room, security and field.",0,0,""]]},
   {ar:"التنسيق مع أصحاب المصلحة", en:"Stakeholder coordination", items:[
    ["p4d1","خريطة أصحاب مصلحة تغطي 5 جهات على الأقل مع نطاق قرار كل جهة: الأمنية (الإنفاذ)، السلامة والمنشأة (الاشتراطات والإخلاء)، التشغيل والتذاكر، الطوارئ الطبية، الإعلام.","Stakeholder map covering at least 5 agencies and their decision scope: security (enforcement), safety & venue (requirements & evacuation), operations & ticketing, medical, media.",1,0,"PS12"],
    ["p4d2","اجتماعات تخطيط مشتركة قبل الحدث، يُعتمد فيها RACI وتُوحَّد القنوات.","Joint planning meetings before the event to approve RACI and unify channels.",0,0,""],
    ["p4d3","بروتوكول لحل التعارض: الرجوع إلى RACI، ثم التصعيد إلى المالك (A)، ثم توحيد المعلومة عبر مركز العمليات.","Conflict-resolution protocol: refer to RACI, escalate to the owner (A), unify information via the ops centre.",0,0,""],
    ["p4d4","محاضر قرار موثقة لكل اجتماع تنسيق.","Documented decision minutes for every coordination meeting.",0,0,""]]}
  ]},
 {id:"p5", ar:"يوم الفعالية وإدارة الأزمة", en:"Event day & crisis management", whenAr:"قبل/أثناء/بعد المباراة", whenEn:"Before/during/after the match",
  goalAr:"ترى المؤشر مبكراً، وتقرر خلال 5 دقائق أو أقل ضمن صلاحيتك، وتصعّد للجهة الصحيحة في الوقت الصحيح.", goalEn:"See the indicator early, decide within 5 minutes inside your authority, escalate to the right party at the right time.",
  tools:["day"],
  groups:[
   {ar:"قبل فتح البوابات", en:"Before gates open", items:[
    ["p5a1","إحاطة تشغيلية لكل الجهات في VOC: السعة، المخاطر الحمراء، نقطة الرافعة، ملّاك القرارات، نقطة الانتقال إلى ICS.","Operational briefing in the VOC: capacity, red risks, leverage point, decision owners, ICS hand-over point.",1,0,""],
    ["p5a2","فحص ميداني: مسارات الإخلاء والسلالم خالية 100%، المخارج تعمل، الفصل قائم، المقاعد الخارجة عن الخدمة معزولة.","Field check: evacuation routes and stairs 100% clear, exits working, segregation in place, out-of-service seats closed.",1,0,""],
    ["p5a3","اختبار الأنظمة: البوابات، العد الإلكتروني، الكاميرات، الإذاعة الداخلية، اللاسلكي والقناة الاحتياطية.","Systems test: gates, electronic counting, CCTV, PA, radios and backup channel.",0,0,""],
    ["p5a4","فتح البوابات مبكراً بما يتناسب مع سعة الدخول، وتوزيع الجماهير حسب التذكرة.","Open gates early enough for entry capacity; direct fans to gates by ticket.",0,0,"H89"]]},
   {ar:"أثناء الفعالية: المراقبة والتنبؤ", en:"During: monitoring & prediction", items:[
    ["p5b1","مراقبة لحظية من VOC للكثافة والعد الإلكتروني لمنع تجاوز السعة وتوقّع الاختناق.","Real-time VOC monitoring of density and counts to prevent overcapacity and anticipate bottlenecks.",0,0,"IT22"],
    ["p5b2","مستويات الإنذار: أخضر روتيني، أصفر مراقبة معززة، برتقالي تدخل استباقي، أحمر تدخل فوري وموارد عاجلة.","Alert levels: green routine, yellow enhanced monitoring, orange pre-emptive action, red immediate action and urgent resources.",0,0,""],
    ["p5b3","رصد مؤشرات الإنذار السلوكي المبكر.","Watch early behavioural warning signs.",0,0,"PS12"],
    ["p5b4","مراقبة معدل العبور مقابل أعداد المنتظرين عند البوابات.","Monitor pass-through rate vs. people waiting at gates.",0,0,"H89"],
    ["p5b5","تصنيف نمط الحشد قبل التدخل: تعبيري، اندفاعي، مؤشرات تحول عدائي، عدائي فعلي (إسناد الأمن بلا إنفاذ).","Classify crowd type before acting: expressive, surging, signs of hostility, actually hostile (support security, no enforcement).",0,0,""],
    ["p5b6","تقييم موثوقية البيانات دون انتظار يقين كامل؛ التقنية أداة والقرار للمدير.","Judge data reliability without waiting for certainty; technology is a tool, the decision is the manager's.",0,0,""]]},
   {ar:"القرار تحت الضغط (OODA ≤ 5 دقائق)", en:"Decision under pressure (OODA ≤ 5 min)", items:[
    ["p5c1","الرصد: جمع المؤشرات من مركز العمليات وتقارير الميدان.","Observe: gather indicators from the ops centre and field reports.",0,0,""],
    ["p5c2","التوجيه: ما نوع الأزمة؟ وما حدود صلاحيتي حسب RACI؟","Orient: what kind of crisis? What is my authority under RACI?",0,0,""],
    ["p5c3","القرار: ضمن الصلاحية وموثق فوراً (الموقف، الخيارات، القرار والمبرر، الوقت والتصعيد).","Decide: within authority and logged immediately (situation, options, decision & rationale, time & escalation).",1,0,""],
    ["p5c4","الفعل والتصعيد: التنفيذ مع رسالة متسقة، والتصعيد إلى ICS إذا أُعلن الحادث.","Act & escalate: execute with a consistent message; escalate to ICS if an incident is declared.",0,0,""]]},
   {ar:"عند إعلان الحادث", en:"When an incident is declared", items:[
    ["p5d1","تسليم القيادة الميدانية لقائد الحادث (ICS) دون ازدواجية في السلطة.","Hand field command to the Incident Commander (ICS) without dual authority.",1,0,"H89"],
    ["p5d2","تفعيل EOC للدعم بالموارد دون التدخل في تكتيك الميدان.","Activate the EOC for resource support without interfering in field tactics.",0,0,""],
    ["p5d3","VOC يصبح «عين الميدان» التي تنقل الصورة الحية للجميع.","The VOC becomes the \"eyes on the ground\" sharing the live picture.",0,0,""],
    ["p5d4","دور مدير الحشود: إسناد بالمعلومات والموارد والتنسيق، لا إنفاذ.","Crowd manager's role: information, resources and coordination, not enforcement.",0,0,""],
    ["p5d5","تفعيل بروتوكول الإخلاء ضمن الزمن والتحقق من اكتمال التفريغ.","Run the evacuation protocol within target time and verify clearance.",0,0,""],
    ["p5d6","رسائل للجمهور عبر 3 قنوات على الأقل؛ الرسالة الأولى الخاطئة أعلى كلفة من صمت مدروس قصير.","Public messages through at least 3 channels; a wrong first message costs more than a short considered silence.",0,0,"SDF22"]]},
   {ar:"الخروج بعد الفعالية", en:"Egress after the event", items:[
    ["p5e1","خروج مفصول للجماهير المتنافسة بتوقيت أو مسارات مختلفة.","Separate egress for rival fans by timing or route.",0,0,"HY85"],
    ["p5e2","مراقبة المحيط الخارجي ومناطق النقل بالتنسيق مع EOC والمرور.","Monitor the outer perimeter and transport hubs with the EOC and traffic police.",0,0,""],
    ["p5e3","جمع سجل القرارات والبلاغات والرسائل المنشورة للمراجعة.","Collect the decision log, reports and published messages for review.",0,0,""]]}
  ]},
 {id:"p6", ar:"ما بعد الفعالية والتحسين المستمر", en:"Post-event review & improvement", whenAr:"خلال ≤ 10 أيام عمل", whenEn:"Within ≤ 10 working days",
  goalAr:"إغلاق حلقة التعلّم عبر PDCA. الدرس الذي لا يُطبَّق ليس درساً، وما لا يُقاس لا يُحسَّن.", goalEn:"Close the learning loop with PDCA. A lesson not applied is not a lesson; what isn't measured isn't improved.",
  tools:["review"],
  groups:[
   {ar:"مراجعة ما بعد الحدث", en:"Post-event review", items:[
    ["p6a1","جمع البيانات: سجل القرارات، البلاغات، تقارير الجهات، بيانات العد والكثافة، الرسائل المنشورة.","Collect data: decision log, reports, agency reports, count/density data, published messages.",0,0,""],
    ["p6a2","تحليل ما نجح وما أخفق ولماذا، والوصول إلى السبب الجذري لا العَرَض.","Analyse what worked, what failed and why; find root causes, not symptoms.",1,0,""],
    ["p6a3","مراجعة تنسيق مشتركة مع كل الجهات، ومراجعة خاصة بالحماية.","Joint coordination review with all agencies, plus a safeguarding review.",0,0,""],
    ["p6a4","التحقق من الالتزام بـ RACI: هل ظهر صف بلا مالك أو بمالكَين؟","Check RACI compliance: any row with no owner or two owners?",0,0,""]]},
   {ar:"الدروس وخطة التحسين", en:"Lessons & improvement plan", items:[
    ["p6b1","توثيق 5 دروس على الأقل: مكتوبة، تحدد السبب الجذري، قابلة للتطبيق، ومرتبطة بإجراء.","Document at least 5 lessons: written, root-cause based, actionable, linked to an action.",1,0,"H89"],
    ["p6b2","لكل إجراء تحسين: مالك (A)، مؤشر قابل للقياس، ومهلة.","Every improvement action has an owner (A), a measurable KPI and a deadline.",0,0,""],
    ["p6b3","إصدار خطة التحسين خلال 10 أيام عمل أو أقل.","Issue the improvement plan within 10 working days.",1,0,""],
    ["p6b4","متابعة إغلاق كل إجراء، وتحديث الخطة والمخاطر وRACI للفعالية القادمة.","Track every action to closure; update the plan, risks and RACI for the next event.",0,0,""],
    ["p6b5","نظام KPIs بأربعة أبعاد: السلامة، التدفق والسعة، التنسيق، التجربة والشمول؛ لكل مؤشر هدف ومالك.","KPI system across four dimensions: safety, flow & capacity, coordination, experience & inclusion; each with a target and owner.",0,0,""]]}
  ]}
];

const DEFAULT_RISKS = [
 ["سحق وتكدّس عند بوابات الدخول","Crush and crowding at entry gates","op","إصابات واختناق وقد تقع وفيات، تأخير الانطلاق","Injuries, asphyxia, possible deaths, delayed kick-off",5,4],
 ["شغب جماهير ومواجهات بين المشجعين","Fan disorder and clashes","hum","إصابات، تلف، إيقاف المباراة وعقوبات","Injuries, damage, match stoppage and sanctions",3,5],
 ["تعطّل نظام التذاكر أو البوابات الإلكترونية","Ticketing or e-gate failure","op","طوابير طويلة، محاولات دخول غير نظامية، تأخير","Long queues, unauthorised entry attempts, delays",4,3],
 ["حريق أو دخان في أحد المدرجات","Fire or smoke in a stand","str","إخلاء طارئ، حروق واختناق، ذعر وتدافع","Emergency evacuation, burns, panic and surge",2,5],
 ["اقتحام أرض الملعب","Pitch invasion","sec","تهديد اللاعبين والحكام، إيقاف المباراة","Threat to players and officials, match stoppage",3,3],
 ["انقطاع التيار الكهربائي والإضاءة","Power and lighting failure","str","توقف المباراة، تعطل الكاميرات والإذاعة، ارتباك","Match stop, CCTV/PA down, confusion",2,4],
 ["ارتفاع درجات الحرارة","High temperatures","env","إجهاد حراري وإغماء، ضغط على الإسعاف","Heat stress, fainting, pressure on medics",2,2],
 ["تذاكر مزوّرة","Counterfeit tickets","sec","تكدّس عند التفتيش، تجاوز السعة","Crowding at checkpoints, overcapacity",3,4],
 ["تهديد أمني متعمد","Deliberate security threat","sec","إخلاء، إصابات جماعية","Evacuation, mass casualties",1,5],
 ["طفل تائه","Lost child","hum","خطر على الطفل، ضغط على الفرق","Risk to the child, staff pressure",3,3]
];

const DEFAULT_RACI = {
 parties:[["مدير الحشود","Crowd manager"],["الجهة الأمنية","Security"],["السلامة والمنشأة","Safety & venue"],["التشغيل والتذاكر","Operations & ticketing"],["الطوارئ الطبية","Medical"]],
 rows:[
  [["اعتماد السعة الآمنة","Approve safe capacity"],["A","C","R","I","I"]],
  [["إيقاف الدخول عند امتلاء قطاع","Stop entry when a sector is full"],["A","C","C","R","I"]],
  [["إعادة توجيه التدفق","Re-route crowd flow"],["A","C","C","R","I"]],
  [["التعامل مع الشغب","Handle disorder"],["C","A+R","I","I","I"]],
  [["تفعيل الإخلاء الجزئي","Activate partial evacuation"],["A","R","R","I","C"]],
  [["الإسناد الطبي للمصابين","Medical support for casualties"],["C","I","I","I","A+R"]]
 ]};

const DEFAULT_CHAIN = {
 nodes:[
  {id:"n1",ar:"عطل البوابات الإلكترونية (R1)",en:"E-gate failure (R1)",to:["n2"],scope:true},
  {id:"n2",ar:"تباطؤ التدفق وتراكم الجمهور",en:"Flow slows, crowd builds up",to:["n3","n4"],scope:true},
  {id:"n3",ar:"إجهاد حراري وتوتر (R4)",en:"Heat stress & tension (R4)",to:["n5"],scope:false},
  {id:"n4",ar:"انتشار الشائعات (R8)",en:"Rumours spread (R8)",to:["n5"],scope:true},
  {id:"n5",ar:"اندفاع وتدافع الحشد (R2)",en:"Surge and crush (R2)",to:["n6"],scope:false},
  {id:"n6",ar:"اشتباكات وتدخل أمني اضطراري (R3)",en:"Clashes & forced security action (R3)",to:["n7"],scope:false},
  {id:"n7",ar:"ضعف التنسيق وتفاقم الأزمة (R6)",en:"Coordination breaks down, crisis escalates (R6)",to:[],scope:false}],
 loops:[
  {ar:"الضغط الإجرائي والبيئي",en:"Procedural & environmental pressure",ids:["n2","n3","n5"]},
  {ar:"الشائعات والسلوك الجماعي",en:"Rumours & collective behaviour",ids:["n2","n4","n5"]},
  {ar:"الاستجابة الأمنية الحادة",en:"Acute security response",ids:["n5","n6","n7"]}],
 leverage:"", solutions:""
};

const BEHAVIOUR_SIGNS = [
 ["ارتفاع مفاجئ في الكثافة","Sudden density spike"],
 ["تغيّر الصوت من حماس إلى غضب","Tone shifts from excitement to anger"],
 ["حركة معاكسة أو دوامية","Counter-flow or swirling"],
 ["تجمّع متنافسين قرب حدود الفصل","Rivals gathering at segregation line"],
 ["اندفاع مفاجئ باتجاه واحد","Sudden one-way rush"],
 ["قذف أشياء عبر الفاصل","Objects thrown across segregation"],
 ["نزول متكرر إلى الملعب","Repeated pitch incursions"],
 ["تكدّس عند نقطة تفتيش","Crowding at a checkpoint"]
];

const MESSAGES = [
 ["تأخير الدخول","Entry delay","نعتذر عن التأخير عند البوابة {X}. يرجى التوجه إلى البوابة {Y} واتباع إرشادات المنظمين. المباراة لن تبدأ قبل دخول الجماهير.","We apologise for the delay at gate {X}. Please use gate {Y} and follow steward instructions. Kick-off will not start before fans are in."],
 ["إغلاق بوابة","Gate closure","البوابة {X} مغلقة مؤقتاً لسلامتكم. أقرب بوابة مفتوحة: {Y}.","Gate {X} is temporarily closed for your safety. Nearest open gate: {Y}."],
 ["إخلاء جزئي","Partial evacuation","حرصاً على سلامتكم، يرجى من جماهير المدرج {X} التوجه بهدوء إلى المخارج المشار إليها واتباع المنظمين. لا داعي للعجلة.","For your safety, fans in stand {X} please walk calmly to the marked exits and follow stewards. There is no need to rush."],
 ["نفي شائعة","Rumour denial","تنبيه: ما يُتداول عن {X} غير صحيح. المصدر الرسمي الوحيد هو حسابات الفعالية وشاشات الملعب.","Notice: reports about {X} are not true. The only official source is the event accounts and stadium screens."]
];

const GLOSSARY = [
 ["RACI","مصفوفة حوكمة القرار والمسؤوليات: R منفّذ، A مالك القرار (واحد فقط)، C يُستشار قبل القرار، I يُبلَّغ بعده.","Decision & responsibility matrix: R does the work, A owns the decision (only one), C consulted before, I informed after."],
 ["VOC","مركز عمليات الملعب: غرفة تشغيلية دائمة في كل فعالية، داخل الملعب ومحيطه.","Venue Operations Centre: permanent operational room for every event, covering the venue and its surroundings."],
 ["EOC","مركز عمليات الطوارئ: يُفعَّل عند الأزمات فقط، ينسّق موارد المدينة والقرارات السيادية.","Emergency Operations Centre: activated only in crises; coordinates city resources and sovereign decisions."],
 ["ICS","نظام قيادة الحوادث: منهجية وهيكل تنظيمي (ليس مكاناً) يوحّد القيادة الميدانية فور وقوع الحادث.","Incident Command System: a method and structure (not a place) that unifies field command once an incident occurs."],
 ["IC / ICP","قائد الحادث / مركز القيادة الميداني في موقع الحادث.","Incident Commander / Incident Command Post at the scene."],
 ["نقطة الرافعة | Leverage point","النقطة التي إذا تدخلت عندها أوقفت أو قللت الأثر الناتج عن الحادثة.","The point where intervening stops or reduces the impact of the incident."],
 ["Reinforcing loops","حلقات يغذي فيها كل خطر الذي يليه فتتضخم الأزمة.","Loops where each risk feeds the next and the crisis grows."],
 ["OODA","رصد ← توجيه ← قرار ← فعل وتصعيد، خلال ≤ 5 دقائق.","Observe → Orient → Decide → Act & escalate, within ≤ 5 minutes."],
 ["S / P","S إدارة السلامة، P الحالة المادية؛ عاملان بين 0 و1 يخفّضان السعة.","S safety management, P physical condition; factors between 0 and 1 that reduce capacity."],
 ["الدليل الأخضر | Green Guide","المرجع البريطاني لسلامة الملاعب: 660 شخص/بوابة/ساعة حد أعلى، 66/82 شخص/م/د، 4–4.7 شخص/م².","UK Guide to Safety at Sports Grounds: 660 persons/gate/hour ceiling, 66/82 persons/m/min, 4–4.7 persons/m²."],
 ["PDCA","خطّط، نفّذ، راجع، حسّن.","Plan, Do, Check, Act."],
 ["قانون مارتن | Martyn's Law","قانون حماية الأماكن العامة 2025 (بريطانيا): إجراءات وقائية واستجابة منظمة للتهديدات الإرهابية.","UK Terrorism (Protection of Premises) Act 2025: preventive measures and organised response to terrorist threats."],
 ["السعة الآمنة | Safe capacity","العدد الذي يُستوعب ويُخلى بأمان؛ المعتمدة = الأدنى بين القيود.","The number that can be held and evacuated safely; approved = the lowest constraint."]
];

const COMPARE = [
 ["الماهية","Nature","غرفة تشغيلية داخل المنشأة","Operational room inside the venue","منشأة قيادة ودعم استراتيجي","Strategic command & support facility","منهجية وهيكل، ليس مكاناً","Method and structure, not a place"],
 ["التفعيل","Activation","دائم في كل فعالية","Always, every event","عند الأزمات فقط","Only in crises","فوري عند الحادث","Immediately at an incident"],
 ["النطاق","Scope","الملعب ومحيطه المباشر","Venue and immediate surroundings","المدينة والبنية المحيطة","City and wider infrastructure","موقع الحادث عبر ICP","Incident site via the ICP"],
 ["نوع القرار","Decision type","تشغيلي وتكتيكي","Operational & tactical","استراتيجي وسيادي","Strategic & sovereign","تكتيكي ميداني","Tactical, field-level"],
 ["السؤال المحوري","Key question","كيف تسير المباراة؟ هل التدفق طبيعي؟","How is the match going? Is flow normal?","ماذا يحتاج الميدان من موارد ودعم؟","What resources and support does the field need?","كيف ننفذ الإنقاذ أو الإخلاء الآن؟","How do we rescue or evacuate now?"]
];

/* Detailed case studies. Facts verified against the listed sources (Dec 2026). */
const YT=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
const CASES = {
 H89:{
  facts:[["التاريخ","Date","15 أبريل 1989","15 April 1989"],["المكان","Place","ملعب هيلزبره – شيفيلد، إنجلترا","Hillsborough Stadium – Sheffield, England"],
   ["الفعالية","Event","نصف نهائي كأس الاتحاد الإنجليزي: ليفربول × نوتنغهام فورست","FA Cup semi-final: Liverpool v Nottingham Forest"],
   ["الحضور","Attendance","نحو 54 ألف (تقديري)","About 54,000 (estimated)"],["الوفيات","Deaths","97","97"],["الإصابات","Injuries","766","766"],
   ["نوع الحادثة","Type","تكدّس وسحق في الحظائر الوسطى (3 و4)","Crush in the central pens (3 and 4)"]],
  sumAr:"تجمّع آلاف المشجعين أمام بوابات الدخول في طرف ليبينغز لين قبيل البداية، وبدل ضبط التدفق فُتحت بوابة خروج (C) فدخل نحو ألفي مشجع خلال دقائق واتجهوا عبر النفق المركزي إلى حظيرتين ممتلئتين أصلاً، دون أن يُغلق النفق. انتهى ذلك بأسوأ كارثة رياضية في تاريخ بريطانيا، ثم بسنوات من التضليل حتى برّأت التحقيقات الجماهير بالكامل.",
  sumEn:"Thousands of fans built up outside the Leppings Lane turnstiles before kick-off. Instead of controlling the flow, an exit gate (C) was opened; about 2,000 fans entered within minutes and walked down the central tunnel into two pens that were already full, while the tunnel stayed open. It became Britain's deadliest sporting disaster, followed by years of cover-up until later inquiries fully cleared the fans.",
  timeline:[["14:30–14:50","14:30–14:50","تكدّس متزايد أمام البوابات الدوّارة في ليبينغز لين مع اقتراب البداية.","Growing crush at the Leppings Lane turnstiles as kick-off approaches."],
   ["14:52","14:52","قائد العمليات يأمر بفتح بوابة الخروج C لتخفيف الضغط في الخارج.","Match commander orders exit Gate C opened to relieve pressure outside."],
   ["14:52–14:57","14:52–14:57","نحو 2,000 مشجع يدخلون خلال 5 دقائق ويتجهون للنفق المركزي؛ لم يُغلق النفق.","About 2,000 fans enter in 5 minutes and head down the central tunnel; it is not closed."],
   ["15:00–15:06","15:00–15:06","بدء المباراة ثم إيقافها؛ السحق في الحظيرتين 3 و4.","Kick-off, then the match is stopped; crush in pens 3 and 4."],
   ["بعد 15:06","After 15:06","استجابة إسعافية بطيئة؛ لم تُعلن حادثة كبرى في الوقت المناسب.","Slow emergency response; a major incident is not declared in time."],
   ["1989–1990","1989–1990","تقرير تايلور: السبب الرئيسي فشل السيطرة الشرطية؛ توصية بالملاعب ذات المقاعد.","Taylor Report: main cause was failure of police control; recommends all-seater stadia."],
   ["2012","2012","اللجنة المستقلة تكشف تعديل إفادات الشرطة لتحميل الجماهير المسؤولية.","Independent Panel reveals police statements were altered to blame fans."],
   ["2016","2016","هيئة المحلّفين: قتل غير مشروع، وسلوك الجماهير لم يسهم في الكارثة.","Inquest jury: unlawful killing; fan behaviour did not contribute."],
   ["2025","2025","هيئة سلوك الشرطة (IOPC): 12 ضابطاً كانت ستُوجَّه لهم تهم سوء سلوك جسيم لو بقوا في الخدمة.","IOPC: 12 officers would have faced gross-misconduct cases had they still been serving."]],
  causesAr:["لا يوجد مالك واضح ومسؤول لقرار السعة في كل حظيرة؛ الحظائر تُملأ دون عدّ.","فتح بوابة الخروج دون إجراء مرافق (إغلاق النفق وتوجيه التدفق).","عدد البوابات الدوّارة لا يتناسب مع معدّل الوصول، فتراكم المنتظرون.","فشل في إعلان حادثة كبرى وضعف التنسيق بين الشرطة والإسعاف.","ثقافة إلقاء اللوم على الجماهير بدل الاعتراف بالخطأ."],
  causesEn:["No clear owner for the capacity of each pen; pens filled without counting.","Exit gate opened without the companion action (closing the tunnel, directing flow).","Turnstile capacity did not match the arrival rate, so the queue kept growing.","Failure to declare a major incident; weak police–ambulance coordination.","A culture of blaming fans instead of owning the error."],
  courseAr:["السعة الآمنة: معدّل الدخول قيد حاكم؛ إذا كان المنتظرون أكثر مما تعبره البوابات قبل البداية فالقرار تأجيل أو تحويل، لا فتح بوابة.","RACI: قرار «فتح البوابة» و«إغلاق النفق» يجب أن يكون لهما مالك (A) واحد مُسمّى مسبقاً.","نقطة الرافعة: مراقبة امتلاء كل حظيرة لحظياً وربطها بقرار إغلاق المدخل."],
  courseEn:["Safe capacity: the entry rate is a governing constraint; if more people are waiting than the gates can pass before kick-off, the decision is to delay or divert, not to open a gate.","RACI: 'open the gate' and 'close the tunnel' need one named Accountable owner in advance.","Leverage point: real-time fill monitoring of each pen tied to a close-the-access decision."],
  videos:[["وثائقي عن الكارثة","Documentary on the disaster","Hillsborough disaster documentary"],["تقرير اللجنة المستقلة 2012","2012 Independent Panel report","Hillsborough Independent Panel report 2012"],["حكم التحقيقات 2016","2016 inquest verdict","Hillsborough inquests verdict 2016 unlawfully killed"]],
  sources:[["IOPC – From the Hillsborough disaster to the new investigations","https://www.policeconduct.gov.uk/node/10748"],["UK Government – Findings of the Hillsborough inquests (2016)","https://www.gov.uk/government/speeches/determinations-and-findings-of-the-hillsborough-inquests"],["Britannica – Hillsborough disaster","https://www.britannica.com/event/Hillsborough-disaster"],["Wikipedia – Hillsborough disaster","https://en.wikipedia.org/wiki/Hillsborough_disaster"]]},
 HY85:{
  facts:[["التاريخ","Date","29 مايو 1985","29 May 1985"],["المكان","Place","ملعب هيسل – بروكسل، بلجيكا","Heysel Stadium – Brussels, Belgium"],
   ["الفعالية","Event","نهائي كأس أوروبا: ليفربول × يوفنتوس","European Cup final: Liverpool v Juventus"],["الحضور","Attendance","نحو 58 ألف","About 58,000"],
   ["الوفيات","Deaths","39 (أغلبهم مشجعو يوفنتوس)","39 (mostly Juventus fans)"],["الإصابات","Injuries","نحو 600","About 600"],["نوع الحادثة","Type","هجوم جماهيري ثم انهيار جدار احتواء","Fan charge, then a retaining-wall collapse"]],
  sumAr:"قبل النهائي اخترق مشجعو ليفربول سياجاً واهياً يفصلهم عن القسم Z (المخصص نظرياً لجماهير محايدة والممتلئ فعلياً بمشجعي يوفنتوس)، فاندفع هؤلاء هرباً نحو جدار احتواء متهالك انهار تحت الضغط. الملعب كان قديماً ورديء الصيانة وسبق أن أخفق في عمليات تفتيش، ومع ذلك اعتُمد لاستضافة أكبر مباراة أندية في أوروبا.",
  sumEn:"Before the final, Liverpool fans breached a flimsy fence separating them from section Z (meant for neutral fans but largely filled with Juventus supporters), who fled towards a decaying retaining wall that collapsed under the pressure. The stadium was old, poorly maintained and had failed earlier inspections, yet it was approved to host Europe's biggest club match.",
  timeline:[["قبل الفعالية","Before","ملعب من العشرينات بحالة سيئة وسبق أن أخفق في التفتيش. قسم Z المجاور لجماهير ليفربول خُصّصت تذاكره لجماهير بلجيكية محايدة، لكن امتلأ بمشجعين ليوفنتوس، ولا يفصله عن جماهير ليفربول إلا سياج شبكي رقيق.","1920s stadium in poor repair that had failed inspections. Section Z, next to the Liverpool end, was sold to neutral Belgian fans but filled largely with Juventus supporters, separated from Liverpool fans only by a thin wire fence."],
   ["نحو 19:00","About 19:00","قبل ساعة تقريباً من البداية المقررة بدأ تبادل رمي الحجارة والمقذوفات بين القسمين X وZ؛ تآكل المدرجات جعل الحجارة في متناول الجماهير.","About an hour before the scheduled kick-off, stones and missiles start flying between sections X and Z; the crumbling terraces put loose stones within reach."],
   ["نحو 19:45","About 19:45","مجموعة من مشجعي ليفربول تخترق السياج وتندفع نحو القسم Z.","A group of Liverpool fans breaches the wire fence and charges into section Z."],
   ["الدقائق التالية","Minutes later","المتراجعون لا يجدون مخرجاً فيُحشرون على الجدار الجانبي حتى ينهار؛ 39 وفاة ونحو 600 إصابة.","With nowhere to go, those retreating are pressed against the side wall until it collapses; 39 die and about 600 are injured."],
   ["مساء اليوم","Same evening","المباراة تُلعب بعد تأخير لأسباب تتعلق بالنظام العام، ويفوز يوفنتوس 1–0.","The match is played after a delay for public-order reasons; Juventus win 1–0."],
   ["2 يونيو 1985","2 June 1985","يويفا يحظر الأندية الإنجليزية من البطولات الأوروبية 5 سنوات، وليفربول 6.","UEFA bans English clubs from European competition for 5 years, Liverpool for 6."]],
  causesAr:["اعتماد منشأة غير صالحة إنشائياً لحدث عالي المخاطر.","فصل ضعيف بين جماهير متنافسة (سياج شبكي) وقسم مجاور غير مضبوط.","إشارات مبكرة (قذف أشياء) دون تدخل استباقي.","قرارات شرطية سابقة سمحت بدخول جماهير مشاغبة بدل التعامل معها."],
  causesEn:["A structurally unfit venue approved for a high-risk event.","Weak segregation of rival fans (wire fence) and an uncontrolled adjacent section.","Early signals (objects thrown) without proactive intervention.","Earlier police decisions admitted disorderly fans instead of dealing with them."],
  courseAr:["قائمة البنية: لا اعتماد لمنشأة لم تجتز التفتيش؛ الجدران والحواجز جزء من حساب السعة.","الفصل: منطقة عازلة فعلية + بيع تذاكر يمنع اختلاط الجماهير المتنافسة.","مؤشرات السلوك: قذف الأشياء عبر الفصل مؤشر تصعيد يستلزم إجراءً فورياً."],
  courseEn:["Structure checklist: never approve a venue that failed inspection; walls and barriers are part of the capacity calculation.","Segregation: a real buffer zone + ticketing that prevents rival fans mixing.","Behaviour indicators: objects thrown across segregation are an escalation signal requiring immediate action."],
  videos:[["وثائقي عن كارثة هيسل","Heysel disaster documentary","Heysel stadium disaster 1985 documentary"],["أرشيف التغطية الإخبارية","News archive coverage","Heysel 1985 news archive"]],
  sources:[["Euronews – Heysel: a tragedy waiting to happen","https://www.euronews.com/2015/05/28/heysel-a-tragedy-waiting-to-happen"],["Britannica – Heysel Stadium disaster","https://www.britannica.com/event/Heysel-Stadium-Disaster"],["UEFA – Football mourns Heysel victims","https://www.uefa.com/uefachampionsleague/news/0253-0d7b1e29a07a-96de9655acd4-1000--1984-85-football-mourns-heysel-victims/"],["Wikipedia – Heysel Stadium disaster","https://en.wikipedia.org/wiki/Heysel_Stadium_disaster"]]},
 LP10:{
  facts:[["التاريخ","Date","24 يوليو 2010","24 July 2010"],["المكان","Place","دويسبورغ، ألمانيا (ساحة شحن سابقة)","Duisburg, Germany (former freight yard)"],
   ["الفعالية","Event","مهرجان لوف باريد للموسيقى","Love Parade music festival"],["الحضور","Attendance","متنازع عليه: المنظّم أعلن 1.4 مليون والشرطة قدّرت نحو 400 ألف","Disputed: organiser claimed 1.4m, police estimated ~400,000"],
   ["الوفيات","Deaths","21","21"],["الإصابات","Injuries","652 (تختلف الأرقام بين المصادر: 500+)","652 (sources vary: 500+)"],["نوع الحادثة","Type","اضطراب حشد (crowd turbulence) على منحدر الدخول","Crowd turbulence on the access ramp"]],
  sumAr:"كان الوصول إلى ساحة المهرجان عبر أنفاق تنتهي بمنحدر واحد يُستخدم للدخول والخروج معاً. مع تدفق الزوار في الاتجاهين وإيقاف الحركة عند أطراف المنحدر، ارتفعت الكثافة حتى تحوّل الحشد إلى كتلة متموّجة، فتساقط الناس فوق بعضهم. الدراسات العلمية لاحقاً نفت أن السبب «ذعر» وأثبتت أنه فشل منظومي ناتج عن تراكم عوامل.",
  sumEn:"The festival area was reached through tunnels ending in a single ramp used for both entry and exit. With flows in both directions and movement held at the ramp ends, density rose until the crowd became a rippling mass and people fell on each other. Later scientific analysis rejected 'panic' as the cause and showed a systemic failure built from interacting factors.",
  timeline:[["التخطيط","Planning","موقع بمنحدر رئيسي واحد للدخول والخروج عبر أنفاق؛ نسخة 2009 أُلغيت لمخاوف أمنية.","Site with one main ramp for entry and exit via tunnels; the 2009 edition had been cancelled over safety concerns."],
   ["نحو 12:00","About 12:00","فتح الساحة متأخراً عن الموعد المخطط (11:00)؛ الدخول من الشرق والغرب عبر النفق.","Area opens later than planned (11:00); entry from east and west via the tunnel."],
   ["13:00","13:00","خفض التدفق بإغلاق 10 من 16 بوابة تحكم عند مداخل النفق.","Inflow reduced by closing 10 of 16 control gates at the tunnel entrances."],
   ["نحو 14:00","About 14:00","البداية الرسمية للمهرجان، وتزايد التدفق على المنحدر بعدها.","Official start; flow on the ramp increases afterwards."],
   ["نحو 15:00","About 15:00","إغلاق أكبر عدد ممكن من بوابات التحكم لخفض التدفق.","As many control gates as possible are closed to cut the inflow."],
   ["نحو 16:00–16:10","About 16:00–16:10","سلاسل شرطة على المنحدر؛ تكدّس في النفق الغربي ثم عند سلسلة الشرطة مع محاولة الخارجين المرور.","Police cordons on the ramp; jams form in the west tunnel, then at the cordon as people try to leave."],
   ["أواخر العصر","Late afternoon","«زلزال حشد» عند أسفل المنحدر والدرج الضيق؛ 21 وفاة اختناقاً، والحفل مستمر في الساحة.","'Crowd quake' at the foot of the ramp and narrow stairway; 21 die of suffocation while the party continues on site."],
   ["2011","2011","مستشار الشرطة يقرّ بأنه لم يعلم بالازدحام الحرج على المنحدر إلا بعد فوات الأوان.","Police adviser admits he was unaware of critical ramp crowding until too late."],
   ["2017–2020","2017–2020","محاكمة 10 متهمين (6 من البلدية و4 من المنظّمين) انتهت دون إدانة.","Trial of 10 (6 city staff, 4 organisers) ended without convictions."]],
  causesAr:["نقطة فشل مفردة: منفذ واحد للدخول والخروج.","تدفقات متعاكسة دون فصل اتجاهات.","غياب صورة لحظية للكثافة لدى غرفة القيادة.","تدخلات تشغيلية (إيقاف الحركة) رفعت الكثافة بدل خفضها.","أرقام حضور متضخمة تخفي الحجم الحقيقي للمخاطر."],
  causesEn:["Single point of failure: one route for entry and exit.","Opposing flows without directional separation.","No real-time density picture in the control room.","Operational interventions (holding movement) raised density instead of lowering it.","Inflated attendance figures obscuring the real risk."],
  courseAr:["تصميم التدفق: يُزال المنفذ الوحيد في مرحلة التصميم، ولا يُعالج يوم الحدث.","عتبات الإنذار: كثافة/معدّل تدفق محددة مسبقاً تُطلق قرار إغلاق أو تحويل تلقائياً.","حلقات التعزيز: إيقاف الحركة ← كثافة أعلى ← تباطؤ ← إيقاف أكثر؛ الرافعة قبل بدء الحلقة."],
  courseEn:["Flow design: a single access route is removed at design stage, not fixed on the day.","Alert thresholds: preset density/flow values that trigger close or divert decisions automatically.","Reinforcing loops: holding flow → higher density → slower movement → more holding; act on the leverage point before the loop starts."],
  videos:[["تحليل «اضطراب الحشد» – هيلبينغ","'Crowd turbulence' analysis – Helbing","Love Parade Duisburg 2010 crowd turbulence Helbing"],["إعادة بناء الأحداث (توثيق)","Reconstruction / documentation","Loveparade 2010 Dokumentation Rampe"],["ما هو سحق الحشود؟","What is a crowd crush?","crowd crush explained crowd dynamics"]],
  sources:[["Helbing & Mukerji (2012) – Crowd disasters as systemic failures, EPJ Data Science","https://link.springer.com/article/10.1140/epjds7"],["arXiv preprint 1206.5856","https://arxiv.org/abs/1206.5856"],["Helbing & Mukerji – Timeline table","https://epjdatascience.springeropen.com/articles/10.1140/epjds7/tables/2"],["Zhao et al. (2020) – Assessing crowd management strategies for the Love Parade (simulation)","https://par.nsf.gov/servlets/purl/10197972"],["Wikipedia – Love Parade disaster","https://en.wikipedia.org/wiki/Love_Parade_disaster"]]},
 PS12:{
  facts:[["التاريخ","Date","1 فبراير 2012","1 February 2012"],["المكان","Place","استاد بورسعيد، مصر","Port Said Stadium, Egypt"],
   ["الفعالية","Event","الدوري المصري: المصري × الأهلي (3–1)","Egyptian Premier League: Al-Masry v Al-Ahly (3–1)"],["الحضور","Attendance","نحو 13 ألف من جماهير المصري و1,200 من جماهير الأهلي","About 13,000 Al-Masry and 1,200 Al-Ahly fans"],
   ["الوفيات","Deaths","74 (72 من مشجعي الأهلي)","74 (72 Al-Ahly fans)"],["الإصابات","Injuries","500+","500+"],["نوع الحادثة","Type","اقتحام وعنف جماهيري مع انحباس داخل المدرج","Pitch invasion and violence with fans trapped in the stand"]],
  sumAr:"بعد صافرة النهاية اقتحم آلاف من جماهير الفريق المضيف الملعب ومدرج الضيوف، مستخدمين أسلحة بيضاء وحجارة وألعاباً نارية. كانت هناك مؤشرات مسبقة (تهديدات علنية قبل المباراة وقذف ونزول متكرر خلال اللعب)، لكن الخطة لم تُفعَّل، وانحبس كثير من مشجعي الضيوف لأن بوابات المدرج لم تُفتح، فمات بعضهم سحقاً.",
  sumEn:"After the final whistle, thousands of home fans invaded the pitch and the away stand with knives, stones and fireworks. Warning signs existed (public threats before the match, projectiles and repeated incursions during play), but the plan was not activated, and many away fans were trapped because the stand's gates were not opened, so some died in the crush.",
  timeline:[["قبل يومين","2 days before","مجموعة ألتراس محلية تنشر أغنية تهدد جماهير الأهلي.","A local ultras group posts a song threatening Al-Ahly fans."],
   ["أثناء المباراة","During play","قذف ونزول متكرر إلى أرض الملعب، والمباراة تستمر رغم ذلك.","Projectiles and repeated pitch incursions; the match carries on."],
   ["منتصف الشوط الثاني","Mid 2nd half","وفق شهادات جمعتها المبادرة المصرية للحقوق الشخصية: الباب الغربي للملعب يُترك مفتوحاً.","Per witness accounts gathered by EIPR: the stadium's western door is left open."],
   ["صافرة النهاية","Final whistle","الهجوم يبدأ بعد ثوانٍ: اقتحام الملعب ثم مدرج الأهلي.","Attack begins within seconds: pitch invasion, then the Al-Ahly stand."],
   ["الدقائق التالية","Minutes later","إطفاء أنوار الملعب؛ الفارّون إلى ممر الخروج يُسحقون على بوابة مغلقة.","Stadium lights go out; those fleeing into the exit corridor are crushed against a locked gate."],
   ["الحصيلة","Toll","74 وفاة (72 من جماهير الأهلي) وأكثر من 500 إصابة.","74 dead (72 Al-Ahly fans) and 500+ injured."],
   ["لاحقاً","Aftermath","إلغاء الدوري، ومباريات بلا جمهور لسنوات؛ 73 متهماً و47 إدانة.","League cancelled; matches behind closed doors for years; 73 charged, 47 convicted."]],
  causesAr:["مؤشرات خطر معلنة دون تحديث لتقييم المخاطر أو للخطة.","عدم تفعيل الإجراءات عند أول نزول للملعب.","بوابات مغلقة في مدرج الضيوف = مخارج طوارئ غير متاحة.","فجوة تنسيق بين الأمن والنادي والجهات الأخرى؛ لا مالك واضح لقرار التدخل.","فارق عددي كبير بين الجماهير دون فصل فعّال."],
  causesEn:["Public risk indicators without updating the risk assessment or plan.","No activation of measures at the first pitch incursion.","Locked away-stand gates = emergency exits unavailable.","Coordination gap between security, club and other agencies; no clear owner of the intervention decision.","Large numerical imbalance between fan groups without effective segregation."],
  courseAr:["مصفوفة تحديث المخاطر: كل مؤشر جديد (تهديد، قذف) يرفع الاحتمالية فوراً ويغيّر الإجراء.","RACI: قرار «إيقاف المباراة» و«فتح البوابات» له مالك واحد معروف لكل الجهات.","السعة في الطوارئ: المخارج المغلقة تُحسب صفراً؛ حساب الإخلاء بلا مخارج متاحة لا قيمة له."],
  courseEn:["Risk update matrix: every new indicator (threat, projectiles) raises likelihood at once and changes the action.","RACI: 'stop the match' and 'open the gates' have one owner known to all agencies.","Emergency capacity: locked exits count as zero; an evacuation calculation with unavailable exits is meaningless."],
  videos:[["وثائقي عن أحداث استاد بورسعيد","Port Said stadium documentary","مذبحة استاد بورسعيد 2012 وثائقي"],["التغطية الإخبارية","News coverage","Port Said stadium disaster 2012"]],
  sources:[["Al Jazeera – Scores killed in Egypt football violence (2012)","https://www.aljazeera.com/news/2012/2/1/scores-killed-in-egypt-football-violence"],["EIPR – Witness accounts around the Port Said tragedy","https://eipr.org/en/node/2083"],["Al Jazeera – Retrial ordered over Egypt football disaster (2014)","https://www.aljazeera.com/sports/2014/2/6/retrial-ordered-over-egypt-football-disaster"],["Wikipedia – Port Said Stadium riot","https://en.wikipedia.org/wiki/Port_Said_Stadium_riot"]]},
 SDF22:{
  facts:[["التاريخ","Date","28 مايو 2022","28 May 2022"],["المكان","Place","ستاد دو فرانس – سان دوني، باريس","Stade de France – Saint-Denis, Paris"],
   ["الفعالية","Event","نهائي دوري أبطال أوروبا: ليفربول × ريال مدريد","Champions League final: Liverpool v Real Madrid"],["السعة","Capacity","75 ألف","75,000"],
   ["الوفيات","Deaths","لا وفيات («شبه كارثة»)","None ('near miss')"],["التأخير","Delay","نحو 36 دقيقة لبدء المباراة","About 36 minutes to kick-off"],["نوع الحادثة","Type","اختناقات خطرة عند نقاط التفتيش واستخدام الغاز","Dangerous crushes at checkpoints and use of tear gas"]],
  sumAr:"إضراب في أحد خطّي القطار حوّل آلاف المشجعين إلى محطة واحدة، ومنها إلى مسار ضيق ينتهي بنقطة فحص أولي استُخدمت أيضاً لفحص التذاكر فانسدّت. تكوّنت اختناقات خطرة، وأطلقت الشرطة الغاز المسيل للدموع ورذاذ الفلفل على جماهير محشورة، بينما أُعلن في الملعب أن التأخير سببه «تأخر وصول الجماهير». المراجعة المستقلة حمّلت يويفا «المسؤولية الأساسية» وقالت إنه من اللافت أن أحداً لم يمت.",
  sumEn:"A strike on one of two rail lines sent thousands of fans to a single station, then along a narrow route to a pre-screening point that was also used to check tickets and became blocked. Dangerous crushes formed, police used tear gas and pepper spray on packed fans, and the stadium announced the delay was due to 'late arrival of fans'. The independent review found UEFA bore 'primary responsibility' and said it was remarkable no one died.",
  timeline:[["قبل الحدث","Before","لا تقييم مخاطر خاص بالملعب؛ الخطة مبنية على نهائي كأس فرنسا.","No venue-specific risk assessment; plan based on the French Cup final."],
   ["يوم الحدث","Match day","إضراب خط RER B؛ نحو 37 ألف مشجع يستخدمون محطة RER D، ثلاثة أضعاف المعتاد.","RER B strike; about 37,000 fans use the RER D station, three times the usual."],
   ["نحو 18:00","About 18:00","المشكلات ظاهرة قبل البداية بنحو ثلاث ساعات: مسار ضيق ونقطة فحص أولي منسدّة.","Problems visible about three hours before kick-off: narrow route and blocked pre-screening."],
   ["20:46","20:46","إعلان تأجيل البداية 15 دقيقة؛ الشرطة تستخدم الغاز ورذاذ الفلفل قرب البوابات.","15-minute delay announced; police use tear gas and pepper spray near the turnstiles."],
   ["21:00","21:00","الموعد الأصلي: آلاف المقاعد فارغة في جهة ليفربول، والشاشة تلوم «تأخر الجماهير».","Original kick-off: thousands of empty seats in the Liverpool end; the screen blames 'late arrival'."],
   ["21:15 ← 21:37","21:15 → 21:37","تأجيل متتالٍ إلى 21:30 ثم 21:36، والبداية الفعلية 21:37.","Repeated delays to 21:30 then 21:36; actual kick-off 21:37."],
   ["فبراير 2023","Feb 2023","المراجعة المستقلة: يويفا يتحمل المسؤولية الأساسية، والجماهير غير ملومة.","Independent review: UEFA bears primary responsibility; fans not to blame."]],
  causesAr:["لا جهة واحدة تشرف على المسار كاملاً من المحطة إلى المقعد.","غياب تقييم مخاطر خاص بالموقع والحدث.","تغيير مفاجئ في النقل دون إعادة حساب سعة المسار ونقاط التفتيش.","دمج فحص التذاكر مع الفحص الأمني في نقطة ضيقة.","رسالة أولى خاطئة ألقت اللوم على الجماهير، وتطبيق أمني لا يراعي سلامة الحشود."],
  causesEn:["No single body overseeing the whole route from station to seat.","No site- and event-specific risk assessment.","Sudden transport change without recalculating route and checkpoint capacity.","Ticket checks merged with security screening at a narrow point.","A wrong first message blaming fans, and policing that ignored crowd safety."],
  courseAr:["السعة الخارجية: معدّل عبور نقاط التفتيش قيد حاكم مثل البوابات؛ أي تغيير في النقل يعيد الحساب.","خطة الاتصال: رسالة أولى دقيقة ومتفق عليها مسبقاً أفضل من رسالة سريعة خاطئة.","الحوكمة: إشراف موحّد (VOC/EOC) يغطي المحيط الخارجي وليس الملعب فقط."],
  courseEn:["External capacity: checkpoint throughput is a governing constraint like gates; any transport change triggers recalculation.","Communication plan: an accurate, pre-agreed first message beats a fast wrong one.","Governance: unified oversight (VOC/EOC) covering the outer perimeter, not just the stadium."],
  videos:[["شرح نتائج المراجعة المستقلة","Independent review findings explained","UEFA independent review Stade de France 2022 final report"],["ماذا حدث في نهائي باريس","What happened at the Paris final","Champions League final 2022 Stade de France chaos explained"]],
  sources:[["UEFA – Champions League Final 2022: independent review report","https://www.uefa.com/news-media/news/027e-174e2ba0479b-1d2e46569fa4-1000--uefa-champions-league-final-2022-independent-review-report"],["Sénat (France) – Rapport sur les événements du Stade de France","https://www.senat.fr/rap/r21-776/r21-77610.html"],["Sky Sports – Review finds UEFA, French authorities at fault","https://www.skysports.com/football/news/11095/12810141/champions-league-final-liverpool-fans-cleared-as-review-finds-uefa-french-authorities-to-be-at-fault"],["ESPN – UEFA put fans at risk, report finds","https://global.espn.com/football/story/_/id/37636334/uefa-put-liverpool-real-madrid-fans-risk-2022-champions-league-final-report-finds"]]},
 IT22:{
  facts:[["التاريخ","Date","29 أكتوبر 2022","29 October 2022"],["المكان","Place","حي إيتايوون – سيول، كوريا الجنوبية","Itaewon district – Seoul, South Korea"],
   ["الفعالية","Event","احتفالات هالوين في الشوارع بلا منظّم رسمي","Street Halloween celebrations with no official organiser"],["الحضور","Attendance","توقّعت السلطات أكثر من 100 ألف في الحي","Authorities expected over 100,000 in the district"],
   ["الوفيات","Deaths","159","159"],["الإصابات","Injuries","196","196"],["نوع الحادثة","Type","سحق في زقاق ضيق منحدر (نحو 45 م طولاً و3.2 م عرضاً في أضيق نقطة)","Crush in a narrow sloping alley (about 45 m long, 3.2 m at its narrowest)"]],
  sumAr:"تجمّع عشرات الآلاف في شوارع إيتايوون للاحتفال بالهالوين دون جهة منظِّمة، فلم تُعدّ خطة لإدارة الحشود. امتلأ زقاق ضيق منحدر بجوار فندق هاملتون بتدفقات من أكثر من اتجاه، ووصلت بلاغات عن خطورة الازدحام منذ ساعات المساء الأولى دون إجراءات فعالة. نحو الساعة 22:15 سقط أشخاص على المنحدر فتتابع السقوط وانحشر المئات، ومات أغلب الضحايا اختناقاً بالانضغاط. صعّب ضيق الزقاق والزحام وصول فرق الإنقاذ.",
  sumEn:"Tens of thousands gathered in Itaewon's streets for Halloween with no organising body, so no crowd plan was prepared. A narrow sloping alley next to the Hamilton Hotel filled with flows from more than one direction, and calls warning of dangerous crowding came in from early evening without effective action. Around 22:15 people fell on the slope, others fell on top of them and hundreds were trapped; most victims died of compressive asphyxia. The narrow alley and the crowds made it hard for rescuers to reach them.",
  timeline:[["قبل الفعالية","Before","توقّع أكثر من 100 ألف زائر، دون منظّم ولا خطة مشتركة لإدارة الحشود بين الشرطة والبلدية.","Over 100,000 visitors expected, with no organiser and no joint crowd plan between police and the district office."],
   ["18:34","18:34","أول بلاغ للطوارئ (112): الزقاق بجوار فندق هاملتون مزدحم بشكل خطير.","First emergency call (112): the alley next to the Hamilton Hotel is dangerously crowded."],
   ["18:34–22:00","18:34–22:00","تتوالى البلاغات (11 بلاغاً للشرطة قبل الكارثة)، والاستجابة محدودة ولا يُضبط التدفق.","More calls follow (11 to police before the disaster); the response is limited and flow is not controlled."],
   ["نحو 22:15","About 22:15","سقوط على المنحدر وتتابع السقوط؛ مئات محشورون في الزقاق.","People fall on the slope and others pile on; hundreds are trapped in the alley."],
   ["بعد 22:24","After 22:24","أول بلاغ للإطفاء؛ الإسعاف يصل بصعوبة بسبب الزحام، والإخراج يستمر لما بعد منتصف الليل.","First call to the fire service; ambulances struggle through the crowds and extraction lasts past midnight."],
   ["يناير 2023","January 2023","التحقيق الخاص للشرطة: الشرطة والسلطات المحلية لم تضع إجراءات فعالة رغم توقّع الحشود.","Police special investigation: police and local officials failed to plan effective measures despite expecting the crowds."],
   ["سبتمبر 2024","September 2024","سجن رئيس شرطة يونغسان 3 سنوات بتهمة الإهمال المهني المفضي للوفاة؛ المحكمة تصفها بكارثة من صنع الإنسان.","Yongsan police chief jailed for 3 years for professional negligence causing death; the court calls it a man-made disaster."],
   ["أكتوبر 2024","October 2024","تبرئة رئيس شرطة سيول السابق، ما أثار غضب ذوي الضحايا.","Former Seoul police chief acquitted, angering victims' families."]],
  causesAr:["لا منظِّم ولا مالك لخطة الحشود: افتراض أن التجمع العفوي لا يحتاج تخطيطاً.","تجاهل الإشارات المبكرة: بلاغات متكررة لساعات دون تدخل.","تصميم خطِر: زقاق ضيق منحدر بلا مخارج جانبية، وتدفقات متعاكسة.","عدد غير كافٍ من الأفراد على الأرض، وغياب ضبط الاتجاه الواحد أو إغلاق المداخل.","صعوبة وصول الإسعاف لعدم تجهيز مسارات طوارئ."],
  causesEn:["No organiser and no owner for a crowd plan: assuming a spontaneous gathering needs no planning.","Early signals ignored: repeated calls for hours with no intervention.","Dangerous design: a narrow sloping alley with no side exits and opposing flows.","Too few personnel on the ground; no one-way system or closure of entries.","Ambulances could not get through because no emergency routes were prepared."],
  courseAr:["الحوكمة: كل تجمع كبير متوقع يحتاج مالكاً للقرار وخطة، حتى بلا منظّم.","نقطة الرافعة: ضبط التدفق عند مداخل الزقاق مبكراً (اتجاه واحد، إغلاق مؤقت) قبل بلوغ الكثافة الحرجة.","المراقبة: البلاغات وبيانات الكثافة إشارات تستوجب التصعيد فوراً.","التصميم: المنحدرات والممرات الضيقة نقاط خطر تُعامل كقيد حاكم على السعة.","الطوارئ: مسارات وصول للإسعاف محمية ومخطط لها مسبقاً."],
  courseEn:["Governance: every large expected gathering needs a decision owner and a plan, even without an organiser.","Leverage point: control flow at the alley entrances early (one-way, temporary closure) before critical density.","Monitoring: calls and density data are signals requiring immediate escalation.","Design: slopes and narrow passages are risk points that act as a governing constraint on capacity.","Emergency: protected emergency access routes planned in advance."],
  videos:[["تحليل ما حدث في إيتايوون","Analysis of what happened in Itaewon","Itaewon crowd crush analysis what went wrong"],["خبير سلامة الحشود يشرح","A crowd-safety expert explains","Itaewon crowd crush expert explains density"]],
  sources:[["Wikipedia – Seoul Halloween crowd crush","https://en.wikipedia.org/wiki/Seoul_Halloween_crowd_crush"],["BBC via RNZ – First emergency call came hours before crush","https://www.rnz.co.nz/news/world/477889/itaewon-crush-first-emergency-call-came-hours-before-crush"],["AP via ABC News – Court gives prison sentences to 3 police officers (2024)","https://abcnews.go.com/Lifestyle/wireStory/south-korean-court-prison-sentences-3-police-officers-114345293"],["AP via ABC News – Court acquits former police chief (2024)","https://abcnews.go.com/International/wireStory/south-korean-court-acquits-former-police-chief-deadly-114882840"],["Korea Times – What went wrong in Itaewon","https://www.koreatimes.co.kr/southkorea/society/20221101/what-went-wrong-in-itaewon-on-halloween-weekend"]]},
};

/* Explanations for every checklist topic, keyed by "<phaseId>-<groupIndex>". */
const GUIDE_INTRO = {
 ar:["القائمة مقسّمة إلى ست مراحل تتبع دورة حياة الفعالية: من الحوكمة قبل الحدث بأسابيع، إلى المراجعة بعده. كل مرحلة فيها مجموعات بنود، ولكل مجموعة شرح هنا: ما هي، ولماذا تهم، وكيف تنفّذها، وما الأخطاء الشائعة.",
     "القاعدة الذهبية في كل المراحل: البند لا يُعد منجزاً إلا إذا كان له مالك واضح. البنود الحرجة (الحمراء) هي التي تمنع الجاهزية إذا بقيت مفتوحة."],
 en:["The checklist has six phases that follow the event life cycle: from governance weeks before the event to the review after it. Each phase holds groups of items, and each group is explained here: what it is, why it matters, how to do it, and common mistakes.",
     "The golden rule across all phases: an item is not done unless it has a clear owner. Critical (red) items block readiness while they stay open."]
};
const GUIDE = {
 "p1-0":{ar:{what:"تحديد ما يملكه مدير الحشود من قرارات ومسؤوليات، وما لا يملكه، ومن الجهة التي تعتمد القرارات السيادية. يقرأ المدير الواقع عبر ثلاثة مستويات حوكمة: الاستراتيجية (السياسات، اعتماد الطاقة الاستيعابية، القرارات السيادية: إلغاء، تأجيل، إخلاء شامل)، والتشغيلية (الخطط وSOPs وقواعد التصعيد، ومكانها VOC)، وأثناء الحدث (القرار اللحظي ونقطة الانتقال إلى ICS). ويقابلها في القيادة: استراتيجية، تشغيلية، وميدانية تنفّذ على الأرض. الهدف المشترك بين كل المستويات: سلامة الجماهير وكل الحضور.",
   why:"معظم الكوارث الكبرى بدأت بفراغ في ملكية القرار أو بتداخل صلاحيات. عندما لا يعرف أحد من يقرر، يتأخر القرار في اللحظة الحرجة.",
   how:["اكتب قائمة بما يملكه المدير: خطة إدارة الحشود، المخاطر، السعة الآمنة، حوكمة الأدوار، التنسيق في مركز العمليات، والمراجعة.","اكتب قائمة مقابلة بما لا يملكه: الإنفاذ الأمني، قيادة الاستجابة بدل ICS، تشغيل الأنظمة فنياً، واعتماد الاشتراطات الهندسية.","سمِّ جهة الحوكمة الاستراتيجية التي تقرر الإلغاء أو التأجيل أو تعديل السعة الكلية، واجعل الوثيقة معتمدة وموقعة."],
   mistakes:["افتراض أن مدير الحشود يقود الأمن أو يتدخل في الإنفاذ.","ترك القرارات السيادية بلا جهة مسماة، فتتأخر عند الأزمة."]},
  en:{what:"Defining which decisions and duties the crowd manager owns, which they do not, and which body approves sovereign decisions. The manager reads reality through three governance levels: strategic (policies, approving capacity, sovereign decisions: cancel, postpone, full evacuation), operational (plans, SOPs, escalation rules, run from the VOC), and during the event (real-time decisions and the hand-over to ICS). Command mirrors this: strategic, operational, and field teams executing on the ground. The goal shared by every level: the safety of fans and all attendees.",
   why:"Most major disasters started with a gap in decision ownership or overlapping authority. When nobody knows who decides, the decision is late at the critical moment.",
   how:["List what the manager owns: crowd management plan, risks, safe capacity, role governance, operations-centre coordination, and review.","List what they do not own: security enforcement, leading the response instead of ICS, operating systems technically, approving engineering requirements.","Name the strategic governance body that decides cancellation, postponement or total capacity changes, and get the document signed off."],
   mistakes:["Assuming the crowd manager leads security or takes part in enforcement.","Leaving sovereign decisions with no named body, so they stall in a crisis."]}},
 "p1-1":{ar:{what:"تجهيز مركز عمليات الفعالية (VOC) ومركز عمليات الطوارئ (EOC)، وتحديد اللحظة التي تنتقل فيها القيادة إلى نظام قيادة الحوادث (ICS).",
   why:"الـVOC يدير الفعالية في الوضع الطبيعي، والـEOC يدعم بالموارد عندما تتجاوز الأزمة قدرات المنشأة، والـICS يقود الحادث ميدانياً. الخلط بينها يسبب ازدواجية في السلطة.",
   how:["حدّد ممثلي الجهات في VOC وأدوارهم ومقاعدهم.","حدّد جهات EOC وشروط تفعيله بوضوح.","اكتب نقطة الانتقال إلى ICS: من يعلن الحادث، ومن قائد الحادث (IC)، وأين مركز القيادة الميداني (ICP).","وثّق قنوات التصعيد لكل مستوى مع زمن استجابة مستهدف."],
   mistakes:["عدم تعريف من يعلن الحادث، فيبقى الجميع ينتظر.","استمرار مدير الحشود في إصدار أوامر ميدانية بعد إعلان الحادث."]},
  en:{what:"Setting up the Venue Operations Centre (VOC) and the Emergency Operations Centre (EOC), and defining when command passes to the Incident Command System (ICS).",
   why:"The VOC runs the event in normal conditions, the EOC supports with resources when a crisis exceeds venue capability, and ICS leads the incident on the ground. Mixing them creates dual authority.",
   how:["Define VOC agency representatives, roles and seats.","Define EOC agencies and clear activation criteria.","Write the ICS transition point: who declares the incident, who the Incident Commander (IC) is, and where the Incident Command Post (ICP) is.","Document escalation channels per level with a target response time."],
   mistakes:["Not defining who declares the incident, so everyone waits.","The crowd manager keeps issuing field orders after the incident is declared."]}},
 "p1-2":{ar:{what:"مصفوفة توزّع كل قرار حرج على الجهات: R المنفّذ، A مالك القرار، C يُستشار، I يُبلَّغ.",
   why:"تحوّل الأدوار من افتراضات إلى اتفاق مكتوب. القاعدة الأهم: مالك واحد (A) لكل قرار، لأن قراراً بمالكين يعني قراراً بلا مالك.",
   how:["احصر 8 قرارات حرجة على الأقل: السعة، إيقاف الدخول، إعادة التوجيه، فتح وإغلاق البوابات، الشغب، الإخلاء الجزئي، الإخلاء الشامل، الإعلان للجمهور.","وزّعها على 5 جهات على الأقل.","تحقّق: A واحد في كل صف، وR واحد على الأقل، وعدد قليل من C.","عالج الفجوات، ثم اعتمد المصفوفة وعمّمها."],
   mistakes:["وضع A لجهتين «احتياطاً».","كثرة C حتى يصبح القرار اجتماعاً.","مصفوفة لا يعرفها من سيستخدمها يوم الحدث."]},
  en:{what:"A matrix assigning each critical decision across agencies: R Responsible, A Accountable, C Consulted, I Informed.",
   why:"It turns roles from assumptions into a written agreement. The key rule: one A per decision, because a decision with two owners has no owner.",
   how:["List at least 8 critical decisions: capacity, stopping entry, rerouting, opening/closing gates, disorder, partial evacuation, full evacuation, public announcements.","Spread them across at least 5 agencies.","Check: one A per row, at least one R, few Cs.","Fix the gaps, then approve and circulate the matrix."],
   mistakes:["Giving A to two agencies 'just in case'.","So many Cs that the decision becomes a meeting.","A matrix the day-of team has never seen."]}},
 "p1-3":{ar:{what:"ثمانية معايير تقيس هل النموذج الإشرافي جاهز فعلاً.",
   why:"تعمل كفحص نهائي للحوكمة قبل الانتقال للتخطيط التشغيلي: إذا سقط معيار واحد فهناك فجوة قد تظهر يوم الحدث.",
   how:["راجع كل معيار مقابل وثيقة فعلية (مصفوفة، محضر، خطة)، لا مقابل الانطباع.","أي معيار غير متحقق يُحوَّل إلى إجراء بمالك ومهلة."],
   mistakes:["تأشير المعايير بناءً على النية لا الدليل."]},
  en:{what:"Eight criteria that test whether the oversight model is really ready.",
   why:"They are a final governance check before operational planning: if one fails, there is a gap that may surface on the day.",
   how:["Check each criterion against a real document (matrix, minutes, plan), not an impression.","Turn any unmet criterion into an action with an owner and a deadline."],
   mistakes:["Ticking criteria based on intent rather than evidence."]}},
 "p2-0":{ar:{what:"جمع الأرقام التي تُبنى عليها حسابات السعة: المقاعد، العوامل، البوابات، المخارج، وزمن الإخلاء.",
   why:"أي حساب سعة صحيح بقدر صحة مدخلاته. رقم بوابة مبالغ فيه أو مخرج مغلق محسوب يعطي سعة وهمية.",
   how:["خذ المقاعد الإنشائية واطرح الخارجة عن الخدمة.","قيّم عامل P (الحالة المادية) وعامل S (إدارة السلامة) بين 0 و1.","تحقّق من شهادة سلامة المنشأة وصلاحيتها.","سجّل البوابات ومعدلها الفعلي، والمخارج بعرضها ونوعها (درج/منحدر أو مستوٍ).","حدّد زمن الإخلاء: عادي ≤ 8 دقائق، طارئ 2.5–8 دقائق، والمناطق عالية الخطورة 2.5 دقيقة."],
   mistakes:["استخدام 660 للبوابة دون التحقق من المعدل الفعلي.","احتساب مخارج مغلقة أو مقفلة."]},
  en:{what:"Collecting the numbers capacity is built on: seats, factors, gates, exits and evacuation time.",
   why:"A capacity calculation is only as good as its inputs. An inflated gate rate or a locked exit counted gives a false capacity.",
   how:["Take built seats and subtract those out of service.","Rate factor P (physical condition) and factor S (safety management) between 0 and 1.","Verify the venue safety certificate and its validity.","Record gates and their actual rate, and exits with width and type (stairs/ramp or level).","Set evacuation time: normal ≤ 8 min, emergency 2.5–8 min, high-risk zones 2.5 min."],
   mistakes:["Using 660 per gate without checking the actual rate.","Counting closed or locked exits."]}},
 "p2-1":{ar:{what:"حساب أربعة قيود للسعة بمعادلات الدليل الأخضر، ثم اعتماد الأدنى بينها.",
   why:"السعة الآمنة ليست عدد المقاعد. الملعب قد يتسع لـ60 ألفاً لكن بواباته لا تُدخل إلا أقل من ذلك قبل البداية؛ القيد الأضعف هو الحاكم.",
   how:["الاستيعاب = المقاعد الصالحة × S × P.","الدخول = عدد البوابات × 660 شخص/ساعة (أو المعدل الفعلي إن كان أقل).","الخروج = العرض × عدد المخارج × 66 للدرج أو 82 للمستوي × 8 دقائق.","الإخلاء الطارئ = نفس الصيغة × زمن الإخلاء المستهدف.","السعة المعتمدة = الأدنى بين القيود، مع توثيق القيد الحاكم، ثم اعتمادها من مالك القرار (A)."],
   mistakes:["أخذ المتوسط أو السعة الإنشائية بدل الأدنى.","حساب الملعب ككل دون كل مدرج على حدة.","تجاوز كثافة 4–4.7 شخص/م² في مناطق الوقوف."]},
  en:{what:"Calculating four capacity constraints with the Green Guide formulas, then approving the lowest.",
   why:"Safe capacity is not seat count. A stadium may hold 60,000 but its gates may admit fewer before kick-off; the weakest constraint governs.",
   how:["Holding = valid seats × S × P.","Entry = gates × 660 people/hour (or the actual rate if lower).","Exit = width × number of exits × 66 for stairs or 82 for level × 8 minutes.","Emergency = same formula × target evacuation time.","Approved capacity = the lowest constraint, with the governing one documented, then approved by the Accountable owner (A)."],
   mistakes:["Taking the average or the built capacity instead of the minimum.","Calculating the whole venue without each stand separately.","Exceeding 4–4.7 people/m² in standing areas."]}},
 "p2-2":{ar:{what:"تصميم المسارات والبوابات والفصل بحيث لا يتكوّن اختناق أصلاً.",
   why:"الاختناق يُمنع في التصميم ولا يُعالج يوم الحدث. المنفذ الوحيد والتدفقات المتعاكسة كانت جذر كوارث مثل لوف باريد.",
   how:["ارسم خريطة كاملة لنقاط الاختناق: منفذ وحيد، تضييق مفاجئ، تقاطع مسارين، درج أو منعطف حاد، بوابة أقل من التدفق الوارد.","اضمن أكثر من منفذ لكل منطقة، وافصل الدخول عن الخروج.","ضع نقاط التفتيش في مساحات مفتوحة لا على منحدر أو في ممر ضيق.","افصل الجماهير المتنافسة ببوابات ومسارات ومدرجات ومنطقة عازلة.","اختبر سيناريو إخلاء ضمن الزمن المستهدف واقترح تعديلين لتقليله."],
   mistakes:["وضع التفتيش الأمني عند عنق زجاجة.","ترك المقاعد الخارجة عن الخدمة بلا عزل أو مع بيع تذاكرها."]},
  en:{what:"Designing routes, gates and segregation so that bottlenecks never form.",
   why:"Bottlenecks are prevented in design, not fixed on the day. A single access route and opposing flows were the root of disasters like the Love Parade.",
   how:["Map every bottleneck: single access, sudden narrowing, crossing routes, stairs or sharp turns, a gate smaller than the inflow.","Ensure more than one route per zone, and separate entry from exit.","Place checkpoints in open space, not on a ramp or in a narrow passage.","Segregate rival fans with gates, routes, stands and a buffer zone.","Test an evacuation scenario within the target time and propose two changes to shorten it."],
   mistakes:["Placing security screening at a pinch point.","Leaving out-of-service seats unisolated or still on sale."]}},
 "p3-0":{ar:{what:"تقييم منهجي بخمس خطوات: السياق، الحصر، الدرجة، الأولوية، والضوابط.",
   why:"يحدد أين تذهب الموارد والانتباه. بدون درجة وأولوية، تُعامل كل المخاطر بالتساوي فيضيع الأهم.",
   how:["حدّد السياق: المنشأة، النوع، فئات الجمهور، القيود.","احصر 10 مخاطر على الأقل عبر الفئات الخمس: تشغيلية، بشرية، بنيوية، أمنية، بيئية.","الدرجة = الاحتمالية × الأثر (1–5 لكل منهما).","الأولوية: أحمر 15–25، برتقالي 10–14، أصفر 5–9، أخضر 1–4.","لكل خطر أحمر أو برتقالي: ضابط وقائي، ضابط تصحيحي، ومالك (A) مربوط بـRACI."],
   mistakes:["مخاطر بلا مالك.","ضوابط عامة مثل «زيادة الأمن» دون إجراء محدد."]},
  en:{what:"A systematic five-step assessment: context, identification, score, priority and controls.",
   why:"It decides where resources and attention go. Without scores and priorities, all risks are treated equally and the most important gets lost.",
   how:["Set the context: venue, type, audience groups, constraints.","Identify at least 10 risks across five categories: operational, human, structural, security, environmental.","Score = likelihood × impact (1–5 each).","Priority: red 15–25, orange 10–14, yellow 5–9, green 1–4.","For each red or orange risk: a preventive control, a corrective control, and an owner (A) linked to RACI."],
   mistakes:["Risks without owners.","Generic controls like 'more security' with no specific action."]}},
 "p3-1":{ar:{what:"رسم كيف يقود خطر إلى آخر، وكشف الحلقات التي تغذي نفسها، واختيار نقطة الرافعة.",
   why:"المخاطر لا تحدث منفردة. التدخل في نقطة الرافعة (العقدة التي تتفرع منها أكثر الحلقات، مبكراً وضمن صلاحيتك) يكسر عدة سلاسل بإجراء واحد.",
   how:["اجعل كل خطر أحمر عقدة، وارسم سهماً من المؤثِّر إلى المتأثِّر.","حدّد 3 حلقات على الأقل: الضغط الإجرائي والبيئي، الشائعات والسلوك الجماعي، والاستجابة الأمنية الحادة.","اسأل عند كل عقدة: هل أستطيع التدخل هنا؟ واختر العقدة الأبكر والأكثر تأثيراً.","ابنِ حلّين على الأقل عند نقطة الرافعة."],
   mistakes:["اختيار عقدة متأخرة في السلسلة (مثل الإخلاء) بدل جذرها.","اختيار نقطة خارج صلاحية مدير الحشود."]},
  en:{what:"Mapping how one risk leads to another, revealing self-reinforcing loops, and choosing the leverage point.",
   why:"Risks do not happen alone. Acting at the leverage point (the node most loops branch from, early and within your authority) breaks several chains with one action.",
   how:["Make every red risk a node and draw an arrow from cause to effect.","Identify at least 3 loops: procedural/environmental pressure, rumours and collective behaviour, and harsh security response.","At each node ask: can I intervene here? Choose the earliest, highest-impact node.","Build at least two solutions at the leverage point."],
   mistakes:["Choosing a late node (like evacuation) instead of the root.","Choosing a point outside the crowd manager's authority."]}},
 "p3-2":{ar:{what:"خطة طوارئ تتغير مع المؤشرات بدل أن تكون وثيقة ثابتة.",
   why:"الأزمات لا تتبع السيناريو المكتوب. المسارات المسبقة («إذا حدث كذا نفعل كذا») تختصر زمن القرار تحت الضغط.",
   how:["اكتب مسارات قرار مسبقة مع بدائل، ومؤشر تفعيل لكل مسار.","استخدم مصفوفة التحديث: طفيف = مراقبة معززة، متوسط = تعديل ضمن الخطة، كبير = تفعيل البديل، سريع وحاد = تصعيد وإخلاء.","بروتوكول إخلاء بأربع مراحل: الكشف والتقدير، القرار والتصعيد، التفعيل والتوجيه، التفريغ والتحقق.","حدّد صاحب القرار: الإخلاء الجزئي لمدير الحشود، والشامل للقيادة الاستراتيجية أو ICS.","درّب الفرق ونفّذ محاكاة واحدة على الأقل."],
   mistakes:["خطة بلا مؤشرات تفعيل، فلا يُعرف متى تبدأ.","عدم تدريب الفرق على البدائل."]},
  en:{what:"An emergency plan that adapts to indicators rather than a static document.",
   why:"Crises do not follow the written scenario. Pre-set paths ('if X, we do Y') shorten decision time under pressure.",
   how:["Write pre-set decision paths with alternatives and a trigger for each.","Use the update matrix: minor = enhanced monitoring, moderate = adjust within plan, major = activate alternative, fast and severe = escalate and evacuate.","A four-stage evacuation protocol: detect and assess, decide and escalate, activate and direct, clear and verify.","Set the decision owner: partial evacuation by the crowd manager, full by strategic command or ICS.","Train teams and run at least one simulation."],
   mistakes:["A plan without triggers, so nobody knows when it starts.","Teams never trained on the alternatives."]}},
 "p3-3":{ar:{what:"خمسة معايير تؤكد أن خطة الطوارئ قابلة للتنفيذ.",
   why:"تفرّق بين خطة مكتوبة وخطة جاهزة: لكل سيناريو ضوابط، وزمن قابل للقياس، ومالك، وقابلية تحديث مجرّبة.",
   how:["طابق كل سيناريو مع ضابطيه ومالكه في RACI.","تأكد أن زمن الإخلاء وحدود التصعيد مكتوبة كأرقام."],
   mistakes:["قبول «سنتعامل معه» كإجراء."]},
  en:{what:"Five criteria confirming the emergency plan can be executed.",
   why:"They separate a written plan from a ready one: each scenario has controls, a measurable time, an owner, and tested updatability.",
   how:["Match each scenario to its two controls and its RACI owner.","Make sure evacuation time and escalation limits are written as numbers."],
   mistakes:["Accepting 'we will handle it' as an action."]}},
 "p4-0":{ar:{what:"حماية الأطفال وكبار السن والفئات الهشة، والاستعداد للتهديدات في الأماكن العامة.",
   why:"السلامة ليست للحشد ككل فقط؛ بعض الفئات أكثر عرضة للأذى وتحتاج إجراءات خاصة ومسؤولاً معروفاً.",
   how:["عيّن مسؤول حماية (A) يعرفه الجميع.","اكتب سياسة حماية بعناصرها: الالتزام، معيار قابل للقياس (مثل الاستجابة للبلاغ ≤ 5 دقائق)، المالك، والمراجعة.","أعلن بروتوكول البلاغات: الاستقبال، التقدير، الاستجابة، التصعيد والتوثيق السري.","جهّز للأطفال نقاط تجمّع وأساور تعريف وإجراء الطفل التائه، ولكبار السن مقاعد ووصولاً ميسّراً.","طبّق إجراءات وقائية للتهديدات على نمط قانون مارتن."],
   mistakes:["سياسة بلا معيار زمني قابل للقياس.","عدم معرفة الفرق الميدانية بمسؤول الحماية."]},
  en:{what:"Protecting children, older people and vulnerable groups, and preparing for threats in public places.",
   why:"Safety is not only for the crowd as a whole; some groups are more exposed to harm and need specific measures and a known lead.",
   how:["Appoint a safeguarding lead (A) known to all teams.","Write a policy with its elements: commitment, a measurable standard (e.g. response to a report ≤ 5 min), owner, and review.","Publish a reporting protocol: receive, assess, respond, escalate and record confidentially.","Prepare meeting points, ID wristbands and a lost-child procedure for children, and seating and step-free access for older people.","Apply preventive measures for threats in line with Martyn's Law."],
   mistakes:["A policy with no measurable time standard.","Field teams not knowing who the safeguarding lead is."]}},
 "p4-1":{ar:{what:"ضمان أن يصل الجميع ويفهموا ويُخدموا، وأن يُتعامل مع اختلاف الجماهير بعدل واحترام.",
   why:"الوصول يشمل أربعة أبعاد: مادي، حسي، معلوماتي، وخدمي. والشعور بالظلم أو سوء الفهم الثقافي مصدر توتر يتحول إلى خطر.",
   how:["وفّر منحدرات ومصاعد ومسارات، وإشارات بصرية وسمعية، ومعلومات بلغات الجمهور ومنها لغة الضيوف.","اجعل لكل متطلب وصول مالكاً ومعيار تحقق قبل الحدث.","حلّل تركيبة الجمهور وكيّف التفتيش والتعامل.","طابق كل مصدر توتر بتدخله: تنافس = فصل، ازدحام = إدارة انتظار وتواصل، سوء فهم = توضيح، شعور بالظلم = إجراء عادل ومتسق."],
   mistakes:["معاملة الوصول كبند هندسي فقط.","إهمال لغة جماهير الفريق الضيف."]},
  en:{what:"Making sure everyone can get in, understand and be served, and that different crowds are treated fairly and respectfully.",
   why:"Access has four dimensions: physical, sensory, informational and service. A sense of unfairness or cultural misunderstanding is a source of tension that becomes a risk.",
   how:["Provide ramps, lifts and routes, visual and audio cues, and information in the audience's languages, including the away fans'.","Give each access requirement an owner and a pre-event check.","Analyse audience make-up and adapt screening and handling.","Match each tension source to its intervention: rivalry = segregation, crowding = queue management and communication, misunderstanding = clarification, perceived unfairness = fair, consistent procedure."],
   mistakes:["Treating access as an engineering item only.","Ignoring the away fans' language."]}},
 "p4-2":{ar:{what:"إدارة المعلومة للجمهور والفرق، في الوضع الطبيعي وفي الأزمة.",
   why:"الفراغ المعلوماتي تملؤه الشائعات، والرسالة الأولى الخاطئة أعلى كلفة من صمت مدروس قصير (كما في ستاد دو فرانس 2022).",
   how:["حدّد مصدراً واحداً موثوقاً ومالكاً للرسالة الموحدة.","استخدم 3 قنوات على الأقل بالتوازي: إذاعة داخلية، شاشات، تطبيق أو رسائل، منصات رسمية.","جهّز رسائل مسبقة لكل سيناريو وبكل اللغات.","رسالة جيدة: صادقة، سريعة، متسقة، وفيها تعليمات قابلة للتنفيذ.","رصد الشائعات وتفنيدها، وقناة اتصال احتياطية للفرق."],
   mistakes:["لوم الجمهور في الرسالة الأولى قبل معرفة السبب.","قناة واحدة فقط تتعطل وقت الأزمة."]},
  en:{what:"Managing information for the public and teams, in normal operation and in a crisis.",
   why:"An information vacuum fills with rumours, and a wrong first message costs more than a short considered silence (as at the Stade de France in 2022).",
   how:["Set one trusted source and one owner of the unified message.","Use at least 3 channels in parallel: PA, screens, app or SMS, official platforms.","Prepare pre-written messages for each scenario in every language needed.","A good message is honest, fast, consistent, and gives actionable instructions.","Monitor and rebut rumours, and keep a back-up channel for teams."],
   mistakes:["Blaming the public in the first message before knowing the cause.","A single channel that fails in the crisis."]}},
 "p4-3":{ar:{what:"ربط كل الجهات بخريطة واضحة لنطاق قرار كل منها، وآلية لحل التعارض.",
   why:"الفجوة بين الجهات أخطر من ضعف جهة واحدة؛ الحوادث تقع غالباً في المساحة التي يظن كلٌّ أنها مسؤولية غيره.",
   how:["ارسم خريطة 5 جهات على الأقل مع نطاق قرار كل جهة.","اعقد اجتماعات تخطيط مشتركة يُعتمد فيها RACI وتُوحَّد القنوات.","بروتوكول التعارض: الرجوع إلى RACI، ثم التصعيد إلى المالك (A)، ثم توحيد المعلومة عبر مركز العمليات.","وثّق محضر قرار لكل اجتماع."],
   mistakes:["اجتماعات بلا محاضر، فتختفي القرارات.","افتراض أن الجهات تعرف أدوار بعضها."]},
  en:{what:"Linking all agencies through a clear map of each one's decision scope, and a way to resolve conflicts.",
   why:"The gap between agencies is more dangerous than one weak agency; incidents often happen in the space each thinks belongs to someone else.",
   how:["Map at least 5 agencies with each one's decision scope.","Hold joint planning meetings where RACI is approved and channels unified.","Conflict protocol: refer to RACI, then escalate to the owner (A), then unify information through the operations centre.","Keep decision minutes for each meeting."],
   mistakes:["Meetings without minutes, so decisions vanish.","Assuming agencies know each other's roles."]}},
 "p5-0":{ar:{what:"آخر فحص قبل دخول الجمهور: الإحاطة، الفحص الميداني، اختبار الأنظمة، وتوقيت فتح البوابات.",
   why:"أغلب الإخفاقات التشغيلية تُكتشف في هذه الساعة. مخرج مقفل أو لاسلكي معطل يُكتشف الآن أفضل من اكتشافه وقت الإخلاء.",
   how:["أحِط كل الجهات في VOC: السعة، المخاطر الحمراء، نقطة الرافعة، ملّاك القرارات، ونقطة الانتقال إلى ICS.","افحص المسارات والمخارج والفصل والمقاعد المعزولة ميدانياً.","اختبر البوابات والعد والكاميرات والإذاعة واللاسلكي والقناة الاحتياطية.","افتح البوابات مبكراً بما يكفي لإدخال الجمهور قبل البداية وفق سعة الدخول."],
   mistakes:["فتح البوابات متأخراً فتتكدس الجماهير قبل البداية (درس هيلزبره)."]},
  en:{what:"The last check before the public enters: briefing, field check, systems test and gate-opening time.",
   why:"Most operational failures are found in this hour. A locked exit or a dead radio is better found now than during an evacuation.",
   how:["Brief all agencies in the VOC: capacity, red risks, leverage point, decision owners and the ICS transition point.","Walk the routes, exits, segregation and isolated seats.","Test gates, counting, cameras, PA, radio and the back-up channel.","Open gates early enough to admit the crowd before kick-off at the entry capacity."],
   mistakes:["Opening gates late so crowds build up before kick-off (the Hillsborough lesson)."]}},
 "p5-1":{ar:{what:"متابعة الكثافة والتدفق والسلوك لحظياً، والتنبؤ بالمشكلة قبل وقوعها.",
   why:"المؤشرات المبكرة (تباطؤ التدفق، تزايد المنتظرين، تغير السلوك) تسبق الحادث بدقائق؛ هذه الدقائق هي فرصة التدخل.",
   how:["راقب من VOC الكثافة والعد الإلكتروني مقابل السعة المعتمدة.","استخدم مستويات الإنذار: أخضر روتيني، أصفر مراقبة معززة، برتقالي تدخل استباقي، أحمر تدخل فوري.","قارن معدل العبور بعدد المنتظرين عند كل بوابة.","صنّف نمط الحشد قبل التدخل: تعبيري، اندفاعي، تحوّل عدائي، عدائي فعلي.","تصرّف بالبيانات المتاحة دون انتظار يقين كامل."],
   mistakes:["انتظار تأكيد كامل قبل التدخل.","معاملة الحشد التعبيري كحشد عدائي فيتصاعد الموقف."]},
  en:{what:"Tracking density, flow and behaviour in real time, and predicting problems before they happen.",
   why:"Early indicators (slowing flow, growing queues, changing behaviour) precede an incident by minutes; those minutes are the window to act.",
   how:["From the VOC, monitor density and electronic counts against approved capacity.","Use alert levels: green routine, yellow enhanced monitoring, orange proactive intervention, red immediate intervention.","Compare pass-through rate with the number waiting at each gate.","Classify the crowd before intervening: expressive, surging, turning hostile, actively hostile.","Act on available data without waiting for full certainty."],
   mistakes:["Waiting for full confirmation before acting.","Treating an expressive crowd as hostile, which escalates the situation."]}},
 "p5-2":{ar:{what:"دورة OODA: رصد، توجيه، قرار، فعل، خلال 5 دقائق أو أقل.",
   why:"تحت الضغط يتجمد القرار أو يتسرع. الدورة تعطي هيكلاً سريعاً: افهم، تحقق من صلاحيتك، قرّر، وثّق، نفّذ.",
   how:["الرصد: اجمع المؤشرات من مركز العمليات والميدان.","التوجيه: ما نوع الأزمة؟ وما حدود صلاحيتي في RACI؟","القرار: ضمن الصلاحية، ويوثق فوراً (الموقف، الخيارات، القرار والمبرر، الوقت).","الفعل: نفّذ مع رسالة متسقة، وصعّد إلى ICS إذا أُعلن الحادث."],
   mistakes:["قرار خارج الصلاحية بحجة السرعة.","عدم التوثيق، فتضيع الصورة عند المراجعة."]},
  en:{what:"The OODA loop: observe, orient, decide, act, within 5 minutes or less.",
   why:"Under pressure decisions freeze or rush. The loop gives a fast structure: understand, check your authority, decide, record, act.",
   how:["Observe: gather indicators from the operations centre and the field.","Orient: what kind of crisis is this, and what are my limits in RACI?","Decide: within authority, recorded immediately (situation, options, decision and rationale, time).","Act: execute with a consistent message, and escalate to ICS if an incident is declared."],
   mistakes:["Deciding outside your authority in the name of speed.","Not recording, so the picture is lost at review."]}},
 "p5-3":{ar:{what:"ما يتغير لحظة إعلان الحادث: من يقود، ومن يدعم، وما دور مدير الحشود.",
   why:"الانتقال المنظم يمنع ازدواجية السلطة: قائد الحادث يقود الميدان، والـEOC يدعم بالموارد، والـVOC ينقل الصورة، ومدير الحشود يسند.",
   how:["سلّم القيادة الميدانية لقائد الحادث بوضوح.","فعّل EOC للدعم دون التدخل في التكتيك.","اجعل VOC عين الميدان التي تنقل الصورة الحية للجميع.","فعّل بروتوكول الإخلاء ضمن الزمن وتحقق من اكتمال التفريغ.","أرسل رسائل عبر 3 قنوات، ولا ترسل رسالة أولى غير مؤكدة."],
   mistakes:["استمرار أكثر من جهة في إصدار الأوامر.","إعلان سبب غير مؤكد للجمهور."]},
  en:{what:"What changes the moment an incident is declared: who leads, who supports, and the crowd manager's role.",
   why:"An orderly handover prevents dual authority: the Incident Commander leads the field, the EOC supports with resources, the VOC relays the picture, and the crowd manager supports.",
   how:["Hand field command clearly to the Incident Commander.","Activate the EOC for support without interfering in tactics.","Make the VOC the eyes of the field, relaying the live picture to all.","Activate the evacuation protocol within time and verify full clearance.","Send messages via 3 channels, and never send an unconfirmed first message."],
   mistakes:["More than one agency still issuing orders.","Announcing an unconfirmed cause to the public."]}},
 "p5-4":{ar:{what:"إدارة الخروج والمحيط الخارجي بعد نهاية الفعالية.",
   why:"الخروج يضغط المخارج في دقائق، والاحتكاك بين الجماهير المتنافسة قد ينتقل إلى الشارع ومناطق النقل.",
   how:["افصل خروج الجماهير المتنافسة بالتوقيت أو بالمسارات.","راقب المحيط ومناطق النقل بالتنسيق مع EOC والمرور.","اجمع سجل القرارات والبلاغات والرسائل فور الانتهاء."],
   mistakes:["اعتبار الفعالية منتهية بصافرة النهاية (درس بورسعيد 2012)."]},
  en:{what:"Managing egress and the outer perimeter after the event ends.",
   why:"Egress loads the exits within minutes, and friction between rival fans can move to the street and transport areas.",
   how:["Separate rival fans' egress by timing or routes.","Monitor the perimeter and transport areas with the EOC and traffic police.","Collect the decision, report and message logs as soon as it ends."],
   mistakes:["Treating the event as over at the final whistle (the Port Said 2012 lesson)."]}},
 "p6-0":{ar:{what:"مراجعة منظمة لما حدث فعلاً، مبنية على البيانات لا على الانطباع.",
   why:"بدونها تتكرر نفس الأخطاء. الهدف الوصول إلى السبب الجذري لا العَرَض.",
   how:["اجمع سجل القرارات والبلاغات وتقارير الجهات وبيانات العد والرسائل المنشورة.","حلّل ما نجح وما أخفق ولماذا.","نفّذ مراجعة مشتركة مع كل الجهات ومراجعة خاصة بالحماية.","تحقق من RACI: هل ظهر قرار بلا مالك أو بمالكين؟"],
   mistakes:["مراجعة تبحث عن مُلام بدل السبب.","الاكتفاء برأي فريق واحد."]},
  en:{what:"A structured review of what actually happened, based on data rather than impressions.",
   why:"Without it the same mistakes repeat. The goal is the root cause, not the symptom.",
   how:["Collect the decision log, reports, agency reports, count data and published messages.","Analyse what worked, what failed and why.","Run a joint review with all agencies and a separate safeguarding review.","Check RACI: did any decision have no owner or two?"],
   mistakes:["A review looking for someone to blame rather than the cause.","Relying on one team's view."]}},
 "p6-1":{ar:{what:"تحويل الدروس إلى إجراءات بمالك ومؤشر ومهلة، وإغلاق دورة PDCA.",
   why:"الدرس الذي لا يُطبَّق ليس درساً، وما لا يُقاس لا يُحسَّن.",
   how:["وثّق 5 دروس على الأقل: مكتوبة، تحدد السبب الجذري، قابلة للتطبيق، ومرتبطة بإجراء.","لكل إجراء: مالك (A)، مؤشر قابل للقياس، ومهلة.","أصدر خطة التحسين خلال 10 أيام عمل أو أقل.","تابع الإغلاق وحدّث الخطة والمخاطر وRACI للفعالية القادمة.","ابنِ مؤشرات أداء بأربعة أبعاد: السلامة، التدفق والسعة، التنسيق، التجربة والشمول."],
   mistakes:["دروس عامة مثل «تحسين التنسيق» بلا إجراء.","عدم متابعة الإغلاق حتى الفعالية التالية."]},
  en:{what:"Turning lessons into actions with an owner, a metric and a deadline, closing the PDCA cycle.",
   why:"A lesson not applied is not a lesson, and what is not measured is not improved.",
   how:["Record at least 5 lessons: written, naming the root cause, actionable, linked to an action.","For each action: an owner (A), a measurable indicator and a deadline.","Issue the improvement plan within 10 working days or less.","Track closure and update the plan, risks and RACI for the next event.","Build KPIs in four dimensions: safety, flow and capacity, coordination, experience and inclusion."],
   mistakes:["Vague lessons like 'improve coordination' with no action.","Not tracking closure until the next event."]}}
};
/* Key concepts from international crowd science (sources listed in QUIZ_SOURCES) */
const SCI_TOPICS=[["الكثافة وفيزياء الحشود","Density and crowd physics"],["سلوك الحشود وعلم النفس","Crowd behaviour and psychology"],["نماذج تحليل وتخطيط الحشود","Crowd analysis and planning models"]];
Object.assign(GUIDE,{
 "sci-0":{ar:{what:"الخطر في الحشد تحدده الكثافة (عدد الأشخاص في المتر المربع) لا العدد الإجمالي: 100 ألف في ساحة واسعة قد يكونون بأمان، و500 في ممر ضيق قد يكونون في خطر. الحشد المتحرك يبقى آمناً عادة حتى نحو 4 أشخاص/م²، وعند نحو 6/م² تتلاصق الأجساد ويفقد الأفراد السيطرة على حركتهم وتنتقل موجات الضغط عبر الحشد كأنه سائل. لمناطق الوقوف يعدّ خبير سلامة الحشود Keith Still نحو 5/م² حداً أعلى، بينما يحدد الدليل الأخضر المعتمد في البرنامج 4 إلى 4.7/م². ويصنّف John Fruin راحة حركة المشاة بمستويات خدمة من A (حركة حرة) إلى F (تكدّس بلا حرية حركة) لتصميم الممرات والدرج ومناطق الانتظار.",
   why:"أغلب الوفيات في كوارث الحشود ليست دهساً في «تدافع» بل اختناق بالانضغاط: الضغط على الصدر يمنع التنفس، وكثير من الضحايا يموتون وهم واقفون. لذلك تسمية الحادث «تدافعاً» مضللة؛ المشكلة كثافة وقوى ضغط يجب منعها بالتصميم والإدارة قبل حدوثها. والمنحدرات والممرات الضيقة تضاعف الخطر لأن ضغط الكتلة في الأعلى يتراكم على من في الأسفل، كما حدث في إيتايوون 2022.",
   how:["راقب الكثافة في نقاط الاختناق (البوابات، رؤوس الدرج، الممرات الضيقة) لا العدد الإجمالي فقط.","ابدأ التدخل قبل 4/م² في الحركة، ولا تسمح بتجاوز حد الوقوف المعتمد (4–4.7/م²).","عامل المنحدرات والممرات الضيقة كقيد حاكم على السعة، وتجنّب التدفقات المتعاكسة فيها.","استخدم مستويات الخدمة (A–F) عند تصميم الممرات ومناطق الانتظار."],
   mistakes:["الاطمئنان لأن العدد الكلي أقل من السعة بينما نقطة واحدة مكتظة.","وصف الحادث بـ«تدافع» أو «ذعر» ولوم الجمهور بدل معالجة الكثافة.","ضبط التدفق عند نقطة الاختناق نفسها بدل الإيقاف من أبعد نقطة."]},
  en:{what:"Crowd risk is set by density (people per square metre), not total size: 100,000 in a wide square can be safe while 500 in a narrow passage can be in danger. A moving crowd usually stays safe up to about 4 people/m²; around 6/m² bodies are jammed, people lose control of their movement and pressure waves travel through the crowd as if it were a fluid. For standing areas crowd-safety expert Keith Still treats about 5/m² as the upper limit, while the Green Guide used in the programme sets 4–4.7/m². John Fruin grades pedestrian comfort in Levels of Service from A (free movement) to F (jammed, no free movement) for designing walkways, stairs and queues.",
   why:"Most deaths in crowd disasters are not trampling in a 'stampede' but compressive asphyxia: pressure on the chest stops breathing, and many victims die standing. Calling it a 'stampede' misleads; the problem is density and force that must be prevented by design and management. Slopes and narrow passages multiply the risk because the weight of people above piles onto those below, as at Itaewon in 2022.",
   how:["Monitor density at pinch points (gates, stair heads, narrow passages), not just the total count.","Intervene before 4/m² in moving crowds and never exceed the approved standing limit (4–4.7/m²).","Treat slopes and narrow passages as a governing constraint on capacity and avoid opposing flows there.","Use Levels of Service (A–F) when designing walkways and waiting areas."],
   mistakes:["Feeling safe because the total is below capacity while one point is packed.","Calling it a 'stampede' or 'panic' and blaming the crowd instead of tackling density.","Holding the flow at the pinch point itself instead of upstream."]}},
 "sci-1":{ar:{what:"تُظهر أبحاث علم النفس الاجتماعي (John Drury وزملاؤه) أن «الذعر الجماعي» نادر، وأن الناس في الطوارئ يتعاونون غالباً لأنهم يشعرون بهوية مشتركة. ويشرح نموذج الهوية الاجتماعية المطوّر (ESIM) أن التعامل الأمني العشوائي مع الحشد كله قد يوحّده ضد الأمن ويصعّد الصراع، لذلك يوصي بثلاثة مبادئ: التيسير (دعم الأهداف المشروعة للجمهور)، والتواصل، والتمييز (استهداف المخالفين فقط). ومن السلوك المتوقع أيضاً أن الناس يميلون للخروج من نفس الطريق الذي دخلوا منه.",
   why:"تحليلات الكوارث الكبرى تُظهر أن الحشد نادراً ما يكون هو السبب؛ الأكثر شيوعاً أن تصميم المكان وإدارته هما المشكلة. فهم السلوك الحقيقي يغيّر القرارات: الإبلاغ الصادق المبكر أفضل من حجب المعلومات خوفاً من الذعر، والتعامل المتمايز يمنع تحويل مشكلة صغيرة إلى مواجهة مع الحشد كله.",
   how:["أعطِ الجمهور معلومات واضحة وصادقة مبكراً؛ لا تحجبها بحجة منع الذعر.","في الشغب: استهدف المخالفين فقط، وتواصل مع بقية الجمهور ويسّر حركته.","خطط للخروج على افتراض أن الناس سيعودون من طريق الدخول، وأرشد بفاعلية إلى المخارج البديلة.","عند التحقيق ابحث في التصميم والإدارة قبل لوم الجمهور."],
   mistakes:["افتراض أن الجمهور سيصاب بالذعر فيُترك بلا معلومات.","تعامل أمني عشوائي مع الحشد كله يصعّد الموقف.","الاعتماد على لوحات المخارج وحدها بينما يتجه الناس للمداخل المعتادة."]},
  en:{what:"Social-psychology research (John Drury and colleagues) shows 'mass panic' is rare and people in emergencies usually cooperate because they feel a shared identity. The Elaborated Social Identity Model (ESIM) explains that indiscriminate policing of the whole crowd can unite it against the police and escalate conflict, so it recommends three principles: facilitation (support the crowd's legitimate aims), communication, and differentiation (target offenders only). Another expected behaviour: people tend to leave by the route they came in.",
   why:"Analyses of major disasters show the crowd is rarely the cause; more often the design and management of the place are the problem. Understanding real behaviour changes decisions: honest early information beats withholding it for fear of panic, and differentiated policing stops a small problem turning into a clash with the whole crowd.",
   how:["Give the public clear, honest information early; do not withhold it to 'prevent panic'.","In disorder: target offenders only, communicate with the rest and facilitate their movement.","Plan egress assuming people return by their entry route, and actively guide them to alternative exits.","When investigating, examine design and management before blaming the crowd."],
   mistakes:["Assuming the crowd will panic and leaving it without information.","Indiscriminate policing of the whole crowd that escalates the situation.","Relying on exit signs alone while people head for the entrances they know."]}},
 "sci-2":{ar:{what:"أدوات معروفة عالمياً لتحليل مخاطر الحشود وتخطيطها. نموذج DIM-ICE (Keith Still) مصفوفة تفحص ثلاثة عناصر: التصميم والمعلومات والإدارة (Design, Information, Management) عبر ثلاث مراحل: الدخول والحركة الداخلية والخروج (Ingress, Circulation, Egress)، وتُفحص كل خانة بحثاً عن مخاطر. وتحليل RAMP يراجع أربعة جوانب: المسارات (Routes)، والمساحات (Areas)، والحركة وتوقيتها (Movement)، وملف الجمهور (Profile). ومن الدروس العالمية أن التجمعات بلا منظِّم رسمي تحتاج أيضاً خطة: في إيتايوون (سيول 2022) لم يكن هناك منظّم فلم تُعدّ خطة، ومات 159 شخصاً.",
   why:"هذه الأدوات تضمن ألا يُنسى جانب: فخطة تركّز على الدخول قد تهمل الخروج، وخطة تهتم بالتصميم قد تهمل المعلومات التي يحتاجها الجمهور. وغياب جهة منظّمة لا يعني غياب الخطر، بل يعني أن أحداً لم يملك القرار.",
   how:["املأ مصفوفة DIM-ICE (9 خانات) لكل فعالية وسجّل خطراً وإجراءً لكل خانة.","استخدم RAMP لفحص المسارات والمساحات والتوقيت وتركيبة الجمهور قبل اعتماد الخطة.","لكل تجمع كبير متوقع، حتى العفوي، حدّد جهة مالكة للقرار وخطة مشتركة بين الشرطة والبلدية والطوارئ.","اربط نتائج التحليل بسجل المخاطر ومصفوفة RACI في التطبيق."],
   mistakes:["تحليل الدخول فقط وإهمال الحركة الداخلية والخروج.","افتراض أن الاحتفالات العفوية لا تحتاج تخطيطاً لأنها بلا منظّم.","استخدام الأدوات كأوراق شكلية دون ربطها بقرارات ومالكين."]},
  en:{what:"Internationally recognised tools for analysing and planning crowds. The DIM-ICE model (Keith Still) is a matrix that checks three elements, Design, Information and Management, across three phases, Ingress, Circulation and Egress, with each cell examined for risk. RAMP analysis reviews four aspects: Routes, Areas, Movement (and its timing) and the audience Profile. A global lesson: gatherings without an official organiser still need a plan. At Itaewon (Seoul 2022) there was no organiser, so no plan was made, and 159 people died.",
   why:"These tools make sure nothing is forgotten: a plan focused on entry can neglect exit, and one focused on design can neglect the information the public needs. No organiser does not mean no risk; it means nobody owned the decision.",
   how:["Complete the DIM-ICE matrix (9 cells) for every event and record a risk and action per cell.","Use RAMP to check routes, areas, timing and audience profile before approving the plan.","For every large expected gathering, even a spontaneous one, name a decision owner and a joint plan between police, the city and emergency services.","Link the analysis to the risk register and RACI matrix in this app."],
   mistakes:["Analysing ingress only and neglecting circulation and egress.","Assuming spontaneous celebrations need no plan because there is no organiser.","Using the tools as paperwork without linking them to decisions and owners."]}}
});

/* Practice bank: original questions written for CMEC on the programme's key ideas (not copied from the exam).
   t: "tf" (a: true/false) | "mc" (o: options, a: index) ; g: guide topic key ; c: "src" = answer stated in the material, "inf" = inferred */
const QUIZ_HOT = ["p1-0","p1-1","p1-2","p2-1","p3-0","p3-1","p3-2","p4-0","p4-2","p6-1"];
const QUIZ = [
 {t:"tf",g:"p1-0",c:"src",a:false,
  ar:"اعتماد السياسات العامة ومعايير السلامة على مستوى البطولة من المهام المباشرة لمدير الحشود.",en:"Approving tournament-wide policies and safety standards is a direct task of the crowd manager.",
  xar:"هذا من الحوكمة الاستراتيجية (المستوى الأعلى). مدير الحشود يعمل في المستوى التشغيلي: الخطة، المخاطر، السعة الآمنة، حوكمة الأدوار، والتنسيق.",
  xen:"That is strategic governance (the top level). The crowd manager works at the operational level: the plan, risks, safe capacity, role governance and coordination."},
 {t:"tf",g:"p1-0",c:"src",a:false,
  ar:"يختلف الهدف النهائي للمستوى الاستراتيجي عن هدف المستوى الميداني في إدارة الحشود.",en:"The end goal of the strategic level differs from that of the field level in crowd management.",
  xar:"الأدوار تختلف لكن الهدف واحد في كل المستويات: سلامة الجماهير وكل الحضور.",xen:"Roles differ, but every level shares one goal: the safety of fans and all attendees."},
 {t:"tf",g:"p1-0",c:"src",a:true,
  ar:"التنفيذ المباشر عند البوابات والمدرجات والممرات من مهام المستوى الميداني.",en:"Direct execution at gates, stands and aisles is a field-level task.",
  xar:"المستوى الميداني (التكتيكي) ينفّذ على الأرض ويستجيب فوراً؛ أما التحقق من الشهادات واعتماد الخطط فعمل تخطيطي قبل الحدث.",xen:"The field (tactical) level executes on the ground and responds immediately; checking certificates and approving plans is pre-event planning work."},
 {t:"tf",g:"p1-1",c:"src",a:true,
  ar:"عند أزمة تتجاوز قدرات المنشأة يُفعَّل EOC لدعم قائد الحادث بالموارد دون التدخل في تكتيكه الميداني.",en:"When a crisis exceeds venue capability, the EOC is activated to support the Incident Commander with resources without interfering in field tactics.",
  xar:"VOC يدير التشغيل الطبيعي، وICS هيكل ميداني يقوده قائد الحادث، وEOC يسند من الخلف بالموارد.",xen:"The VOC runs normal operations, ICS is the field structure led by the Incident Commander, and the EOC supports from behind with resources."},
 {t:"tf",g:"p3-2",c:"src",a:false,
  ar:"قرار الإخلاء الشامل للمنشأة يملكه مدير الحشود منفرداً.",en:"The crowd manager alone owns the decision to fully evacuate the venue.",
  xar:"الإخلاء الشامل قرار سيادي للقيادة الاستراتيجية أو قائد الحادث بعد إعلانه؛ ما يملكه مدير الحشود هو الإخلاء الجزئي.",xen:"Full evacuation is a sovereign decision for strategic command, or the Incident Commander once declared; the crowd manager owns partial evacuation."},
 {t:"tf",g:"p4-0",c:"src",a:false,
  ar:"الحماية (Safeguarding) والأمن مفهوم واحد: كلاهما يواجه التهديد.",en:"Safeguarding and security are the same thing: both confront threats.",
  xar:"الأمن يواجه التهديد؛ الحماية واجب استباقي يمنع الأذى عن الفئات الأكثر عرضة للخطر ويحفظ الكرامة، وتشمل جوانب نفسية واجتماعية.",xen:"Security confronts threats; safeguarding is a proactive duty to prevent harm to the most vulnerable and protect dignity, including psychological and social aspects."},
 {t:"tf",g:"p4-0",c:"src",a:true,
  ar:"قانون مارتن يُلزم المسؤولين عن المنشآت والفعاليات العامة باتخاذ إجراءات وقائية واستجابة منظمة للتهديدات الإرهابية.",en:"Martyn's Law requires those responsible for public venues and events to take preventive measures and an organised response to terrorist threats.",
  xar:"تشريع بريطاني (2025) لحماية الأماكن العامة، وليس لحماية أشخاص بعينهم.",xen:"A UK law (2025) protecting public places, not specific individuals."},
 {t:"tf",g:"p1-0",c:"inf",a:false,
  ar:"مبادئ إدارة الحشود تتغير جذرياً بين حفل موسيقي ومباراة كرة قدم.",en:"Crowd management principles change fundamentally between a concert and a football match.",
  xar:"الأسس ثابتة (السعة، التدفق، ملكية القرار، المخاطر)؛ ما يتغير هو آليات التطبيق حسب نوع الحشد وسلوكه.",xen:"The foundations are fixed (capacity, flow, decision ownership, risk); what changes is how they are applied to each crowd's type and behaviour."},
 {t:"tf",g:"p6-1",c:"src",a:true,
  ar:"تحويل دروس الفعالية إلى إجراءات بمالك ومؤشر ومهلة هو جوهر دورة التحسين المستمر PDCA.",en:"Turning an event's lessons into actions with an owner, a metric and a deadline is the core of the PDCA improvement cycle.",
  xar:"خطط، نفّذ، راجع، حسّن: المراجعة المنهجية تغلق الحلقة وتجعل كل فعالية مصدر تعلم.",xen:"Plan, do, check, act: systematic review closes the loop and makes every event a source of learning."},
 {t:"tf",g:"p3-1",c:"src",a:false,
  ar:"نقطة الرافعة هي آخر حلقة في سلسلة الخطر، مثل قرار الإخلاء.",en:"The leverage point is the last link in a risk chain, such as the evacuation decision.",
  xar:"نقطة الرافعة هي أبكر نقطة تستطيع التدخل عندها لإيقاف الأثر أو تقليله؛ تجدها بتتبع السلسلة وسؤال «هل أستطيع التدخل هنا؟» عند كل حلقة.",xen:"The leverage point is the earliest point where you can intervene to stop or reduce the impact; find it by tracing the chain and asking 'can I intervene here?' at each link."},
 {t:"mc",g:"p1-0",c:"src",a:2,
  ar:"أيٌّ مما يلي ليس من روافع عمل مدير الحشود؟",en:"Which of these is NOT one of the crowd manager's levers of work?",
  o:[["الحوكمة والقرار","Governance and decision"],["المخاطر والتصميم","Risk and design"],["الإنفاذ الأمني المباشر","Direct security enforcement"],["الاتصال والمساءلة","Communication and accountability"]],
  xar:"الروافع الأربع: الحوكمة والقرار، المخاطر والتصميم، القيادة والتنسيق، الاتصال والمساءلة. الإنفاذ الأمني خارج صلاحياته.",xen:"The four levers: governance and decision, risk and design, leadership and coordination, communication and accountability. Security enforcement is outside his authority."},
 {t:"mc",g:"p2-1",c:"src",a:0,
  ar:"انخفض عامل إدارة السلامة S من 1 إلى 0.9 مع بقاء P = 1. ماذا يحدث لسعة الاستيعاب؟",en:"Safety-management factor S drops from 1 to 0.9 while P stays 1. What happens to holding capacity?",
  o:[["تنخفض بنسبة 10%","It falls by 10%"],["ترتفع بنسبة 10%","It rises by 10%"],["لا تتغير لأن P ثابت","No change because P is fixed"],["تنخفض بنسبة 90%","It falls by 90%"]],
  xar:"الاستيعاب = المقاعد الصالحة × S × P؛ أي نقص في S أو P يُخفّض السعة بنفس النسبة.",xen:"Holding = valid seats × S × P; any drop in S or P reduces capacity in the same proportion."},
 {t:"mc",g:"p2-2",c:"inf",a:1,
  ar:"يتجمع طابور طويل عند نقطة فحص أمني مقامة على درج ضيق. ما أفضل معالجة؟",en:"A long queue builds at a security check set up on a narrow stairway. What is the best fix?",
  o:[["إغلاق الدرج حتى يخف الطابور","Close the stairway until the queue clears"],["نقل الفحص إلى ساحة مفتوحة قبل الدرج وزيادة مسارات الفحص والمنظمين","Move screening to an open area before the stairs and add lanes and stewards"],["تقليل مدة الفحص لكل شخص فقط","Only shorten the check per person"],["تكثيف الإعلانات للجمهور بالصبر","Announce more often asking people to be patient"]],
  xar:"الفحص عند عنق زجاجة أو على درج يصنع الاختناق؛ الحل في التصميم: مساحة مفتوحة ومعدل عبور يساوي التدفق الوارد.",xen:"Screening at a pinch point or on stairs creates the crush; the fix is in the design: open space and throughput that matches the inflow."},
 {t:"mc",g:"p1-2",c:"src",a:0,
  ar:"في مصفوفة RACI، كم جهة يجب أن تحمل الدور A (مالك القرار) لكل قرار؟",en:"In a RACI matrix, how many parties should hold A (accountable) for each decision?",
  o:[["جهة واحدة فقط","Exactly one"],["جهتان على الأقل للاحتياط","At least two, as a back-up"],["كل الجهات المعنية","Every party involved"],["لا يُشترط وجود A","A is optional"]],
  xar:"تعدد المُلّاك = ازدواجية سلطة = خطر. لكل قرار مالك واحد، ومنفّذ واحد على الأقل.",xen:"Several owners = dual authority = risk. Each decision has one owner and at least one doer."},
 {t:"mc",g:"p2-1",c:"src",a:3,
  ar:"في الخروج العادي، ما الحد الأقصى لزمن وصول أي مشجع إلى منطقة آمنة؟",en:"In normal egress, what is the maximum time for any fan to reach a safe area?",
  o:[["2.5 دقيقة","2.5 minutes"],["4 دقائق","4 minutes"],["15 دقيقة","15 minutes"],["8 دقائق","8 minutes"]],
  xar:"الخروج العادي ≤ 8 دقائق، والطارئ بين 2.5 و8 دقائق، والمناطق عالية الخطورة 2.5 دقيقة.",xen:"Normal egress ≤ 8 minutes, emergency 2.5–8 minutes, high-risk zones 2.5 minutes."}
];
/* RACI exercise: parties CM, Security, Safety, Facility */
const QUIZ_RACI = {parties:[["مدير الحشود","Crowd manager"],["ممثل الجهة الأمنية","Security rep."],["ممثل جهة السلامة","Safety rep."],["مدير المنشأة","Facility manager"]],
 rows:[
  [["تسرب دخان من مطبخ أحد الأكشاك داخل الساحة","Smoke leaking from a food kiosk inside the concourse"],["C","I","A+R","C"],["الاستجابة للدخان والحريق تملكها جهة السلامة وتنفّذها؛ مدير الحشود يُستشار لأثرها على الحركة، والمنشأة لتشغيل الأنظمة.","Safety owns and executes the smoke/fire response; the crowd manager is consulted on the effect on movement, the facility on systems."]],
  [["انقطاع الكهرباء عن الشاشات والإذاعة الداخلية","Power loss to the screens and public address"],["C","I","C","A+R"],["عطل فني تملكه المنشأة؛ مدير الحشود والسلامة يُستشاران لأنه يعطل قناة التواصل مع الجمهور.","A technical fault owned by the facility; crowd manager and safety are consulted because it cuts a channel to the public."]],
  [["تأخير فتح البوابات 30 دقيقة","Delaying gate opening by 30 minutes"],["A","R","I","R"],["توقيت البوابات قرار تدفق يملكه مدير الحشود، وينفّذه الأمن والمنشأة.","Gate timing is a flow decision owned by the crowd manager, executed by security and the facility."]],
  [["تحويل الجماهير من بوابة مزدحمة إلى بوابة أخرى","Diverting fans from a crowded gate to another"],["A+R","C","I","C"],["إدارة التدفق صميم عمل مدير الحشود؛ يُستشار الأمن والمنشأة لجاهزية البوابة البديلة.","Flow management is core crowd-manager work; security and the facility are consulted on the alternative gate."]],
  [["اشتباك بين مجموعتين من المشجعين في الساحة الخارجية","A fight between two fan groups in the outer plaza"],["C","A+R","I","I"],["التعامل مع الشغب إنفاذ أمني؛ مدير الحشود يُستشار لتأثيره على المسارات والتدفق.","Handling disorder is security enforcement; the crowd manager is consulted on its effect on routes and flow."]],
  [["اعتماد رقم السعة الآمنة للفعالية","Approving the event's safe capacity figure"],["A","C","C","R"],["مدير الحشود يحدد السعة الآمنة ويتحمل مسؤوليتها، مع استشارة الأمن والسلامة ومساهمة المنشأة بالبيانات.","The crowd manager sets and owns safe capacity, consulting security and safety, with the facility supplying data."]]
 ],
 q32:{ar:"في حالة «الاشتباك في الساحة الخارجية»: ما قرارك الفوري بصفتك مدير الحشود؟",en:"In the 'fight in the outer plaza' case: what is your immediate decision as crowd manager?",
  xar:"لا تقود الإنفاذ (الأمن A+R). دورك: التأكد أن الأمن تسلّم البلاغ، مراقبة المنطقة بالكاميرات، تحويل التدفق بعيداً عن موقع الاشتباك، تجهيز رسالة موحدة للجمهور إن لزم، وتوثيق القرار في السجل.",
  xen:"Do not lead enforcement (security is A+R). Your role: confirm security has the report, watch the area on CCTV, divert flow away from the fight, prepare a unified public message if needed, and log the decision."}};
/* Case study (original scenario) */
const QUIZ_CASE = {
 ar:"نهائي كأس محلية على ملعب مدينة: السعة الإنشائية 48,000؛ 1,800 مقعد خارج الخدمة؛ S = 0.95 و P = 0.98؛ 70 بوابة دوارة؛ 30 مخرجاً عبر درج بعرض 2.5 م؛ زمن الإخلاء الطارئ المستهدف 8 دقائق؛ بيع 12,000 تذكرة لجماهير الفريق الضيف.",
 en:"A domestic cup final at a city stadium: built capacity 48,000; 1,800 seats out of service; S = 0.95, P = 0.98; 70 turnstiles; 30 exits via 2.5 m stairways; target emergency evacuation time 8 minutes; 12,000 tickets sold to away fans.",
 steps:[["الاستيعاب = (48,000 − 1,800) × 0.95 × 0.98 = 43,012","Holding = (48,000 − 1,800) × 0.95 × 0.98 = 43,012"],["الدخول = 70 × 660 = 46,200","Entry = 70 × 660 = 46,200"],["الخروج (درج) = 2.5 × 30 × 66 × 8 = 39,600","Exit (stairs) = 2.5 × 30 × 66 × 8 = 39,600"],["الإخلاء الطارئ = 2.5 × 30 × 66 × 8 = 39,600","Emergency = 2.5 × 30 × 66 × 8 = 39,600"],["السعة الآمنة = الأدنى = 39,600 (القيد الحاكم: الخروج والإخلاء)","Safe capacity = the minimum = 39,600 (governing: exit and evacuation)"]],
 note:["لاحظ: الملعب يتسع إنشائياً لـ48 ألفاً لكن المخارج لا تفرّغ أكثر من 39,600 في 8 دقائق؛ لذلك لا يُباع أكثر من هذا الرقم مهما كان الطلب. والـ12,000 تذكرة للضيوف تستلزم فصلاً فعلياً ولا تغيّر رقم السعة.","Note: the stadium is built for 48,000 but its exits cannot clear more than 39,600 in 8 minutes, so no more than that can be sold however high demand is. The 12,000 away tickets require real segregation and do not change the figure."],
 risks:[
  ["تكدّس عند المخارج والدرج بعد صافرة النهاية (الخروج هو القيد الحاكم)","Crowding at exits and stairs after the final whistle (exit is the governing constraint)","خروج مرحلي بالتوقيت حسب القطاعات","Phased egress by sector","منظمون عند رؤوس الدرج ومراقبة الكثافة لحظياً","Stewards at stair heads and live density monitoring"],
  ["احتكاك بين جماهير الفريقين","Friction between the two sets of fans","فصل كامل بالبوابات والمسارات والمدرجات ومنطقة عازلة","Full segregation by gates, routes, stands and a buffer","خروج مفصول بالتوقيت أو المسار","Separate egress by time or route"],
  ["احتفالات جماهيرية مفاجئة تسبب اندفاعاً نحو الأرض","Sudden celebrations causing a surge toward the pitch","حواجز ومنظمون عند الواجهة الأمامية للمدرجات","Barriers and stewards at the front of the stands","رسائل تهدئة جاهزة عبر الإذاعة والشاشات","Ready calming messages on PA and screens"],
  ["تعطل الإذاعة أو الشاشات وقت الإخلاء","PA or screens failing during evacuation","اختبار الأنظمة قبل الفتح وقناة احتياطية","Test systems before opening and a back-up channel","مكبرات صوت يدوية مع المنظمين","Hand-held megaphones with stewards"],
  ["شائعة عن حادث خارج الملعب تدفع للخروج المتعجل","A rumour of an incident outside triggering a rush to leave","مصدر رسمي واحد ورسائل جاهزة","One official source and pre-written messages","رصد المنصات وتفنيد سريع","Monitor platforms and rebut fast"]],
 lever:["نقطة الرافعة: «إدارة الخروج المرحلي من المدرجات» لأنه القيد الحاكم، وتتفرع منه حلقة التكدّس، وحلقة الاحتكاك، وحلقة الشائعات؛ والتدخل فيه مبكر وضمن صلاحية مدير الحشود.","Leverage point: 'phased egress from the stands', because it is the governing constraint and the crowding, friction and rumour loops all branch from it; acting there is early and within the crowd manager's authority."],
 loops:[["حلقة الضغط: تكدّس عند الدرج ← بطء الخروج ← تدافع ← بلاغات كثيفة ← تنسيق أضعف ← تكدّس أكبر","Pressure loop: crowding at stairs → slow egress → pushing → flood of reports → weaker coordination → more crowding"],["حلقة الشائعات: غموض ← شائعة ← خروج متعجل ← تكدّس ← غموض أكبر","Rumour loop: uncertainty → rumour → rushed exit → crowding → more uncertainty"],["حلقة الاستجابة الأمنية: احتكاك ← تدخل أمني حاد ← غضب جماعي ← احتكاك أكبر","Security-response loop: friction → harsh security action → collective anger → more friction"]]
};
/* Additional questions from international crowd-science literature (c:"web") */
QUIZ.push(
 {t:"tf",g:"sci-0",c:"web",a:true,
  ar:"العامل الحاسم في خطورة الحشد هو كثافته في المكان، لا عدده الإجمالي.",en:"What makes a crowd dangerous is its density in the space, not its total size.",
  xar:"حشد من 100 ألف في ساحة واسعة قد يكون آمناً، و500 شخص في ممر ضيق قد يكونون في خطر. لذلك تُقاس الكثافة بالأشخاص لكل متر مربع.",xen:"100,000 people in a wide square can be safe while 500 in a narrow passage can be at risk, which is why density is measured in people per m²."},
 {t:"mc",g:"sci-0",c:"web",a:2,
  ar:"عند أي كثافة تقريباً يبدأ الحشد المتحرك بفقدان قدرته على الحركة الإرادية ويتصرف كسائل تنتقل فيه موجات الضغط؟",en:"At roughly what density does a moving crowd lose voluntary movement and start behaving like a fluid that carries pressure waves?",
  o:[["شخصان/م²","2 people/m²"],["4 أشخاص/م²","4 people/m²"],["6 أشخاص/م²","6 people/m²"],["10 أشخاص/م²","10 people/m²"]],
  xar:"الحشد المتحرك حتى 4 أشخاص/م² يبقى آمناً لأن الناس يملكون مساحة للقرار؛ عند نحو 6/م² تتلاصق الأجساد وتنتقل موجات الضغط ويفقد الأفراد السيطرة.",xen:"Moving crowds up to about 4/m² stay safe because people have room to decide; around 6/m² bodies are jammed together, pressure waves travel and people lose control."},
 {t:"tf",g:"sci-0",c:"web",a:false,
  ar:"معظم الوفيات في كوارث الحشود سببها الدهس أثناء هروب «مذعور».",en:"Most deaths in crowd disasters are caused by trampling during a 'panicked' stampede.",
  xar:"الأبحاث تشير إلى أن السبب الغالب هو الاختناق الانضغاطي داخل كثافة عالية، وكثير من الضحايا يموتون واقفين. لذلك تسمية «تدافع» أو «ذعر» مضللة: المشكلة كثافة وقوى ضغط، لا سلوك غير عقلاني.",xen:"Research points to compressive asphyxia in high density as the main cause, and many victims die standing. Calling it a 'stampede' or 'panic' misleads: the problem is density and force, not irrational behaviour."},
 {t:"tf",g:"sci-1",c:"web",a:false,
  ar:"«الذعر الجماعي» سلوك شائع ومتوقع في الطوارئ، لذلك يُفضَّل حجب المعلومات عن الجمهور.",en:"'Mass panic' is common and expected in emergencies, so it is better to withhold information from the public.",
  xar:"دراسات علم النفس الاجتماعي (Drury وزملاؤه) وجدت أن الذعر الجماعي نادر، وأن الناس في الطوارئ يتعاونون غالباً بفضل الهوية المشتركة. حجب المعلومات يزيد الغموض والشائعات.",xen:"Social-psychology research (Drury and colleagues) found mass panic is rare and people usually cooperate through shared identity. Withholding information increases uncertainty and rumours."},
 {t:"mc",g:"sci-2",c:"web",a:1,
  ar:"نموذج DIM-ICE لتحليل مخاطر الحشود (Keith Still) يقيّم ثلاثة عناصر عبر ثلاث مراحل. ما هي؟",en:"The DIM-ICE crowd-risk model (Keith Still) assesses three elements across three phases. Which?",
  o:[["الكثافة، الحجم، الحركة × الدخول، الانتظار، الخروج","Density, size, movement × entry, waiting, exit"],["التصميم، المعلومات، الإدارة × الدخول، الحركة الداخلية، الخروج","Design, information, management × ingress, circulation, egress"],["الأمن، الإسعاف، الدفاع المدني × قبل، أثناء، بعد","Security, medical, civil defence × before, during, after"],["البيانات، الذكاء، المراقبة × الدخول، الحركة، الإخلاء","Data, intelligence, monitoring × ingress, movement, evacuation"]],
  xar:"DIM = Design, Information, Management، وICE = Ingress, Circulation, Egress. تُفحص كل خانة من المصفوفة (مثلاً: المعلومات أثناء الخروج) بحثاً عن مخاطر.",xen:"DIM = Design, Information, Management; ICE = Ingress, Circulation, Egress. Each cell (e.g. information during egress) is checked for risk."},
 {t:"mc",g:"sci-2",c:"web",a:3,
  ar:"في تحليل RAMP لتخطيط الحشود، ماذا تعني الحروف الأربعة؟",en:"In RAMP analysis for crowd planning, what do the four letters stand for?",
  o:[["المخاطر، الإنذار، الإدارة، الأداء","Risk, Alarm, Management, Performance"],["الطرق، الوصول، المراقبة، الحماية","Roads, Access, Monitoring, Protection"],["الاستجابة، الإسعاف، الإخلاء، الشرطة","Response, Ambulance, Evacuation, Police"],["المسارات، المساحات، الحركة، ملف الجمهور","Routes, Areas, Movement, Profile"]],
  xar:"Routes: اتجاه المسارات وتوزيعها. Areas: المساحات الثابتة والمتحركة. Movement: توقيت الوصول والمغادرة. Profile: تركيبة الجمهور وتاريخه.",xen:"Routes: direction and distribution. Areas: static and moving spaces. Movement: arrival/departure timing. Profile: audience make-up and history."},
 {t:"mc",g:"sci-0",c:"web",a:0,
  ar:"مفهوم «مستوى الخدمة» (Level of Service) الذي وضعه John Fruin للمشاة يصنّف:",en:"John Fruin's pedestrian 'Level of Service' concept classifies:",
  o:[["راحة الحركة وكثافتها في الممرات والدرج ومناطق الانتظار بمستويات من A إلى F","Movement comfort and density on walkways, stairs and queues in levels A to F"],["جودة الخدمات الغذائية داخل الملعب","Quality of food services in the venue"],["مستوى تدريب المنظمين","Steward training levels"],["تصنيف الملاعب حسب السعة الإنشائية","Classifying venues by built capacity"]],
  xar:"ستة مستويات من A (حركة حرة) إلى F (تكدّس وانعدام حرية الحركة)، وتستخدم لتصميم الممرات وتقييم الموجود منها.",xen:"Six levels from A (free movement) to F (jammed, no free movement), used to design and evaluate pedestrian spaces."},
 {t:"tf",g:"sci-0",c:"web",a:true,
  ar:"يوصي خبير سلامة الحشود Keith Still بألا تتجاوز الكثافة في مناطق الوقوف والمشاهدة نحو 5 أشخاص/م².",en:"Crowd-safety expert Keith Still recommends that standing/viewing areas not exceed about 5 people/m².",
  xar:"يعدّ 5/م² حداً أعلى لمناطق الوقوف، بينما يحدد الدليل الأخضر (المعتمد في البرنامج) 4 إلى 4.7 شخص/م² كحد أقصى لمناطق الوقوف.",xen:"He treats 5/m² as the upper limit for standing areas, while the Green Guide (used in the programme) sets 4–4.7 people/m² as the maximum for standing areas."},
 {t:"tf",g:"sci-2",c:"web",cs:"IT22",a:true,
  ar:"من دروس كارثة إيتايوون (سيول 2022): التجمعات بلا منظِّم رسمي تحتاج أيضاً خطة لإدارة الحشود من الجهات المختصة.",en:"A lesson of the Itaewon crush (Seoul 2022): gatherings without an official organiser still need a crowd plan from the authorities.",
  xar:"لم يكن هناك منظّم واحد، فلم تُطلب خطة سلامة، وتجمع عشرات الآلاف في زقاق ضيق منحدر؛ قُتل 159 شخصاً. غياب المنظّم لا يلغي الحاجة للتخطيط.",xen:"There was no single organiser, so no safety plan was required, and tens of thousands packed a narrow sloping alley; 159 died. No organiser does not remove the need for a plan."},
 {t:"mc",g:"sci-0",c:"web",cs:"IT22",a:1,
  ar:"أي خاصية في زقاق إيتايوون زادت شدة السحق؟",en:"Which feature of the Itaewon alley worsened the crush?",
  o:[["إضاءة قوية","Bright lighting"],["انحدار الزقاق وضيقه (نحو 3.2 م بميل 10%)","Its slope and narrowness (about 3.2 m wide, 10% gradient)"],["وجود مقاعد ثابتة","Fixed seating"],["كثرة اللوحات الإرشادية","Too many signs"]],
  xar:"الانحدار يجعل ضغط الكتلة القادمة من الأعلى يتراكم على من في الأسفل، والضيق يرفع الكثافة بسرعة؛ لذلك المنحدرات والممرات الضيقة نقاط خطر في أي خطة.",xen:"The slope piles the weight of people above onto those below, and narrowness drives density up fast; slopes and narrow passages are risk points in any plan."},
 {t:"tf",g:"sci-1",c:"web",a:true,
  ar:"وفق نموذج الهوية الاجتماعية المطوّر (ESIM)، التعامل الأمني العشوائي مع الحشد كله قد يوحّده ضد الأمن ويصعّد الصراع.",en:"According to the Elaborated Social Identity Model (ESIM), indiscriminate policing of the whole crowd can unite it against the police and escalate conflict.",
  xar:"لذلك يوصي النموذج بمبادئ: التيسير (دعم الأهداف المشروعة للجمهور)، التواصل، والتمييز (استهداف المخالفين فقط لا الحشد كله).",xen:"So the model recommends: facilitation (support the crowd's legitimate aims), communication, and differentiation (target offenders only, not the whole crowd)."},
 {t:"tf",g:"sci-1",c:"web",a:true,
  ar:"تحليلات الكوارث الكبرى تُظهر أن الحشد نادراً ما يكون هو السبب؛ الأكثر شيوعاً أن تصميم المكان وإدارته هما المشكلة.",en:"Analyses of major disasters show the crowd is rarely the cause; more often the design and management of the place are the problem.",
  xar:"هذا ما تقوله أبحاث Keith Still، ويتسق مع دروس هيلزبره ولوف باريد: اللوم على الجماهير يخفي الأسباب الحقيقية ويمنع التعلم.",xen:"This is Keith Still's finding, consistent with Hillsborough and the Love Parade: blaming the crowd hides the real causes and blocks learning."},
 {t:"tf",g:"sci-1",c:"web",a:true,
  ar:"يميل الناس إلى الخروج من نفس المسار الذي دخلوا منه، لذلك يجب أن تراعي خطة الخروج هذا السلوك.",en:"People tend to leave by the same route they came in, so the egress plan must account for this.",
  xar:"إذا لم تُعرَّف المخارج البديلة بوضوح وبإرشاد فعّال، يتكدس الناس عند بوابات الدخول ويبقى غيرها فارغاً.",xen:"Unless alternative exits are clearly signed and actively guided, people crowd the entry gates while others stay empty."}
);
/* Descriptive questions with model answers */
const QUIZ_DESC = [
 {g:"p1-2",ar:"اندلع اشتباك بين مجموعتين من المشجعين في الساحة الخارجية. ما قرارك الفوري بصفتك مدير الحشود؟",en:"A fight breaks out between two fan groups in the outer plaza. What is your immediate decision as crowd manager?",
  xar:"1) لا تقود الإنفاذ: الجهة الأمنية هي A+R. 2) تأكد أن الأمن استلم البلاغ وحدّد الموقع. 3) راقب المنطقة بالكاميرات من VOC. 4) حوّل التدفق والمسارات بعيداً عن موقع الاشتباك وأوقف الدخول من البوابة القريبة مؤقتاً إن لزم. 5) جهّز رسالة موحدة للجمهور إن تأثرت الحركة. 6) وثّق القرار والوقت في السجل.",
  xen:"1) Do not lead enforcement: security is A+R. 2) Confirm security has the report and location. 3) Watch the area on CCTV from the VOC. 4) Divert flow and routes away from the fight and pause the nearest gate if needed. 5) Prepare a unified public message if movement is affected. 6) Log the decision and time."},
 {g:"p5-1",ar:"تُظهر الكاميرات أن الكثافة أمام إحدى البوابات تقترب من 5 أشخاص/م² والطابور يزداد. ماذا تفعل؟",en:"CCTV shows density in front of a gate approaching 5 people/m² and the queue is growing. What do you do?",
  xar:"1) ارفع مستوى الإنذار إلى برتقالي (تدخل استباقي). 2) قارن معدل العبور بعدد المنتظرين: إذا لن يدخلوا قبل البداية فالمشكلة في السعة لا الصبر. 3) حوّل القادمين إلى بوابات أقل ازدحاماً بالمنظمين واللوحات والرسائل. 4) افتح مسارات فحص إضافية أو بوابات احتياطية. 5) أوقف التدفق نحو المنطقة من أبعد نقطة، لا عند البوابة نفسها. 6) إذا تجاوزت الكثافة الحد أو لم تنخفض: صعّد للأحمر واقترح تأخير البداية.",
  xen:"1) Raise the alert to orange (proactive intervention). 2) Compare throughput with the queue: if they cannot enter before kick-off, it is a capacity problem, not patience. 3) Divert arrivals to quieter gates with stewards, signs and messages. 4) Open extra screening lanes or reserve gates. 5) Hold the flow upstream, not at the gate itself. 6) If density passes the limit or does not fall: escalate to red and propose delaying the start."},
 {g:"p4-2",ar:"انتشرت على وسائل التواصل شائعة عن حادث خارج الملعب، وبدأ بعض الجمهور بالمغادرة بسرعة. ما خطواتك؟",en:"A rumour of an incident outside spreads on social media and some fans start leaving quickly. What are your steps?",
  xar:"1) تحقق فوراً من الحقيقة عبر الأمن وغرفة العمليات. 2) أصدر رسالة أولى صادقة وسريعة من المصدر الرسمي الواحد عبر 3 قنوات (الإذاعة، الشاشات، المنصات): ما نعرفه، وما المطلوب من الجمهور. 3) لا تؤكد سبباً غير مؤكد ولا تلُم الجمهور. 4) نظّم الخارجين: منظمون عند رؤوس الدرج وفتح كل المخارج لمنع التكدس. 5) راقب المنصات وفنّد الشائعة بتحديثات منتظمة.",
  xen:"1) Verify the facts at once through security and the operations room. 2) Issue an honest, fast first message from the single official source on 3 channels (PA, screens, platforms): what we know and what fans should do. 3) Do not confirm an unverified cause or blame fans. 4) Manage those leaving: stewards at stair heads and all exits open to prevent crowding. 5) Monitor platforms and rebut the rumour with regular updates."},
 {g:"p3-2",ar:"يوم الفعالية اكتشفت أن أحد المخارج مغلق بسبب أعمال صيانة. كيف يؤثر ذلك على قراراتك؟",en:"On event day you find one exit closed for maintenance. How does this affect your decisions?",
  xar:"1) المخرج المغلق يُحسب صفراً: أعد حساب سعة الخروج والإخلاء الطارئ بعدد المخارج المتاح فعلاً. 2) إذا انخفض القيد الحاكم تحت عدد التذاكر المبيعة للقطاع، فالسعة الآمنة تنخفض. 3) اطلب فتح المخرج إن أمكن، وإلا أوقف بيع/دخول القطاع المتأثر عند الرقم الجديد وأعد توزيع الجمهور. 4) حدّث خطة الإخلاء وأبلغ الفرق والمنظمين. 5) وثّق القرار ومالكه (A).",
  xen:"1) A closed exit counts as zero: recalculate exit and emergency capacity with the exits actually available. 2) If the governing constraint falls below tickets sold for that sector, safe capacity drops. 3) Get the exit reopened if possible; otherwise cap entry to the affected sector at the new figure and redistribute fans. 4) Update the evacuation plan and brief teams and stewards. 5) Record the decision and its owner (A)."},
 {g:"p1-1",ar:"اشرح الفرق بين VOC وEOC وICS ومتى يعمل كل منها.",en:"Explain the difference between VOC, EOC and ICS and when each operates.",
  xar:"VOC مركز عمليات الفعالية: يقود التشغيل الطبيعي ويجمع ممثلي الجهات لإدارة التدفق. ICS نظام قيادة الحوادث: هيكل ميداني موحّد بقيادة قائد الحادث يتشكل عند إعلان الحادث. EOC مركز عمليات الطوارئ: يُفعَّل عند أزمة تتجاوز قدرات المنشأة ليدعم قائد الحادث بموارد المدينة والجهات دون التدخل في تكتيكه. القاعدة: عند إعلان الحادث ينتقل القرار الميداني إلى ICS دون ازدواجية سلطة.",
  xen:"VOC (venue operations centre) runs normal operations and brings agency reps together to manage flow. ICS (incident command system) is the unified field structure led by the Incident Commander, formed when an incident is declared. EOC (emergency operations centre) activates when a crisis exceeds venue capability, supporting the Incident Commander with city and agency resources without interfering in tactics. Rule: once declared, field decisions pass to ICS with no dual authority."},
 {g:"p3-1",ar:"ما المقصود بنقطة الرافعة؟ وكيف تحددها؟ أعط مثالاً.",en:"What is a leverage point, how do you find it? Give an example.",
  xar:"نقطة الرافعة هي العقدة التي إذا تدخلت عندها أوقفت أو قللت أثر سلسلة من المخاطر. تحددها بتتبع كل خطر إلى تبعاته، ورسم الحلقات، ثم سؤال «هل أستطيع التدخل هنا؟» عند كل عقدة واختيار الأبكر والأكثر تفرعاً وضمن صلاحيتك. مثال: «معدل العبور عند البوابات»؛ ضبطه مبكراً يمنع التكدّس والاحتكاك والضغط على الاتصالات معاً.",
  xen:"A leverage point is the node where intervening stops or reduces a chain of risks. Find it by tracing each risk to its consequences, mapping the loops, then asking 'can I intervene here?' at each node and choosing the earliest, most-branching one within your authority. Example: 'gate throughput'; managing it early prevents crowding, friction and radio overload together."}
];
const QUIZ_SOURCES=[["Still, Papalexi, Fan & Bamford (2020) – DIM-ICE model, Journal of Place Management and Development","https://e-space.mmu.ac.uk/625559/"],["Designing Buildings Wiki – Crowd flow (DIM-ICE, RAMP)","https://www.designingbuildings.co.uk/wiki/Crowd_flow"],["Fruin (1971) – Designing for Pedestrians: A Level-of-Service Concept (TRB)","https://trid.trb.org/view.aspx?id=116491"],["Wikipedia – Crowd collapses and crushes","https://en.wikipedia.org/wiki/Crowd_collapses_and_crushes"],["University of Sussex – Effects of social identity on mass emergency evacuation","https://www.sussex.ac.uk/research/labs/crowds-and-identities/projects/esrc"],["Wikipedia – Seoul Halloween crowd crush","https://en.wikipedia.org/wiki/Seoul_Halloween_crowd_crush"],["Korea Times – What went wrong in Itaewon","https://www.koreatimes.co.kr/southkorea/society/20221101/what-went-wrong-in-itaewon-on-halloween-weekend"]];

"use strict";
/* ================= UI strings ================= */
const UI={
 title:["دليل مدير الحشود","Crowd Manager Guide"],sub:["قائمة التحقق وخطة العمل لأي فعالية","Checklist & action plan for any event"],
 newEv:["الفعاليات","Events"],dash:["قائمة التحقق","Checklist"],profile:["ملف الفعالية","Event profile"],ref:["المرجع","Reference"],day:["يوم الفعالية","Event day"],
 name:["اسم الفعالية","Event name"],type:["النوع","Type"],date:["التاريخ والوقت","Date & time"],venue:["المنشأة","Venue"],expected:["الجماهير المتوقعة","Expected attendance"],
 rival:["جماهير متنافسة؟","Rival fans?"],langs:["لغات الجمهور","Audience languages"],risk:["مستوى الخطورة","Risk level"],manager:["مدير الحشود","Crowd manager"],
 types:[["مباراة","حفل/مهرجان","تجمع ديني","أخرى"],["Match","Concert/festival","Religious gathering","Other"]],
 levels:[["منخفض","متوسط","مرتفع"],["Low","Medium","High"]],yes:["نعم","Yes"],no:["لا","No"],
 owner:["المالك (A)","Owner (A)"],due:["المهلة","Due"],note:["ملاحظة","Note"],crit:["حرِج","Critical"],oos:["تحقّق من الجهة المختصة","Verify with competent authority"],
 ready:["جاهزة للاعتماد","Ready for approval"],notReady:["غير جاهزة","Not ready"],openCrit:["بنود حرجة مفتوحة","Open critical items"],overall:["الإنجاز الكلي","Overall progress"],
 needOwner:["البند يُحتسب منجزاً فقط عند تحديد المالك","An item counts as done only when it has an owner"],
 goal:["الهدف","Goal"],when:["التوقيت","Timing"],next:["التالي","Next"],prev:["السابق","Previous"],
 print:["طباعة","Print"],exp:["تصدير JSON","Export JSON"],imp:["استيراد JSON","Import JSON"],dup:["نسخ كقالب","Duplicate as template"],del:["حذف الفعالية","Delete event"],csv:["تصدير CSV","Export CSV"],
 tools:["أدوات الملف","File tools"],
 capT:["حاسبة السعة الآمنة","Safe capacity calculator"],built:["السعة الإنشائية","Built capacity"],oosSeats:["مقاعد خارج الخدمة","Seats out of service"],
 sF:["عامل S (إدارة السلامة 0–1)","Factor S (safety mgmt 0–1)"],pF:["عامل P (الحالة المادية 0–1)","Factor P (physical 0–1)"],
 gates:["عدد البوابات الدوّارة","Turnstiles"],gateRate:["معدل البوابة (≤660 شخص/ساعة)","Gate rate (≤660 /hour)"],exits:["المخارج","Exits"],
 cnt:["العدد","Count"],width:["العرض (م)","Width (m)"],etype:["النوع","Type"],stairs:["درج/منحدر (66)","Stairs/ramp (66)"],level:["مستوٍ (82)","Level (82)"],
 addExit:["+ مخرج","+ Exit"],evac:["زمن الإخلاء الطارئ (د)","Emergency evacuation (min)"],sold:["التذاكر المباعة","Tickets sold"],
 hold:["سعة الاستيعاب","Holding capacity"],entry:["سعة الدخول (/ساعة)","Entry capacity (/h)"],exitC:["سعة الخروج (8 د)","Exit capacity (8 min)"],emerg:["سعة الإخلاء الطارئ","Emergency evacuation"],
 approved:["السعة المعتمدة","Approved capacity"],governing:["القيد الحاكم","Governing constraint"],fill:["وقت ملء المنشأة","Time to fill venue"],hours:["ساعة","h"],
 steps:["خطوات الحساب","Calculation steps"],overSold:["التذاكر المباعة تتجاوز السعة المعتمدة","Tickets sold exceed approved capacity"],
 single:["مخرج واحد فقط = نقطة فشل مفردة","A single exit = single point of failure"],rateCap:["660 هو الحد الأعلى للبوابة","660 is the per-gate ceiling"],
 riskT:["مصفوفة المخاطر","Risk matrix"],rName:["الخطر","Risk"],cat:["الفئة","Category"],cons:["التبعات","Consequences"],P:["الاحتمالية","Likelihood"],I:["الأثر","Impact"],
 score:["الدرجة","Score"],prio:["الأولوية","Priority"],prev2:["ضابط وقائي","Preventive"],corr:["ضابط تصحيحي","Corrective"],addRisk:["+ خطر","+ Risk"],
 cats:{op:["تشغيلية","Operational"],hum:["بشرية","Human"],str:["بنيوية","Structural"],sec:["أمنية","Security"],env:["بيئية","Environmental"]},
 pr:{red:["قصوى","Critical"],orange:["عالية","High"],yellow:["متوسطة","Medium"],green:["منخفضة","Low"]},
 coverage:["تغطية الفئات","Category coverage"],missingCtl:["خطر أحمر/برتقالي ينقصه ضابط أو مالك","Red/orange risk missing a control or owner"],
 chainT:["خريطة التبعات ونقطة الرافعة","Consequence map & leverage point"],node:["العقدة","Node"],leadsTo:["تؤدي إلى","Leads to"],inScope:["ضمن صلاحيتي؟","Within my authority?"],
 addNode:["+ عقدة","+ Node"],loops:["الحلقات","Loops"],suggest:["الرافعة المقترحة","Suggested leverage point"],chosen:["نقطة الرافعة المعتمدة","Chosen leverage point"],
 sols:["الحلول عند نقطة الرافعة (حلّان على الأقل)","Solutions at the leverage point (min. two)"],ask:["عند كل عقدة اسأل: هل أستطيع التدخل هنا؟","At each node ask: can I intervene here?"],
 loopName:["اسم الحلقة","Loop name"],loopNodes:["عقد الحلقة","Loop nodes"],addLoop:["+ حلقة","+ Loop"],
 raciT:["مصفوفة RACI","RACI matrix"],decision:["القرار","Decision"],addRow:["+ قرار","+ Decision"],addParty:["+ جهة","+ Agency"],
 eTwoA:["أكثر من A: ازدواجية سلطة","More than one A: dual authority"],eNoA:["لا يوجد A: فجوة مسؤولية","No A: responsibility gap"],wNoR:["لا يوجد R: لا منفّذ","No R: nobody executes"],wC:["أكثر من 3 C: تكدّس استشارات","More than 3 C: consultation overload"],
 okRaci:["كل الصفوف سليمة","All rows valid"],errors:["أخطاء","errors"],warnings:["تحذيرات","warnings"],
 alert:["مستوى الإنذار","Alert level"],alertsTxt:[["أخضر: مراقبة روتينية","أصفر: مراقبة معززة واستعداد","برتقالي: تدخل استباقي ومراقبة لصيقة","أحمر: تدخل فوري وتخصيص موارد عاجل"],["Green: routine monitoring","Yellow: enhanced monitoring, stand by","Orange: pre-emptive action, close watch","Red: immediate action, urgent resources"]],
 owns:["من يملك القرار الآن","Who owns the decision now"],normal:["الوضع الطبيعي: مدير الحشود يقود عبر VOC/EOC ويوحّد القرار التشغيلي","Normal: the crowd manager leads via VOC/EOC"],
 incident:["حادث معلن: القيادة الميدانية لـ ICS — المدير يُسند بالمعلومة والموارد والتنسيق، لا الإنفاذ","Incident declared: ICS commands the field — the manager supports with information, resources and coordination; no enforcement"],
 declare:["إعلان حادث","Declare incident"],endInc:["إنهاء الحادث","Stand down"],signs:["مؤشرات الإنذار السلوكي (اضغط عند الرصد)","Behavioural warning signs (tap when observed)"],
 zone:["المنطقة","Zone"],obsLog:["سجل الرصد","Observation log"],dlog:["سجل القرارات (OODA ≤ 5 د)","Decision log (OODA ≤ 5 min)"],newDec:["قرار جديد","New decision"],
 situation:["الموقف","Situation"],options:["الخيارات","Options"],decisionTxt:["القرار والمبرر","Decision & rationale"],toICS:["صُعّد إلى ICS","Escalated to ICS"],save:["حفظ","Save"],cancel:["إلغاء","Cancel"],
 late:["متأخر","Late"],onTime:["ضمن 5 د","Within 5 min"],msgs:["رسائل جاهزة للجمهور","Ready public messages"],copy:["نسخ","Copy"],copied:["تم النسخ","Copied"],
 ooda:["رصد ← توجيه ← قرار ← فعل وتصعيد","Observe → Orient → Decide → Act & escalate"],time:["الوقت","Time"],
 reviewT:["الدروس المستفادة","Lessons learned"],lesson:["الدرس","Lesson"],root:["السبب الجذري","Root cause"],action:["إجراء التحسين","Improvement action"],kpi:["المؤشر","KPI"],
 addLesson:["+ درس","+ Lesson"],min5:["مطلوب 5 دروس على الأقل","At least 5 lessons required"],dueWarn:["المهلة تتجاوز 10 أيام عمل من تاريخ الفعالية","Due date exceeds 10 working days after the event"],
 kpiT:["نظام المؤشرات (4 أبعاد)","KPI system (4 dimensions)"],dim:["البُعد","Dimension"],target:["الهدف","Target"],actual:["الفعلي","Actual"],addKpi:["+ مؤشر","+ KPI"],
 dims:[["السلامة","التدفق والسعة","التنسيق","التجربة والشمول"],["Safety","Flow & capacity","Coordination","Experience & inclusion"]],
 glossary:["المصطلحات","Glossary"],compare:["مقارنة VOC / EOC / ICS","VOC / EOC / ICS comparison"],cases:["دروس الكوارث","Disaster lessons"],
 guide:["المحتوى التعليمي","Learning content"],gWhat:["ما هو؟","What is it?"],gWhy:["لماذا يهم؟","Why it matters"],gHow:["كيف تنفّذه","How to do it"],gMist:["أخطاء شائعة","Common mistakes"],gItems:["البنود في القائمة","Checklist items"],gOpen:["افتح المرحلة","Open phase"],explain:["شرح","Explain"],gToc:["المحتويات","Contents"],home:["الرئيسية","Home"],aboutN:["عن الموقع","About"],toolsM:["الأدوات","Tools"],raciN:["مصفوفة RACI","RACI matrix"],raciD:["حدّد لكل قرار من ينفّذ (R) ومن يملك القرار (A) ومن يُستشار (C) ومن يُبلَّغ (I)، مع فحص تلقائي للأخطاء.","Set who does (R), owns (A), is consulted (C) and informed (I) for each decision, with automatic error checks."],riskN:["تقييم المخاطر","Risk assessment"],riskD:["مصفوفة الاحتمالية × الأثر بأولويات ملوّنة، وخريطة التبعات ونقطة الرافعة.","Likelihood × impact matrix with colour priorities, plus a consequence map and leverage point."],evacN:["خطة الإخلاء والطوارئ","Evacuation & emergency plan"],evacD:["سعة الإخلاء الطارئ، بروتوكول الإخلاء بأربع مراحل، ومن يملك قرار الإخلاء.","Emergency evacuation capacity, the four-stage evacuation protocol, and who owns the evacuation decision."],evacT:["سعة الإخلاء الطارئ","Emergency evacuation capacity"],flowMin:["معدل تدفق المخارج (شخص/دقيقة)","Exit flow (people/minute)"],evacNote:["تُحسب من عرض المخارج وعددها ونوعها وزمن الإخلاء المدخل في","Calculated from the exits' width, number and type and the evacuation time entered in the"],partOf:["هذه الأداة جزء من مرحلة:","This tool is part of phase:"],qLegend:["«⭐ مهم للاختبار»: سؤال من المحتوى الأساسي للبرنامج. «🌐 من المصادر العالمية»: سؤال إضافي من البحث في مراجع علم الحشود.","⭐ Exam focus: a question from the programme's core content. 🌐 From international sources: an extra question from crowd-science research."],sciT:["مفاهيم أساسية من علم الحشود","Key concepts from crowd science"],sciLead:["مفاهيم عالمية مكمّلة لمادة البرنامج، من أبحاث علم الحشود والدروس الدولية. المصادر في أسفل صفحة «اختبر نفسك».","International concepts that complement the programme, from crowd-science research and global lessons. Sources are at the bottom of the Test yourself page."],readCaseS:["اقرأ الحالة","Read the case"],secWeb:["مفاهيم من علم الحشود عالمياً","Concepts from international crowd science"],webN:["من المصادر العالمية","From international sources"],secDesc:["أسئلة وصفية مع إجابات نموذجية","Descriptive questions with model answers"],descLead:["فكّر في إجابتك أولاً، ثم افتح الإجابة النموذجية للمقارنة.","Think through your answer first, then open the model answer to compare."],showModel:["أظهر الإجابة النموذجية","Show model answer"],hideModel:["إخفاء الإجابة","Hide answer"],qSources:["المصادر","Sources"],quiz:["اختبر نفسك","Test yourself"],quizLead:["أسئلة تدريبية على أهم أفكار إدارة الحشود مع الإجابة والتعليل. اختر إجابتك ثم راجع التعليل والشرح المرتبط.","Practice questions on the key ideas of crowd management, with answers and reasoning. Pick an answer, then review the explanation and linked topic."],hot:["⭐ مهم للاختبار","⭐ Exam focus"],tTrue:["صح","True"],tFalse:["خطأ","False"],right:["إجابة صحيحة","Correct"],wrong:["إجابة خاطئة، الصحيح:","Incorrect, the answer is:"],infN:["استنتاج من المادة","Inferred from the material"],review:["راجع الشرح","Review topic"],score:["النتيجة","Score"],resetQ:["إعادة المحاولة","Try again"],secTF:["صح أم خطأ، واختيار من متعدد","True/false and multiple choice"],secTFonly:["صح أم خطأ","True or false"],secMC:["اختيار من متعدد","Multiple choice"],secRACI:["تمرين RACI","RACI exercise"],raciLead:["حدد دور كل جهة في كل قرار، ثم اضغط «تحقق». الإجابة النموذجية مقترحة ومبنية على قواعد RACI في المادة.","Assign each party's role for each decision, then press Check. The model is a suggested answer based on the programme's rules."],check:["تحقق","Check"],showAns:["أظهر الحل","Show solution"],secCase:["دراسة حالة: السعة والمخاطر ونقطة الرافعة","Case study: capacity, risks and leverage"],yourCap:["السعة الآمنة النهائية (مقعد)","Final safe capacity (seats)"],calcSteps:["خطوات الحساب","Calculation steps"],riskT:["5 مخاطر عالية الأولوية وحلّان لكل منها","5 high-priority risks with two solutions each"],loopsT:["خارطة التتابع (حلقات التغذية الراجعة)","Consequence map (feedback loops)"],practice:["تدرّب على هذا الموضوع","Practise this topic"],expandAll:["فتح الكل","Expand all"],collapseAll:["طي الكل","Collapse all"],delParty:["حذف الجهة","Delete agency"],delPartyQ:["حذف هذه الجهة؟ سيُحذف عمودها في المصفوفة وبيانات التواصل الخاصة بها.","Delete this agency? Its matrix column and contact details will be removed."],contacts:["بيانات التواصل","Contact details"],person:["الشخص المسؤول","Contact person"],phone:["رقم الجوال","Mobile number"],call:["اتصال","Call"],qc:["تواصل سريع حسب RACI","Quick contact by RACI"],qcHint:["لكل قرار: مالك القرار (A) والمنفّذ (R) مع أزرار الاتصال المباشر. أضف الأرقام من مصفوفة RACI في المرحلة 1.","For each decision: the owner (A) and doer (R) with direct-call buttons. Add numbers in the RACI matrix in phase 1."],addPhone:["أضف الرقم","Add number"],allParties:["كل الجهات","All agencies"],cHint:["أضف اسم المسؤول ورقم الجوال لكل جهة لتظهر أزرار الاتصال والواتساب في يوم الفعالية.","Add a contact person and mobile number for each agency to get call and WhatsApp buttons on event day."],overview:["نظرة عامة على الجاهزية","Readiness overview"],
 hTitle:["دليل عملي لمدير الحشود في أي فعالية","A practical guide for the crowd manager at any event"],
 hLead:["أداة مجانية لإدارة الحشود في أي فعالية: مباراة، حفل، مهرجان، معرض، أو تجمع عام. تساعدك على التعلّم، ثم على بناء خطة عمل كاملة لفعاليتك ومتابعتها حتى يوم الحدث وما بعده.","A free crowd management tool for any event: a match, concert, festival, exhibition or public gathering. It helps you learn, then build a full action plan for your event and follow it through to event day and beyond."],
 hWhat:["ماذا يمكنك أن تفعل هنا؟","What can you do here?"],
 hStart:["ابدأ خطة فعالية","Start an event plan"],hStartD:["أنشئ فعالية وامشِ على 6 مراحل: الحوكمة، السعة، المخاطر، الحماية والتواصل، يوم الفعالية، والمراجعة. كل بند بمالك ومهلة.","Create an event and work through 6 phases: governance, capacity, risks, safeguarding and communication, event day, and review. Every item gets an owner and a deadline."],
 hCont:["تابع خطتك","Continue your plan"],
 hLearn:["تعلّم المحتوى","Learn the content"],hLearnD:["شرح مبسّط لكل موضوع في القائمة: ما هو، ولماذا يهم، وكيف تنفّذه، والأخطاء الشائعة.","A plain explanation of every checklist topic: what it is, why it matters, how to do it, and common mistakes."],
 hCases:["ادرس الكوارث الست","Study the six disasters"],hCasesD:["هيلزبره، هيسل، لوف باريد، بورسعيد، ستاد دو فرانس، إيتايوون: ما حدث، التسلسل الزمني، الأسباب، والدروس.","Hillsborough, Heysel, Love Parade, Port Said, Stade de France, Itaewon: what happened, timeline, causes and lessons."],
 hRef:["المرجع السريع","Quick reference"],hRefD:["المصطلحات الأساسية ومقارنة VOC وEOC وICS في صفحة واحدة.","Key terms and a VOC / EOC / ICS comparison on one page."],
 hCap:["احسب السعة الآمنة","Calculate safe capacity"],hCapD:["حاسبة بمعادلات الدليل الأخضر تعطيك السعة المعتمدة والقيد الحاكم.","A Green Guide calculator giving the approved capacity and the governing constraint."],
 hDay:["وضع يوم الفعالية","Event-day mode"],hDayD:["مستويات الإنذار، مؤقت قرار 5 دقائق، سجل القرارات، ورسائل جاهزة للجمهور.","Alert levels, a 5-minute decision timer, a decision log, and ready public messages."],
 hHow:["كيف تستخدمه في 3 خطوات","How to use it in 3 steps"],
 hS1:["تعلّم: اقرأ المحتوى التعليمي ودراسات الحالة.","Learn: read the learning content and case studies."],
 hS2:["خطّط: أنشئ فعالية واملأ البنود، وحدد مالكاً لكل بند.","Plan: create an event, fill in the items and give each one an owner."],
 hS3:["شارك ونفّذ: صدّر الملخص أو التقرير الكامل وشاركه مع فريقك، واستخدم وضع يوم الفعالية.","Share and run: export the brief or full report for your team, and use event-day mode."],
 hPriv:["بيانات خططك تُحفظ في متصفحك فقط ولا تُرسل لأي خادم. يستخدم الموقع Google Analytics لإحصاء الزيارات فقط.","Your plan data stays in your browser only and is never sent to a server. The site uses Google Analytics only to count visits."],
tlHint:["مرّر أفقياً لرؤية التسلسل كاملاً ↔","Scroll sideways for the full sequence ↔"],readCase:["اقرأ الحالة كاملة","Read full case"],backRef:["العودة لدروس الكوارث","Back to disaster lessons"],facts:["الحقائق الأساسية","Key facts"],whatHap:["ماذا حدث","What happened"],timeline:["التسلسل الزمني","Timeline"],causes:["الأسباب","Causes"],courseLink:["الربط بمفاهيم البرنامج","Link to course concepts"],relItems:["بنود القائمة المرتبطة","Related checklist items"],videos:["فيديوهات تعليمية ومرجعية","Educational & reference videos"],ytNote:["الروابط تفتح نتائج بحث يوتيوب محدّثة؛ اختر المصادر الموثوقة (قنوات إخبارية، جهات رسمية، جامعات).","Links open live YouTube search results; prefer trusted channels (news outlets, official bodies, universities)."],sources:["المصادر","Sources"],caseLbl:["دراسة حالة","Case study"],shareCase:["مشاركة رابط الحالة","Share case link"],caseNote:["الملخص مبني على المصادر المذكورة أدناه؛ عند الاستشهاد الرسمي ارجع للتقرير الأصلي.","Summary based on the sources below; for formal citation, refer to the original report."],
 rootC:["السبب الجذري","Root cause"],sig:["المؤشر المُغفَل","Missed early signal"],toolC:["الأداة لمنع التكرار","Prevention tool"],
 pattern:["النمط المتكرر: فراغ في ملكية القرار + تصميم يسمح بتجاوز السعة + مؤشر لا يصل إلى صاحب القرار.","Recurring pattern: a gap in decision ownership + a design that allows overcapacity + a signal that never reaches the decision owner."],
 golden:["القاعدة الذهبية: عند إعلان الحادث ينتقل القرار الميداني إلى نظام قيادة الحوادث دون ازدواجية في السلطة.","Golden rule: once an incident is declared, field command passes to the Incident Command System without dual authority."],
 search:["بحث في المصطلحات…","Search glossary…"],del1:["حذف","Delete"],untitled:["فعالية جديدة","New event"],confirmDel:["اكتب «حذف» للتأكيد","Type DELETE to confirm"],
 source:["المحتوى التعليمي وقائمة التحقق مقتبسان بتصرّف ومُعدّلان، وفكرتهما الأساسية مبنية على برنامج «إدارة الحشود في الفعاليات الرياضية – مسار مدير الحشود» (معهد إعداد القادة / وزارة الرياضة). البيانات تُحفظ في متصفحك فقط.","The learning content and checklist are adapted and modified, with the core idea based on the “Crowd Management in Sports Events – Crowd Manager track” programme (Leaders Development Institute / Ministry of Sport). Data is stored only in your browser."],
 credit:["تم بناء الموقع كمرجع بواسطة","This site was built as a reference by"],
 share:["مشاركة","Share"],shareT:["مشاركة مع الفريق","Share with the team"],wa:["واتساب","WhatsApp"],img:["صورة PNG","PNG image"],pdf:["ملف PDF","PDF file"],
 copyTxt:["نسخ النص","Copy text"],native:["مشاركة…","Share…"],close:["إغلاق","Close"],preparing:["جارٍ تجهيز الصورة…","Preparing image…"],
 fullReport:["التقرير الكامل","Full report"],brief:["ملخص الفعالية","Event brief"],shareBrief:["مشاركة ملخص الفعالية","Share event brief"],shareFull:["التقرير الكامل (PDF)","Full report (PDF)"],
 generated:["تاريخ الإصدار","Generated"],phaseSum:["ملخص المرحلة","Phase summary"],done:["منجز","Done"],open:["مفتوح","Open"],
 decOwners:["ملّاك القرارات","Decision owners"],keyRisks:["المخاطر ذات الأولوية","Priority risks"],status:["الحالة","Status"],
 noData:["لا توجد بيانات بعد","No data yet"],downloaded:["تم التنزيل","Downloaded"]
};
let L=0;
const t=k=>Array.isArray(UI[k])?UI[k][L]:k;
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>(n!==""&&isFinite(n)&&n!==null)?Math.round(n).toLocaleString("en-US"):"—";
const uid=()=>Math.random().toString(36).slice(2,9);
const tx=o=>L?(o.en||o.ar):(o.ar||o.en);
const KEY="cmec.v1";
let store={current:null,events:{},lang:0,theme:"light"};
let tab="home";
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.events)store=s}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}
function blankEvent(){return{id:uid(),profile:{name:t("untitled"),type:0,date:"",venue:"",expected:"",rival:0,langs:"",risk:1,manager:""},items:{},
 capacity:{built:"",oos:"",S:1,P:1,gates:"",rate:660,exits:[{count:"",width:"",type:66}],evac:8,sold:""},
 risks:DEFAULT_RISKS.map(r=>({id:uid(),ar:r[0],en:r[1],cat:r[2],cAr:r[3],cEn:r[4],P:r[5],I:r[6],prev:"",corr:"",owner:""})),
 chain:JSON.parse(JSON.stringify(DEFAULT_CHAIN)),
 raci:{parties:DEFAULT_RACI.parties.map(p=>({ar:p[0],en:p[1]})),rows:DEFAULT_RACI.rows.map(r=>({ar:r[0][0],en:r[0][1],cells:[...r[1]]}))},
 day:{alert:0,incident:null,obs:[],decisions:[]},
 review:{lessons:[],kpis:[0,1,2,3].map(d=>({dim:d,name:"",target:"",actual:"",owner:""}))}}}
const ev=()=>store.events[store.current];
function ensure(){if(!store.current||!store.events[store.current]){const e=blankEvent();store.events[e.id]=e;store.current=e.id;save()}}
function toast(m){const d=document.createElement("div");d.className="toast";d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}

/* ================= calculations ================= */
function stats(e){let tot=0,done=0,ct=0,cd=0;const per={};const open=[];
 PHASES.forEach(ph=>{let a=0,b=0;ph.groups.forEach(g=>g.items.forEach(it=>{const s=e.items[it[0]]||{};const ok=s.done&&(s.owner||"").trim();a++;tot++;if(ok){b++;done++}
  if(it[3]){ct++;if(ok)cd++;else open.push([ph.id,it])}}));per[ph.id]=[b,a]});
 return{tot,done,ct,cd,per,open}}
function calc(c){const n=v=>parseFloat(v)||0;const valid=Math.max(0,n(c.built)-n(c.oos));const hold=valid*n(c.S)*n(c.P);
 const rate=Math.min(660,n(c.rate)||660);const entry=n(c.gates)*rate;
 const flow=c.exits.reduce((s,x)=>s+n(x.count)*n(x.width)*n(x.type),0);const exit=flow*8;const emerg=flow*n(c.evac);
 const list=[["hold",hold],["entry",entry],["exitC",exit],["emerg",emerg]].filter(x=>x[1]>0);
 let gov=null,approved=NaN;if(list.length){gov=list.reduce((a,b)=>b[1]<a[1]?b:a);approved=gov[1]}
 return{valid,hold,rate,entry,flow,exit,emerg,approved,gov:gov&&gov[0]}}
const prio=s=>s>=15?"red":s>=10?"orange":s>=5?"yellow":"green";
function reach(c,id,seen=new Set()){const n=c.nodes.find(x=>x.id===id);if(!n)return seen;n.to.forEach(x=>{if(!seen.has(x)){seen.add(x);reach(c,x,seen)}});return seen}
function suggestLev(c){let best=null,score=-1;c.nodes.forEach(n=>{if(!n.scope)return;const s=n.to.length*10+c.loops.filter(l=>l.ids.includes(n.id)).length*3+reach(c,n.id).size;if(s>score){score=s;best=n}});return best}
function raciCheck(row){const c=row.cells;const A=c.filter(x=>x==="A"||x==="A+R").length,R=c.filter(x=>x==="R"||x==="A+R").length,C=c.filter(x=>x==="C").length;
 const errs=[],warns=[];if(A>1)errs.push(t("eTwoA"));if(A===0)errs.push(t("eNoA"));if(R===0)warns.push(t("wNoR"));if(C>3)warns.push(t("wC"));return{errs,warns}}

/* ================= shell ================= */
const NAV=()=>[["home",t("home"),"⌂"],["events",t("events"),"▤"],["dash",t("dash"),"◎"],["profile",t("profile"),"✎"],...PHASES.map((p,i)=>[p.id,tx(p),String(i+1)]),["day",t("day"),"⚑"],["guide",t("guide"),"?"],["quiz",t("quiz"),"✓"],["ref",t("ref"),"☰"]];
/* ---- static pages: each tool has its own URL; this script runs on all of them ---- */
const PG=Object.assign({key:"home",lang:"ar",root:"./"},window.CMEC_PAGE||{});
const PAGES={home:["","home"],checklist:["checklist/","dash"],"capacity-calculator":["capacity-calculator/","calc"],"raci-matrix":["raci-matrix/","raci"],"risk-assessment":["risk-assessment/","risk"],"evacuation-plan":["evacuation-plan/","evac"],"crowd-disasters":["crowd-disasters/","cases"],"event-day":["event-day/","day"],quiz:["quiz/","quiz"],about:["about/","about"]};
if(!PAGES[PG.key])PG.key="home";PG.tab=PAGES[PG.key][1];
const TAB_PAGE={};Object.entries(PAGES).forEach(([k,v])=>TAB_PAGE[v[1]]=k);
function pageURL(k,lang){lang=lang||(L?"en":"ar");return PG.root+(lang==="en"?"en/":"")+PAGES[k][0]}
function goTab(nt,hash){const pk=TAB_PAGE[nt];if(pk&&pk!==PG.key){location.href=pageURL(pk)+(hash||"");return true}return false}
function track(name,params){try{if(typeof gtag==="function")gtag("event",name,Object.assign({ui_location:tab===PG.tab?PG.key:PG.key+"/"+tab.replace(":","-")},params||{}))}catch(x){}}
let dayTracked=false,quizTracked=false,savedTracked=false,userActed=false,lastCap="",toolsOpen=["calc","raci","risk","evac"].includes(PG.tab);
function shell(){const h=document.documentElement;h.lang=L?"en":"ar";h.dir=L?"ltr":"rtl";h.dataset.theme=store.theme;
 $("#t-title").textContent=t("title");$("#homeTxt").textContent=t("home");$("#homeBtn").title=t("home");$("#homeLink").title=t("home");$("#t-sub").textContent=t("sub");$("#newEv").textContent=t("newEv");$("#langBtn").textContent=L?"ع":"EN";
 $("#eventSel").innerHTML=Object.values(store.events).map(e=>`<option value="${e.id}" ${e.id===store.current?"selected":""}>${esc(e.profile.name)}</option>`).join("");
 nav();$("#foot").innerHTML=`${esc(t("source"))}<br>${esc(t("credit"))} <a href="https://alioh.com" target="_blank" rel="noopener">alioh.com</a> · <a href="${pageURL("about")}">${esc(t("aboutN"))}</a>`;render()}
let openG=new Set((()=>{try{return JSON.parse(sessionStorage.getItem("cmec.og")||"[]")}catch(x){return[]}})());function saveOG(){try{sessionStorage.setItem("cmec.og",JSON.stringify([...openG]))}catch(x){}}
let refOpen=false,guideOpen=false,clOpen=false,clAuto=true;
function guideMenu(){return `<ul class="submenu">${PHASES.map((p,i)=>`<li><button data-guide="${p.id}-0">${i+1}. ${esc(tx(p))}</button></li>`).join("")}<li><button data-guide="sci-0">7. ${t("sciT")}</button></li><li><button data-tab="quiz" class="${tab==="quiz"?"on":""}">✓ ${t("quiz")}</button></li></ul>`}
function toolsMenu(){return `<ul class="submenu">${[["calc","hCap","▦"],["raci","raciN","⇄"],["risk","riskN","⚠"],["evac","evacN","🚪"]].map(([k,n,ic])=>`<li><button data-tab="${k}" class="${tab===k?"on":""}">${ic} ${t(n)}</button></li>`).join("")}</ul>`}
function refMenu(){return `<ul class="submenu"><li><button data-refsec="glossary">${t("glossary")}</button></li><li><button data-refsec="compare">${t("compare")}</button></li><li><button data-refsec="cases">${t("cases")}</button><ul class="submenu cases-sub">${Object.keys(LESSONS).map(k=>`<li><button data-case="${k}" class="${tab==="case:"+k?"on":""}">📌 ${esc(L?LESSONS[k].en:LESSONS[k].ar)}</button></li>`).join("")}</ul></li></ul>`}
function nav(){const s=stats(ev());
 const CL=["profile",...PHASES.map(p=>p.id),"day"],inCL=tab==="dash"||CL.includes(tab);if(inCL&&clAuto){clOpen=true;clAuto=false}
 const item=(k,n,ic,sub)=>{const per=s.per[k];const full=per&&per[0]===per[1];const isRef=k==="ref",isG=k==="guide",isD=k==="dash";
  const on=k===tab||(isRef&&(tab.startsWith("case:")||tab==="cases"))||(isG&&tab==="quiz")||(isD&&inCL&&!clOpen);const open=isRef?refOpen:isG?guideOpen:clOpen;
  const act=isRef?`data-reftoggle="1" aria-expanded="${refOpen}"`:isG?`data-gtoggle="1" aria-expanded="${guideOpen}"`:isD?`data-cltoggle="1" aria-expanded="${clOpen}"`:`data-tab="${k}"`;
  return `<li><button class="${on?"on":""}" ${/^p\d$/.test(k)?`style="--ph:var(--ph${k.slice(1)})"`:k==="day"?`style="--ph:var(--ph7)"`:""} ${act}><span class="num ${full?"full":""}">${full?"✓":ic}</span><span class="lbl">${esc(n)}${per?`<br><span class="pc">${per[0]}/${per[1]}</span>`:""}</span>${isRef||isG||isD?`<span class="caret ${open?"open":""}">▾</span>`:""}</button>${sub||""}</li>`};
 const nv=NAV(),get=k=>nv.find(x=>x[0]===k);
 const clSub=clOpen?`<ul class="submenu clsub"><li><button data-tab="dash" class="${tab==="dash"?"on":""}">◎ ${t("overview")}</button></li>${CL.map(k=>{const[kk,n,ic]=get(k);return item(kk,n,ic)}).join("")}</ul>`:"";
 $("#steps").innerHTML=nv.filter(x=>!CL.includes(x[0])&&x[0]!=="quiz").map(([k,n,ic])=>(k==="guide"||k==="dash"?"<hr>":"")+item(k,n,ic,k==="dash"?clSub:k==="ref"&&refOpen?refMenu():k==="guide"&&guideOpen?guideMenu():"")+(k==="dash"?`<li><button class="${["calc","raci","risk","evac"].includes(tab)&&!toolsOpen?"on":""}" data-tltoggle="1" aria-expanded="${toolsOpen}"><span class="num">🧰</span><span class="lbl">${esc(t("toolsM"))}</span><span class="caret ${toolsOpen?"open":""}">▾</span></button>${toolsOpen?toolsMenu():""}</li>`:"")).join("");
 const inRef=tab==="ref"||tab==="cases"||tab.startsWith("case:");$("#chips").innerHTML=[...NAV(),["calc",t("hCap"),"▦"],["raci",t("raciN"),"⇄"],["risk",t("riskN"),"⚠"],["evac",t("evacN"),"🚪"]].map(([k,n,ic])=>`<button class="${k===tab||(k==="ref"&&inRef)?"on":""}" ${/^p\d$/.test(k)?`style="--ph:var(--ph${k.slice(1)})"`:k==="day"?`style="--ph:var(--ph7)"`:""} data-tab="${k}">${/\d/.test(ic)?ic+". ":""}${esc(n)}</button>`).join("")+(tab==="guide"?PHASES.map((p,i)=>`<button class="sub" data-guide="${p.id}-0">${i+1}. ${esc(tx(p))}</button>`).join("")+`<button class="sub" data-guide="sci-0">7. ${esc(t("sciT"))}</button>`:"")+(inRef?Object.keys(LESSONS).map(k=>`<button class="sub ${tab==="case:"+k?"on":""}" data-case="${k}">📌 ${esc(L?LESSONS[k].en:LESSONS[k].ar)}</button>`).join(""):"");
 const on=$("#chips .on");if(on)on.scrollIntoView({inline:"center",block:"nearest"})}
function shareBtn(kind,label){return `<button class="btn share noprint" data-share="${kind}">⤴ ${label||t("share")}</button>`}
function render(){try{sessionStorage.setItem("cmec.view",JSON.stringify({k:PG.key,t:tab}))}catch(x){}document.body.classList.toggle("offpage",tab!==PG.tab);if(tab==="day"&&!dayTracked){dayTracked=true;track("event_day_mode_started")}const m=$("#main");const e=ev();
 if(tab==="calc"||tab==="raci"||tab==="risk"){const tl={calc:["capacity","p2"],raci:["raci","p1"],risk:["risks","p3"]}[tab];const names=tab==="risk"?["risks","chain"]:[tl[0]];m.innerHTML=toolPage(names,tl[1]);names.forEach(n=>{const h=document.getElementById("tool-"+n);if(h)h.innerHTML=TOOLS[n](e)});if(tab==="risk")drawChain(e);return}
 if(tab==="evac"){m.innerHTML=evacPage(e);return}
 if(tab==="cases"){m.innerHTML=casesSec(false);return}
 if(tab==="about"){m.innerHTML="";return}
 if(tab==="home")m.innerHTML=homePage();else if(tab==="events")m.innerHTML=eventsPage();else if(tab==="dash")m.innerHTML=dash(e);else if(tab==="profile")m.innerHTML=profile(e);else if(tab==="day")m.innerHTML=dayMode(e);else if(tab==="ref")m.innerHTML=reference();else if(tab==="guide")m.innerHTML=guidePage();else if(tab==="quiz")m.innerHTML=quizPage();else if(tab.startsWith("case:"))m.innerHTML=casePage(tab.slice(5));
 else{const ph=PHASES.find(p=>p.id===tab);m.innerHTML=phase(e,ph);ph.tools.forEach(tl=>{const host=document.getElementById("tool-"+tl);if(host)host.innerHTML=TOOLS[tl](e)})}
 if(tab==="p3")drawChain(e)}

/* ================= dashboard ================= */
function dash(e){const s=stats(e);const pct=s.tot?Math.round(s.done*100/s.tot):0;const ready=s.cd===s.ct;const c=calc(e.capacity);
 return `<section class="card"><div class="card-h"><div><div class="eyebrow">${t("dash")}</div><h2>${esc(e.profile.name)}</h2>
 <div class="muted small">${[e.profile.venue,e.profile.date&&e.profile.date.replace("T"," ")].filter(Boolean).map(esc).join(" · ")}</div></div>
 <div class="row">${shareBtn("brief",t("shareBrief"))}${shareBtn("full",t("shareFull"))}</div></div>
 <div class="banner ${ready?"lvl-green":"lvl-red"}"><b>${ready?"✓ "+t("ready"):"⚠ "+t("notReady")}</b>${ready?"":` — ${s.ct-s.cd} ${t("openCrit")}`}</div>
 <div class="grid" style="margin-top:12px"><div class="kpi"><span class="k">${t("overall")}</span><b>${pct}%</b><div class="bar"><i style="width:${pct}%"></i></div></div>
 <div class="kpi"><span class="k">${t("crit")}</span><b><bdi dir="ltr">${s.cd} / ${s.ct}</bdi></b><div class="bar redb"><i style="width:${s.ct?s.cd*100/s.ct:0}%"></i></div></div>
 <div class="kpi hero"><span class="k">${t("approved")}</span><b>${fmt(c.approved)}</b><span class="small">${c.gov?t("governing")+": "+t(c.gov):""}</span></div></div>
 <p class="small muted" style="margin:10px 0 0">${t("needOwner")}</p></section>
 <section class="card"><h3 style="margin-top:0">${t("dash")}</h3>${PHASES.map((p,i)=>{const[a,b]=s.per[p.id];const pc=b?Math.round(a*100/b):0;
 return `<div class="phrow" style="margin:12px 0;--ph:var(--ph${i+1})"><div class="row" style="justify-content:space-between"><a href="#" data-tab="${p.id}">${i+1}. ${esc(tx(p))}</a><span class="small muted"><bdi dir="ltr">${a}/${b} · ${pc}%</bdi></span></div><div class="bar ${pc===100?"okb":""}"><i style="width:${pc}%"></i></div></div>`}).join("")}</section>
 ${s.open.length?`<section class="card"><h3 style="margin-top:0">${t("openCrit")} (${s.open.length})</h3><ul style="margin:0;padding-inline-start:20px">${s.open.map(([pid,it])=>`<li style="margin:6px 0"><a href="#" data-tab="${pid}" data-jump="${it[0]}">${esc(L?it[2]:it[1])}</a></li>`).join("")}</ul></section>`:""}
 <section class="card noprint"><h3 style="margin-top:0">${t("tools")}</h3><div class="row"><button class="btn" data-act="print">${t("print")}</button><button class="btn" data-act="export">${t("exp")}</button>
 <button class="btn" data-tab="events">▤ ${t("events")}</button><button class="btn" data-act="csv">${t("csv")}</button>
 <button class="btn" data-act="dup">${t("dup")}</button><button class="btn danger" data-act="del">${t("del")}</button></div></section>`}

/* ================= profile ================= */
function profile(e){const p=e.profile;const f=(k,lab,type="text")=>`<label class="f">${t(lab)}<input type="${type}" data-prof="${k}" value="${esc(p[k])}"></label>`;
 const s=(k,lab,opts)=>`<label class="f">${t(lab)}<select data-prof="${k}">${opts.map((o,i)=>`<option value="${i}" ${+p[k]===i?"selected":""}>${o}</option>`).join("")}</select></label>`;
 return `<section class="card"><div class="card-h"><h2>${t("profile")}</h2>${shareBtn("brief",t("shareBrief"))}</div><div class="grid">${f("name","name")}${s("type","type",UI.types[L])}${f("date","date","datetime-local")}${f("venue","venue")}${f("expected","expected","number")}
 ${s("rival","rival",[t("no"),t("yes")])}${f("langs","langs")}${s("risk","risk",UI.levels[L])}${f("manager","manager")}</div></section>
 <section class="card banner lvl-green" style="display:block">${t("golden")}</section>${nextPrev()}`}
function nextPrev(){const ks=NAV().map(x=>x[0]);const i=ks.indexOf(tab);const p=ks[i-1],n=ks[i+1];const nm=k=>NAV().find(x=>x[0]===k)[1];
 return `<div class="nextprev noprint">${p?`<button class="btn navb" data-tab="${p}">${L?"←":"→"} ${esc(nm(p))}</button>`:"<span></span>"}${n?`<button class="btn navb" data-tab="${n}">${esc(nm(n))} ${L?"→":"←"}</button>`:""}</div>`}

/* ================= phase ================= */
function phase(e,ph,only){const s=stats(e);const[a,b]=s.per[ph.id];const idx=PHASES.indexOf(ph)+1;
 return `<section class="card phcard" style="--ph:var(--ph${PHASES.indexOf(ph)+1})"><div class="card-h"><div><div class="eyebrow">${t("when")}: ${esc(L?ph.whenEn:ph.whenAr)}</div><h2>${idx}. ${esc(tx(ph))}</h2></div>${shareBtn("phase:"+ph.id,t("phaseSum"))}</div>
 <p style="margin:0 0 10px"><b>${t("goal")}:</b> ${esc(L?ph.goalEn:ph.goalAr)}</p>
 <div class="row" style="justify-content:space-between"><span class="small muted">${a}/${b}</span></div><div class="bar ${a===b?"okb":""}"><i style="width:${b?a*100/b:0}%"></i></div>
 <div class="row grpctl noprint"><button class="btn sm2" data-grpall="1">▾ ${t("expandAll")}</button><button class="btn sm2" data-grpall="0">▴ ${t("collapseAll")}</button></div>
${ph.groups.map((g,gi)=>{if(only&&!only.includes(gi))return"";const gk=ph.id+"-"+gi,n=g.items.filter(it=>{const x=e.items[it[0]]||{};return x.done&&(x.owner||"").trim()}).length;
  return `<details class="grp" data-gk="${gk}" ${openG.has(gk)?"open":""}><summary><span>${QUIZ_HOT.includes(gk)?`<span class="star" title="${t("hot")}">⭐</span> `:""}${esc(tx(g))}</span><span class="pill ${n===g.items.length?"lvl-green":"oos"}">${n}/${g.items.length}</span></summary><div class="items">${g.items.map(it=>itemRow(e,it)).join("")}</div></details>`}).join("")}
 ${only?"":ph.tools.map(tl=>`<div class="tool" id="tool-${tl}"></div>`).join("")}</section>${only?"":nextPrev()}`}
function toolPage(names,phId){const i=PHASES.findIndex(p=>p.id===phId);return `<section class="card phcard" style="--ph:var(--ph${i+1})">${names.map(n=>`<div class="tool" id="tool-${n}"></div>`).join("")}<p class="small muted noprint" style="margin:14px 0 0">${t("partOf")} <a href="#" data-tab="${phId}">${i+1}. ${esc(tx(PHASES[i]))}</a></p></section>`}
function evacPage(e){const c=calc(e.capacity);return `<section class="card phcard" style="--ph:var(--ph3)"><h2 style="margin-top:0">🚪 ${t("evacT")}</h2><div class="grid"><div class="kpi hero"><span class="k">${t("emerg")}</span><b>${fmt(c.emerg)}</b></div><div class="kpi"><span class="k">${t("flowMin")}</span><b>${fmt(c.flow)}</b></div><div class="kpi"><span class="k">${t("evac")}</span><b>${fmt(parseFloat(e.capacity.evac)||0)}</b></div></div><p class="small muted" style="margin:10px 0 0">${t("evacNote")} <a href="${pageURL("capacity-calculator")}" data-tab="calc">${t("hCap")}</a></p></section>`+phase(e,PHASES[2],[2,3])}
const ITEM_G={};PHASES.forEach(p=>p.groups.forEach((g,gi)=>g.items.forEach(it=>ITEM_G[it[0]]=p.id+"-"+gi)));
function itemRow(e,it){const s=e.items[it[0]]||{};const done=s.done&&(s.owner||"").trim();const les=it[5]&&LESSONS[it[5]];
 return `<div class="item ${done?"done":""} ${it[3]&&!done?"critItem":""}" id="it-${it[0]}"><input type="checkbox" aria-label="done" data-item="${it[0]}" data-k="done" ${s.done?"checked":""}>
 <div><div class="txt">${esc(L?it[2]:it[1])} ${it[3]?`<span class="pill crit">⚠ ${t("crit")}</span>`:""} ${it[4]?`<span class="pill oos">${t("oos")}</span>`:""}</div>
 ${s.done&&!done?`<div class="small" style="color:var(--red)">${t("needOwner")}</div>`:""}
 <div class="meta"><input placeholder="${t("owner")}" aria-label="${t("owner")}" data-item="${it[0]}" data-k="owner" value="${esc(s.owner)}"><input type="date" aria-label="${t("due")}" data-item="${it[0]}" data-k="due" value="${esc(s.due)}"><input placeholder="${t("note")}" aria-label="${t("note")}" data-item="${it[0]}" data-k="note" value="${esc(s.note)}"></div>
 <div class="itlinks noprint"><button class="lbadge gbadge" data-guide="${ITEM_G[it[0]]}">؟ ${t("explain")}</button>${les?`<button class="lbadge " data-case="${it[5]}" title="${t("readCase")}">📌 ${esc(L?les.en:les.ar)}</button>`:""}</div></div></div>`}

/* ================= tools ================= */
const TOOLS={};
const toolHead=(icon,title,kind)=>`<div class="card-h"><h3>${icon} ${title}</h3>${shareBtn(kind)}</div>`;
TOOLS.capacity=e=>{const c=e.capacity,r=calc(c);const inp=(k,lab,step="any")=>`<label class="f">${t(lab)}<input type="number" inputmode="decimal" step="${step}" min="0" data-cap="${k}" value="${esc(c[k])}"></label>`;
 const tot=c.exits.reduce((s,x)=>s+(parseFloat(x.count)||0),0);
 const cell=(k,v)=>`<div class="kpi ${r.gov===k?"gov":""}"><span class="k">${t(k)}</span><b>${fmt(v)}</b></div>`;
 return toolHead("🧮",t("capT"),"capacity")+`<div class="grid">${inp("built","built")}${inp("oos","oosSeats")}${inp("S","sF")}${inp("P","pF")}${inp("gates","gates")}${inp("rate","gateRate")}${inp("evac","evac")}${inp("sold","sold")}</div>
 <h3>${t("exits")}</h3><table class="stack"><tr class="hd"><th>${t("cnt")}</th><th>${t("width")}</th><th>${t("etype")}</th><th></th></tr>
 ${c.exits.map((x,i)=>`<tr><td data-l="${t("cnt")}"><input type="number" inputmode="numeric" min="0" data-exit="${i}" data-k="count" value="${esc(x.count)}"></td><td data-l="${t("width")}"><input type="number" inputmode="decimal" min="0" step="0.1" data-exit="${i}" data-k="width" value="${esc(x.width)}"></td>
 <td data-l="${t("etype")}"><select data-exit="${i}" data-k="type"><option value="66" ${+x.type===66?"selected":""}>${t("stairs")}</option><option value="82" ${+x.type===82?"selected":""}>${t("level")}</option></select></td><td class="act"><button class="btn x" data-delexit="${i}" aria-label="${t("del1")}">✕</button></td></tr>`).join("")}</table>
 <button class="btn" data-act="addExit" style="margin-top:8px">${t("addExit")}</button>
 ${(+c.rate>660)?`<div class="banner lvl-orange" style="margin-top:8px">${t("rateCap")}</div>`:""}${tot===1?`<div class="banner lvl-red" style="margin-top:8px">${t("single")}</div>`:""}
 <div class="grid" style="margin-top:14px">${cell("hold",r.hold)}${cell("entry",r.entry)}${cell("exitC",r.exit)}${cell("emerg",r.emerg)}
 <div class="kpi hero"><span class="k">${t("approved")}</span><b>${fmt(r.approved)}</b><span class="small">${t("governing")}: ${r.gov?t(r.gov):"—"}</span></div></div>
 ${(+c.sold>0&&r.approved&&+c.sold>r.approved)?`<div class="banner lvl-red" style="margin-top:8px">${t("overSold")} (${fmt(c.sold)} > ${fmt(r.approved)})</div>`:""}
 ${r.entry&&r.approved?`<p class="small">${t("fill")}: <b>${(r.approved/r.entry).toFixed(2)}</b> ${t("hours")}</p>`:""}
 <details class="why"><summary>${t("steps")}</summary><ol class="small">${capSteps(c,r).map(s=>`<li>${esc(s)}</li>`).join("")}</ol></details>`};
function capSteps(c,r){return[`${t("hold")} = (${fmt(c.built)} − ${fmt(c.oos||0)}) × ${c.S} × ${c.P} = ${fmt(r.hold)}`,`${t("entry")} = ${fmt(c.gates)} × ${r.rate} = ${fmt(r.entry)}`,
 `${t("exitC")} = Σ(${t("width")} × ${t("cnt")} × 66/82) × 8 = ${fmt(r.flow)} × 8 = ${fmt(r.exit)}`,`${t("emerg")} = ${fmt(r.flow)} × ${c.evac} = ${fmt(r.emerg)}`,`${t("approved")} = min = ${fmt(r.approved)} (${r.gov?t(r.gov):"—"})`]}
TOOLS.risks=e=>{const rs=e.risks;const cats=Object.keys(UI.cats);const covered=new Set(rs.map(r=>r.cat));const cov=Math.round(covered.size*100/cats.length);
 const miss=rs.filter(r=>["red","orange"].includes(prio(r.P*r.I))&&(!r.prev.trim()||!r.corr.trim()||!r.owner.trim()));
 const heat=[];for(let p=5;p>=1;p--){heat.push(`<div class="ax">${p}</div>`);for(let i=1;i<=5;i++){const ids=rs.map((r,k)=>(+r.P===p&&+r.I===i)?k+1:null).filter(Boolean);heat.push(`<div class="lvl-${prio(p*i)}" title="${p}×${i}=${p*i}">${ids.join(",")||""}</div>`)}}
 heat.push(`<div class="ax"></div>`);for(let i=1;i<=5;i++)heat.push(`<div class="ax">${i}</div>`);
 const num=(r,k,f)=>`<select data-risk="${k}" data-k="${f}">${[1,2,3,4,5].map(v=>`<option ${+r[f]===v?"selected":""}>${v}</option>`).join("")}</select>`;
 return toolHead("⚠️",t("riskT"),"risks")+`<p class="small" style="margin-top:0">${t("score")} = ${t("P")} × ${t("I")} &nbsp; <span class="pill lvl-red">15–25</span> <span class="pill lvl-orange">10–14</span> <span class="pill lvl-yellow">5–9</span> <span class="pill lvl-green">1–4</span></p>
 <div class="scroll"><table class="stack"><tr class="hd"><th>#</th><th>${t("rName")}</th><th>${t("cat")}</th><th>${t("cons")}</th><th>${t("P")}</th><th>${t("I")}</th><th>${t("score")}</th><th>${t("prev2")}</th><th>${t("corr")}</th><th>${t("owner")}</th><th></th></tr>
 ${rs.map((r,k)=>{const sc=r.P*r.I,pv=prio(sc);
 return `<tr><td data-l="#"><b>${k+1}</b></td><td data-l="${t("rName")}"><input data-risk="${k}" data-k="${L?"en":"ar"}" value="${esc(tx(r))}" style="min-width:170px"></td><td data-l="${t("cat")}"><select data-risk="${k}" data-k="cat">${cats.map(c=>`<option value="${c}" ${r.cat===c?"selected":""}>${UI.cats[c][L]}</option>`).join("")}</select></td>
 <td data-l="${t("cons")}"><input data-risk="${k}" data-k="${L?"cEn":"cAr"}" value="${esc(L?(r.cEn||r.cAr):(r.cAr||r.cEn))}" style="min-width:170px"></td><td data-l="${t("P")}">${num(r,k,"P")}</td><td data-l="${t("I")}">${num(r,k,"I")}</td><td data-l="${t("score")}"><span class="pill lvl-${pv}">${sc} · ${UI.pr[pv][L]}</span></td>
 <td data-l="${t("prev2")}"><input data-risk="${k}" data-k="prev" value="${esc(r.prev)}" style="min-width:140px"></td><td data-l="${t("corr")}"><input data-risk="${k}" data-k="corr" value="${esc(r.corr)}" style="min-width:140px"></td><td data-l="${t("owner")}"><input data-risk="${k}" data-k="owner" value="${esc(r.owner)}" style="min-width:110px"></td>
 <td class="act"><button class="btn x" data-delrisk="${k}" aria-label="${t("del1")}">✕</button></td></tr>`}).join("")}</table></div>
 <button class="btn" data-act="addRisk" style="margin-top:8px">${t("addRisk")}</button>
 <div class="row" style="margin-top:14px;align-items:flex-start;gap:24px"><div><div class="small muted" style="margin-bottom:4px">${t("P")} ↑ · ${t("I")} →</div><div class="heat">${heat.join("")}</div></div>
 <div style="flex:1;min-width:220px"><p>${t("coverage")}: <b>${cov}%</b> ${cov>=90?"✓":"⚠"}</p>${miss.length?`<div class="banner lvl-orange">${t("missingCtl")}: ${miss.map(r=>rs.indexOf(r)+1).join(", ")}</div>`:""}</div></div>`};
TOOLS.chain=e=>{const c=e.chain;const sug=suggestLev(c);const lev=c.leverage||(sug&&sug.id)||"";
 return toolHead("🔗",t("chainT"),"chain")+`<p class="small muted" style="margin-top:0">${t("ask")}</p><div class="scroll" style="background:var(--surface);border-radius:12px;border:1px solid var(--line)"><svg id="chainSvg" role="img" aria-label="${t("chainT")}" width="100%"></svg></div>
 <h3>${t("node")}</h3><table class="stack"><tr class="hd"><th>${t("node")}</th><th>${t("leadsTo")}</th><th>${t("inScope")}</th><th></th></tr>
 ${c.nodes.map((n,k)=>`<tr><td data-l="${t("node")}"><input data-node="${k}" data-k="${L?"en":"ar"}" value="${esc(tx(n))}"></td>
 <td data-l="${t("leadsTo")}"><select multiple size="3" data-node="${k}" data-k="to">${c.nodes.filter(x=>x.id!==n.id).map(x=>`<option value="${x.id}" ${n.to.includes(x.id)?"selected":""}>${esc(tx(x))}</option>`).join("")}</select></td>
 <td data-l="${t("inScope")}"><select data-node="${k}" data-k="scope"><option value="1" ${n.scope?"selected":""}>${t("yes")}</option><option value="0" ${!n.scope?"selected":""}>${t("no")}</option></select></td><td class="act"><button class="btn x" data-delnode="${k}">✕</button></td></tr>`).join("")}</table>
 <button class="btn" data-act="addNode" style="margin-top:8px">${t("addNode")}</button>
 <h3>${t("loops")}</h3><table class="stack"><tr class="hd"><th>${t("loopName")}</th><th>${t("loopNodes")}</th><th></th></tr>${c.loops.map((l,k)=>`<tr><td data-l="${t("loopName")}"><input data-loop="${k}" data-k="${L?"en":"ar"}" value="${esc(tx(l))}"></td>
 <td data-l="${t("loopNodes")}"><select multiple size="3" data-loop="${k}" data-k="ids">${c.nodes.map(x=>`<option value="${x.id}" ${l.ids.includes(x.id)?"selected":""}>${esc(tx(x))}</option>`).join("")}</select></td><td class="act"><button class="btn x" data-delloop="${k}">✕</button></td></tr>`).join("")}</table>
 <button class="btn" data-act="addLoop" style="margin-top:8px">${t("addLoop")}</button>
 <div class="grid" style="margin-top:14px"><div class="kpi"><span class="k">${t("suggest")}</span><b style="font-size:16px">${sug?esc(tx(sug)):"—"}</b></div>
 <label class="f">${t("chosen")}<select data-chain="leverage"><option value="">—</option>${c.nodes.map(x=>`<option value="${x.id}" ${lev===x.id?"selected":""}>${esc(tx(x))}</option>`).join("")}</select></label></div>
 <label class="f" style="margin-top:10px">${t("sols")}<textarea data-chain="solutions">${esc(c.solutions)}</textarea></label>`};
function chainSVG(e,Wpx,colors){const c=e.chain;const lev=c.leverage||(suggestLev(c)||{}).id;
 const depth={};const roots=c.nodes.filter(n=>!c.nodes.some(m=>m.to.includes(n.id)));const q=(roots.length?roots:c.nodes.slice(0,1)).map(n=>[n.id,0]);
 let g=0;while(q.length&&g++<800){const[id,d]=q.shift();if(depth[id]!==undefined&&depth[id]>=d)continue;depth[id]=d;const n=c.nodes.find(x=>x.id===id);if(n&&d<20)n.to.forEach(x=>q.push([x,d+1]))}
 c.nodes.forEach(n=>{if(depth[n.id]===undefined)depth[n.id]=0});const layers={};c.nodes.forEach(n=>(layers[depth[n.id]]=layers[depth[n.id]]||[]).push(n));
 const W=Math.max(320,Wpx),maxPer=Math.max(1,...Object.values(layers).map(a=>a.length));const bw=Math.min(260,W/(maxPer+1)-16),bh=48,gy=34;const nl=Object.keys(layers).length;const H=nl*(bh+gy)+16;const pos={};
 Object.entries(layers).forEach(([d,arr])=>arr.forEach((n,i)=>{pos[n.id]={x:(W/(arr.length+1))*(i+1),y:10+d*(bh+gy)}}));
 const {ink,line,acc,card}=colors;const fs=bw<150?11:12.5;
 let o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${line}"/></marker></defs>`;
 c.nodes.forEach(n=>n.to.forEach(tid=>{const a=pos[n.id],b=pos[tid];if(!a||!b)return;o+=`<path d="M${a.x} ${a.y+bh} C ${a.x} ${a.y+bh+gy/2}, ${b.x} ${b.y-gy/2}, ${b.x} ${b.y-2}" fill="none" stroke="${line}" stroke-width="1.4" marker-end="url(#ar)"/>`}));
 const wrap=(s,max)=>{const w=s.split(" ");const out=[""];w.forEach(x=>{if((out[out.length-1]+" "+x).trim().length>max&&out[out.length-1])out.push(x);else out[out.length-1]=(out[out.length-1]+" "+x).trim()});return out.slice(0,2)};
 const maxc=Math.max(10,Math.floor(bw/(fs*0.55)));
 c.nodes.forEach(n=>{const p=pos[n.id];const isL=n.id===lev;const lines=wrap(tx(n)||"…",maxc);
  o+=`<g><rect x="${p.x-bw/2}" y="${p.y}" width="${bw}" height="${bh}" rx="10" fill="${isL?acc:card}" fill-opacity="${isL?0.16:1}" stroke="${isL?acc:line}" stroke-width="${isL?2.5:1.2}"/>`;
  lines.forEach((ln,i)=>{o+=`<text x="${p.x}" y="${p.y+bh/2+5+(i-(lines.length-1)/2)*15}" text-anchor="middle" font-size="${fs}" font-family="IBM Plex Sans Arabic, Tahoma, sans-serif" fill="${ink}" font-weight="${isL?700:500}">${esc(ln)}</text>`});o+=`</g>`});
 return {svg:o+"</svg>",W,H}}
function drawChain(e){const svg=document.getElementById("chainSvg");if(!svg)return;const cs=getComputedStyle(document.documentElement);
 const r=chainSVG(e,svg.parentNode.clientWidth-4,{ink:cs.getPropertyValue("--ink").trim(),line:cs.getPropertyValue("--muted").trim(),acc:cs.getPropertyValue("--primary2").trim(),card:cs.getPropertyValue("--surface").trim()});
 svg.outerHTML=r.svg.replace("<svg ",`<svg id="chainSvg" role="img" aria-label="${esc(t("chainT"))}" `)}
TOOLS.raci=e=>{const r=e.raci;let E=0,W=0;const checks=r.rows.map(x=>{const k=raciCheck(x);E+=k.errs.length;W+=k.warns.length;return k});
 const opts=["","R","A","C","I","A+R"];
 return toolHead("🧩",t("raciT"),"raci")+`<p class="small" style="margin-top:0"><b>R</b> ${L?"Responsible":"المنفّذ"} · <b>A</b> ${L?"Accountable (one only)":"مالك القرار (واحد فقط)"} · <b>C</b> ${L?"Consulted before":"يُستشار قبل"} · <b>I</b> ${L?"Informed after":"يُبلَّغ بعد"}</p>
 <div class="banner ${E?"lvl-red":W?"lvl-orange":"lvl-green"}">${E||W?`${E} ${t("errors")} · ${W} ${t("warnings")}`:"✓ "+t("okRaci")}</div>
 <div class="scroll" style="margin-top:10px"><table class="raci"><tr><th>${t("decision")}</th>${r.parties.map((p,j)=>`<th><div class="pth"><input data-party="${j}" value="${esc(tx(p))}" aria-label="party" style="min-width:128px">${r.parties.length>1?`<button class="btn x pdel" data-delparty="${j}" title="${t("delParty")}" aria-label="${t("delParty")}">✕</button>`:""}</div></th>`).join("")}<th></th></tr>
 ${r.rows.map((row,i)=>`<tr><td><input data-rrow="${i}" value="${esc(tx(row))}">${[...checks[i].errs.map(x=>`<div class="small" style="color:var(--red)">${x}</div>`),...checks[i].warns.map(x=>`<div class="small" style="color:var(--orange)">${x}</div>`)].join("")}</td>
 ${row.cells.map((v,j)=>`<td><select data-cell="${i},${j}" data-v="${v}" aria-label="RACI">${opts.map(o=>`<option ${o===v?"selected":""}>${o}</option>`).join("")}</select></td>`).join("")}<td><button class="btn x" data-delrow="${i}">✕</button></td></tr>`).join("")}</table></div>
 <div class="row" style="margin-top:8px"><button class="btn" data-act="addRow">${t("addRow")}</button><button class="btn" data-act="addParty">${t("addParty")}</button></div>
 <h4 style="margin:16px 0 4px">📞 ${t("contacts")}</h4><p class="small muted" style="margin:0 0 8px">${t("cHint")}</p>
 <div class="scroll"><table class="stack"><tr class="hd"><th>${L?"Agency":"الجهة"}</th><th>${t("person")}</th><th>${t("phone")}</th><th></th></tr>
 ${r.parties.map((p,j)=>`<tr><td data-l="${L?"Agency":"الجهة"}"><b data-pname="${j}">${esc(tx(p))}</b></td><td data-l="${t("person")}"><input data-pc="${j}" data-k="person" value="${esc(p.person||"")}"></td><td data-l="${t("phone")}"><input type="tel" dir="ltr" inputmode="tel" placeholder="05xxxxxxxx" data-pc="${j}" data-k="phone" value="${esc(p.phone||"")}"></td><td class="qc-btns">${p.phone?contactBtns(p):""}</td></tr>`).join("")}</table></div>`};
TOOLS.review=e=>{const rv=e.review;const wd=(d)=>{const ed=e.profile.date?new Date(e.profile.date):null;if(!ed||!d)return 0;let n=0;const x=new Date(ed);x.setHours(0,0,0,0);const end=new Date(d);while(x<end){x.setDate(x.getDate()+1);const w=x.getDay();if(w!==5&&w!==6)n++}return n};
 const f=(i,k)=>`<input data-les="${i}" data-k="${k}" value="${esc(rv.lessons[i][k])}">`;
 return toolHead("📘",t("reviewT"),"review")+`${rv.lessons.length<5?`<div class="banner lvl-orange">${t("min5")} (${rv.lessons.length}/5)</div>`:""}
 <div class="scroll" style="margin-top:8px"><table class="stack"><tr class="hd"><th>${t("lesson")}</th><th>${t("root")}</th><th>${t("action")}</th><th>${t("owner")}</th><th>${t("kpi")}</th><th>${t("due")}</th><th></th></tr>
 ${rv.lessons.map((l,i)=>`<tr><td data-l="${t("lesson")}">${f(i,"lesson")}</td><td data-l="${t("root")}">${f(i,"root")}</td><td data-l="${t("action")}">${f(i,"action")}</td><td data-l="${t("owner")}">${f(i,"owner")}</td><td data-l="${t("kpi")}">${f(i,"kpi")}</td>
 <td data-l="${t("due")}"><input type="date" data-les="${i}" data-k="due" value="${esc(l.due)}">${wd(l.due)>10?`<div class="small" style="color:var(--red)">${t("dueWarn")}</div>`:""}</td><td class="act"><button class="btn x" data-delles="${i}">✕</button></td></tr>`).join("")}</table></div>
 <button class="btn" data-act="addLesson" style="margin-top:8px">${t("addLesson")}</button>
 <h3>📊 ${t("kpiT")}</h3><table class="stack"><tr class="hd"><th>${t("dim")}</th><th>${t("kpi")}</th><th>${t("target")}</th><th>${t("actual")}</th><th>${t("owner")}</th><th></th></tr>
 ${rv.kpis.map((k,i)=>`<tr><td data-l="${t("dim")}"><select data-kpi="${i}" data-k="dim">${UI.dims[L].map((d,j)=>`<option value="${j}" ${+k.dim===j?"selected":""}>${d}</option>`).join("")}</select></td>
 ${["name","target","actual","owner"].map(x=>`<td data-l="${t(x==="name"?"kpi":x)}"><input data-kpi="${i}" data-k="${x}" value="${esc(k[x])}"></td>`).join("")}<td class="act"><button class="btn x" data-delkpi="${i}">✕</button></td></tr>`).join("")}</table>
 <button class="btn" data-act="addKpi" style="margin-top:8px">${t("addKpi")}</button>`};
TOOLS.day=()=>`<div class="row"><button class="btn big pri" data-tab="day" style="background:var(--ph7);border-color:var(--ph7)">⚑ ${t("day")}</button>${shareBtn("day")}</div>`;

/* ================= day mode ================= */
let timerInt=null,draft=null;
function waNum(p){let d=String(p||"").replace(/[^\d+]/g,"");if(d.startsWith("+"))d=d.slice(1);else if(d.startsWith("00"))d=d.slice(2);else if(/^05\d{8}$/.test(d))d="966"+d.slice(1);else if(/^5\d{8}$/.test(d))d="966"+d;return d}
function telNum(p){return String(p||"").replace(/[^\d+]/g,"")}
function contactBtns(p){if(!p||!(p.phone||"").trim())return `<button class="btn sm2 ghost" data-tab="raci">＋ ${t("addPhone")}</button>`;
 return `<a class="btn sm2 callb" href="tel:${esc(telNum(p.phone))}">📞 ${t("call")}</a><a class="btn sm2 wa" href="https://wa.me/${esc(waNum(p.phone))}" target="_blank" rel="noopener">WhatsApp</a>`}
function partyLabel(p){return `<b>${esc(tx(p))}</b>${p.person?` <span class="muted">· ${esc(p.person)}</span>`:""}${p.phone?` <bdi dir="ltr" class="small muted">${esc(p.phone)}</bdi>`:""}`}
function quickContact(e){const r=e.raci;
 const rows=r.rows.map(row=>{const owners=[];row.cells.forEach((v,j)=>{if(v==="A"||v==="A+R")owners.unshift([v,r.parties[j]]);else if(v==="R")owners.push([v,r.parties[j]])});
  return `<div class="qc-row"><div class="qc-dec">${esc(tx(row))}</div>${owners.length?owners.map(([v,p])=>`<div class="qc-p"><span class="pill ${v.startsWith("A")?"crit":"oos"}">${v}</span> ${partyLabel(p)}<span class="qc-btns">${contactBtns(p)}</span></div>`).join(""):`<div class="small muted">—</div>`}</div>`}).join("");
 return `<section class="card qc"><h3 style="margin-top:0">📞 ${t("qc")}</h3><p class="small muted" style="margin-top:0">${t("qcHint")}</p>${rows}
 <details class="why"><summary>${t("allParties")} (${r.parties.length})</summary>${r.parties.map(p=>`<div class="qc-p">${partyLabel(p)}<span class="qc-btns">${contactBtns(p)}</span></div>`).join("")}</details></section>`}
function dayMode(e){const d=e.day;const cols=["green","yellow","orange","red"];
 return `<section class="card phcard" style="--ph:var(--ph7)"><div class="card-h"><h2>⚑ ${t("day")}</h2>${shareBtn("day")}</div><div class="eyebrow">${t("owns")}</div>
 <div class="owner-card ${d.incident?"lvl-red":"lvl-green"}" style="margin-top:6px">${d.incident?t("incident")+" ("+new Date(d.incident).toLocaleTimeString()+")":t("normal")}</div>
 <div class="row" style="margin-top:10px"><button class="btn big ${d.incident?"":"pri"}" data-act="incident">${d.incident?t("endInc"):"⚠ "+t("declare")}</button></div></section>
 ${quickContact(e)}
 <section class="card"><h3 style="margin-top:0">${t("alert")}</h3><div class="alerts">${cols.map((c,i)=>`<button class="lvl-${c} ${d.alert===i?"on":""}" data-alert="${i}">${UI.alertsTxt[L][i].split(":")[0]}</button>`).join("")}</div>
 <p style="margin-bottom:0"><b>${UI.alertsTxt[L][d.alert]}</b></p></section>
 <section class="card"><h3 style="margin-top:0">${t("signs")}</h3><input id="obsZone" placeholder="${t("zone")}" style="max-width:260px;margin-bottom:10px">
 <div class="signs">${BEHAVIOUR_SIGNS.map((s,i)=>`<button class="btn" data-sign="${i}">${esc(s[L])}</button>`).join("")}</div>
 ${d.obs.length?`<h3>${t("obsLog")}</h3><table>${d.obs.slice().reverse().slice(0,30).map(o=>`<tr><td class="small muted" style="white-space:nowrap">${new Date(o.t).toLocaleTimeString()}</td><td>${esc(BEHAVIOUR_SIGNS[o.s][L])}</td><td>${esc(o.z)}</td></tr>`).join("")}</table>`:""}</section>
 <section class="card"><h3 style="margin-top:0">${t("dlog")}</h3><p class="small muted">${t("ooda")}</p>
 ${draft?`<div class="tool"><div class="timer" id="timer">05:00</div><div class="grid"><label class="f">${t("situation")}<textarea id="dS">${esc(draft.s)}</textarea></label><label class="f">${t("options")}<textarea id="dO">${esc(draft.o)}</textarea></label>
 <label class="f">${t("decisionTxt")}<textarea id="dD">${esc(draft.d)}</textarea></label><label class="f">${t("owner")}<input id="dW" value="${esc(draft.w)}"></label></div>
 <label class="row" style="margin-top:8px"><input type="checkbox" id="dI" style="width:auto;min-height:0" ${draft.i?"checked":""}> ${t("toICS")}</label>
 <div class="row" style="margin-top:10px"><button class="btn pri" data-act="saveDec">${t("save")}</button><button class="btn" data-act="cancelDec">${t("cancel")}</button></div></div>`
 :`<button class="btn big pri" data-act="newDec">⏱ ${t("newDec")}</button>`}
 ${d.decisions.length?`<table class="stack" style="margin-top:12px"><tr class="hd"><th>${t("time")}</th><th>${t("situation")}</th><th>${t("options")}</th><th>${t("decisionTxt")}</th><th>${t("owner")}</th><th>ICS</th></tr>
 ${d.decisions.slice().reverse().map(x=>{const sec=Math.round((x.end-x.start)/1000);return `<tr><td data-l="${t("time")}" class="small">${new Date(x.start).toLocaleTimeString()} · <span class="${sec>300?"late":""}">${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")} ${sec>300?t("late"):t("onTime")}</span></td><td data-l="${t("situation")}">${esc(x.s)}</td><td data-l="${t("options")}">${esc(x.o)}</td><td data-l="${t("decisionTxt")}">${esc(x.d)}</td><td data-l="${t("owner")}">${esc(x.w)}</td><td data-l="ICS">${x.i?"✔":"—"}</td></tr>`}).join("")}</table>`:""}</section>
 <section class="card"><h3 style="margin-top:0">${t("msgs")}</h3>${MESSAGES.map((m,i)=>`<div style="margin-bottom:12px"><b>${esc(m[L])}</b><div class="lesson">${esc(m[2+L])}</div><div class="row small" style="margin-top:6px"><button class="btn" data-copy="${i}">${t("copy")}</button>${L?"":`<button class="btn" data-copyen="${i}">${t("copy")} EN</button>`}<button class="btn wa" data-wamsg="${i}">${t("wa")}</button></div></div>`).join("")}</section>${nextPrev()}`}
function tick(){const el=document.getElementById("timer");if(!el||!draft)return;const left=300-Math.floor((Date.now()-draft.start)/1000);const a=Math.abs(left);el.textContent=(left<0?"+":"")+String(Math.floor(a/60)).padStart(2,"0")+":"+String(a%60).padStart(2,"0");el.classList.toggle("late",left<0)}

/* ================= reference ================= */
function casesSec(inRef){return ` <section class="card" id="ref-cases">${inRef?`<h3 style="margin-top:0">${t("cases")}</h3>`:`<h2 style="margin-top:0">📌 ${t("cases")}</h2>`}<div class="cases">${Object.entries(LESSONS).map(([k,c])=>`<article class="case" id="case-${k}"><h4>${esc(L?c.en:c.ar)}</h4>
 <dl><dt>${t("rootC")}</dt><dd>${esc(L?c.rootEn:c.rootAr)}</dd><dt>${t("sig")}</dt><dd>${esc(L?c.sigEn:c.sigAr)}</dd><dt>${t("toolC")}</dt><dd>${esc(L?c.toolEn:c.toolAr)}</dd></dl>
 <p>${esc(L?c.lessonEn:c.lessonAr)}</p><button class="btn pri sm" data-case="${k}">${t("readCase")} ${L?"→":"←"}</button></article>`).join("")}</div>
 <div class="banner lvl-orange" style="margin-top:12px">${t("pattern")}</div></section>`}
function reference(){return `<section class="card" id="ref-glossary"><h2>${t("ref")}</h2><input id="gSearch" placeholder="${t("search")}" style="max-width:340px;margin:8px 0"><h3>${t("glossary")}</h3>
 <div>${GLOSSARY.map(g=>`<div class="gl" style="padding:10px 0;border-top:1px solid var(--line)"><b>${esc(g[0])}</b><div class="muted">${esc(g[1+L])}</div></div>`).join("")}</div></section>
 <section class="card" id="ref-compare"><h3 style="margin-top:0">${t("compare")}</h3><div class="scroll"><table><tr><th></th><th>VOC</th><th>EOC</th><th>ICS</th></tr>${COMPARE.map(r=>`<tr><th>${esc(r[L])}</th><td>${esc(r[2+L])}</td><td>${esc(r[4+L])}</td><td>${esc(r[6+L])}</td></tr>`).join("")}</table></div></section>
${casesSec(true)}${nextPrev()}`}

function casePage(k){const c=CASES[k],le=LESSONS[k];if(!c)return reference();const A=(ar,en)=>esc(L?en:ar);
 const rel=[];PHASES.forEach((p,i)=>p.groups.forEach(g=>g.items.forEach(it=>{if(it[5]===k)rel.push([p,i,it])})));
 return `<section class="card casep"><div class="card-h"><div><div class="eyebrow">${t("caseLbl")}</div><h2>${esc(L?le.en:le.ar)}</h2></div>
 <div class="row noprint"><button class="btn" data-tab="cases">${L?"←":"→"} ${t("backRef")}</button><button class="btn" data-copylink="${k}">🔗 ${t("shareCase")}</button></div></div>
 <div class="banner lvl-orange"><b>${A(le.lessonAr,le.lessonEn)}</b></div>
 <h3>${t("facts")}</h3><dl class="facts">${c.facts.map(f=>`<div><dt>${A(f[0],f[1])}</dt><dd>${A(f[2],f[3])}</dd></div>`).join("")}</dl>
 <h3>${t("whatHap")}</h3><p class="lead">${A(c.sumAr,c.sumEn)}</p>
 <h3>${t("timeline")}</h3><div class="tlbar"><span class="tlhint">${t("tlHint")}</span><span class="noprint"><button class="btn x" data-tlscroll="-1" aria-label="prev">${L?"‹":"›"}</button><button class="btn x" data-tlscroll="1" aria-label="next">${L?"›":"‹"}</button></span></div><ol class="tl">${c.timeline.map(x=>`<li><b><bdi>${esc(L?x[1]:x[0])}</bdi></b><span>${A(x[2],x[3])}</span></li>`).join("")}</ol>
 <div class="grid2"><div><h3>${t("causes")}</h3><ul class="clist">${(L?c.causesEn:c.causesAr).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
 <div><h3>${t("courseLink")}</h3><ul class="clist ok">${(L?c.courseEn:c.courseAr).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>
 <dl class="facts" style="margin-top:6px"><div><dt>${t("rootC")}</dt><dd>${A(le.rootAr,le.rootEn)}</dd></div><div><dt>${t("sig")}</dt><dd>${A(le.sigAr,le.sigEn)}</dd></div><div><dt>${t("toolC")}</dt><dd>${A(le.toolAr,le.toolEn)}</dd></div></dl>
 ${rel.length?`<h3>${t("relItems")} (${rel.length})</h3><ul class="rel">${rel.map(([p,i,it])=>`<li><a href="#" data-tab="${p.id}" data-jump="${it[0]}"><span class="pill oos">${i+1}. ${esc(tx(p))}</span> ${esc(L?it[2]:it[1])}</a></li>`).join("")}</ul>`:""}
 <h3>${t("videos")}</h3><div class="vids">${c.videos.map(v=>`<a class="vid" href="${YT(v[2])}" target="_blank" rel="noopener"><span class="play">▶</span><span><b>${A(v[0],v[1])}</b><small>YouTube · ${esc(v[2])}</small></span></a>`).join("")}</div>
 <p class="small muted">${t("ytNote")}</p>
 <h3>${t("sources")}</h3><ol class="srcs">${c.sources.map(x=>`<li><a href="${x[1]}" target="_blank" rel="noopener"><bdi dir="ltr">${esc(x[0])}</bdi></a></li>`).join("")}</ol>
 <p class="small muted">${t("caseNote")}</p></section>
 <div class="nextprev noprint">${(()=>{const ks=Object.keys(CASES),j=ks.indexOf(k),p=ks[j-1],n=ks[j+1];return (p?`<button class="btn navb" data-case="${p}">${L?"←":"→"} ${esc(L?LESSONS[p].en:LESSONS[p].ar)}</button>`:"<span></span>")+(n?`<button class="btn navb" data-case="${n}">${esc(L?LESSONS[n].en:LESSONS[n].ar)} ${L?"→":"←"}</button>`:"")})()}</div>`}

function guidePage(){const G=k=>GUIDE[k]&&GUIDE[k][L?"en":"ar"];
 return `<section class="card"><h2 style="margin-top:0">${t("guide")}</h2>${(L?GUIDE_INTRO.en:GUIDE_INTRO.ar).map(p=>`<p>${esc(p)}</p>`).join("")}
 <h3>${t("gToc")}</h3><ol class="gtoc">${PHASES.map((p,i)=>`<li><a href="#" data-guide="${p.id}-0">${i+1}. ${esc(tx(p))}</a><span>${p.groups.map((g,gi)=>`<a href="#" data-guide="${p.id}-${gi}">${esc(tx(g))}</a>`).join(" · ")}</span></li>`).join("")}<li><a href="#" data-guide="sci-0">7. ${t("sciT")}</a><span>${SCI_TOPICS.map((s,i)=>`<a href="#" data-guide="sci-${i}">${esc(L?s[1]:s[0])}</a>`).join(" · ")}</span></li></ol></section>
 ${PHASES.map((p,i)=>`<section class="card phcard" style="--ph:var(--ph${i+1})"><div class="card-h"><div><div class="eyebrow">${t("when")}: ${esc(L?p.whenEn:p.whenAr)}</div><h2 id="gp-${p.id}">${i+1}. ${esc(tx(p))}</h2></div><button class="btn navb" data-tab="${p.id}">${t("gOpen")} ${L?"→":"←"}</button></div>
 <p class="muted" style="margin-top:0"><b>${t("goal")}:</b> ${esc(L?p.goalEn:p.goalAr)}</p>
 ${p.groups.map((g,gi)=>{const k=p.id+"-"+gi,d=G(k);if(!d)return"";return `<article class="gsec ${QUIZ_HOT.includes(k)?"hotsec":""}" id="g-${k}"><h3>${esc(tx(g))} ${QUIZ_HOT.includes(k)?`<span class="pill hot">${t("hot")}</span>`:""}</h3>
  <div class="gwhat"><b>${t("gWhat")}</b> ${esc(d.what)}</div><div class="gwhy"><b>${t("gWhy")}</b> ${esc(d.why)}</div>
  <div class="grid2"><div><h4>${t("gHow")}</h4><ul class="clist ok">${d.how.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><div><h4>${t("gMist")}</h4><ul class="clist">${d.mistakes.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>
  ${QUIZ.some(q=>q.g===k)?`<button class="lbadge noprint" data-tab="quiz" data-qtopic="${k}">✓ ${t("practice")} (${QUIZ.filter(q=>q.g===k).length})</button>`:""}<details class="why"><summary>${t("gItems")} (${g.items.length})</summary><ul class="rel">${g.items.map(it=>`<li><a href="#" data-tab="${p.id}" data-jump="${it[0]}">${it[3]?`<span class="pill crit">⚠ ${t("crit")}</span> `:""}${esc(L?it[2]:it[1])}</a></li>`).join("")}</ul></details></article>`}).join("")}</section>`).join("")}
 <section class="card phcard" style="--ph:var(--ph8)"><div class="card-h"><div><div class="eyebrow">🌐 ${t("webN")}</div><h2 id="gp-sci">7. ${t("sciT")}</h2></div></div><p class="muted" style="margin-top:0">${t("sciLead")}</p>
 ${SCI_TOPICS.map((s,i)=>{const k="sci-"+i,d=G(k);if(!d)return"";const n=QUIZ.filter(q=>q.g===k).length,cs=[...new Set(QUIZ.filter(q=>q.g===k&&q.cs).map(q=>q.cs))];return `<article class="gsec" id="g-${k}"><h3>${esc(L?s[1]:s[0])} <span class="pill oos">🌐 ${t("webN")}</span></h3>
  <div class="gwhat"><b>${t("gWhat")}</b> ${esc(d.what)}</div><div class="gwhy"><b>${t("gWhy")}</b> ${esc(d.why)}</div>
  <div class="grid2"><div><h4>${t("gHow")}</h4><ul class="clist ok">${d.how.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><div><h4>${t("gMist")}</h4><ul class="clist">${d.mistakes.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>
  <div class="row noprint">${n?`<button class="lbadge" data-tab="quiz" data-qtopic="${k}">✓ ${t("practice")} (${n})</button>`:""}${cs.map(c=>`<button class="lbadge" data-case="${c}">📌 ${t("readCaseS")}: ${esc(L?LESSONS[c].en:LESSONS[c].ar)}</button>`).join("")}</div></article>`}).join("")}</section>${nextPrev()}`}

function homePage(){const e=ev(),s=stats(e),pct=s.tot?Math.round(s.done*100/s.tot):0,started=s.done>0||(e.profile.name&&e.profile.name!==blankEvent().profile.name);
 const cta=document.getElementById("heroCta");if(cta){cta.textContent=started?t("hCont"):t("hStart");cta.dataset.tab=started?"dash":"profile"}
 const card=(ic,col,title,desc,attr,cta,href)=>`<a class="hcard" href="${href}" style="--ph:var(${col})" ${attr}><span class="hic">${ic}</span><b>${title}</b><span>${desc}</span><em>${cta} ${L?"→":"←"}</em></a>`;
 const hp=document.getElementById("heroProg");if(hp)hp.innerHTML=started?`<div class="hprog"><span>${esc(e.profile.name)}</span><div class="bar ${pct===100?"okb":""}"><i style="width:${pct}%"></i></div><bdi dir="ltr">${pct}%</bdi></div>`:"";
 return `<section class="card"><h2>${t("hWhat")}</h2><div class="hgrid">
 ${card("✎","--ph1",t("hStart"),t("hStartD"),`data-tab="${started?"dash":"profile"}"`,started?t("hCont"):t("hStart"),pageURL("checklist"))}
 ${card("▦","--ph2",t("hCap"),t("hCapD"),'data-tab="calc"',t("hCap"),pageURL("capacity-calculator"))}
 ${card("⇄","--ph1",t("raciN"),t("raciD"),'data-tab="raci"',t("raciN"),pageURL("raci-matrix"))}
 ${card("⚠","--ph3",t("riskN"),t("riskD"),'data-tab="risk"',t("riskN"),pageURL("risk-assessment"))}
 ${card("🚪","--ph4",t("evacN"),t("evacD"),'data-tab="evac"',t("evacN"),pageURL("evacuation-plan"))}
 ${card("⚑","--ph7",t("hDay"),t("hDayD"),'data-tab="day"',t("hDay"),pageURL("event-day"))}
 ${card("?","--ph2",t("hLearn"),t("hLearnD"),'data-gtoggle="1"',t("hLearn"),"#")}
 ${card("✓","--ph5",t("quiz"),t("quizLead"),'data-tab="quiz"',t("quiz"),pageURL("quiz"))}
 ${card("📌","--ph3",t("hCases"),t("hCasesD"),'data-tab="cases"',t("hCases"),pageURL("crowd-disasters"))}
 ${card("☰","--ph6",t("hRef"),t("hRefD"),'data-refsec="glossary"',t("hRef"),"#")}
 </div></section>
 <section class="card"><h2>${t("hHow")}</h2><ol class="hsteps"><li>${t("hS1")}</li><li>${t("hS2")}</li><li>${t("hS3")}</li></ol><p class="small muted" style="margin:10px 0 0">🔒 ${t("hPriv")}</p></section>`}

let QA={},QR=null,QC=false,QD=new Set();
function quizPage(){const ok=Object.entries(QA).filter(([i,v])=>v===QUIZ[i].a).length,done=Object.keys(QA).length;
 const card=(q,i,n)=>{const ans=QA[i],answered=ans!==undefined,right=answered&&ans===q.a;
  const opts=q.t==="tf"?[[true,t("tTrue")],[false,t("tFalse")]]:q.o.map((o,j)=>[j,(L?o[1]:o[0])]);
  const corr=q.t==="tf"?(q.a?t("tTrue"):t("tFalse")):(L?q.o[q.a][1]:q.o[q.a][0]);
  return `<article class="qcard ${answered?(right?"qok":"qbad"):""}" id="q-${i}" data-qg="${q.g}"><div class="qnum">${n}</div><div class="qbody"><p class="qtext">${esc(L?q.en:q.ar)}</p>
  <div class="qopts">${opts.map(([v,l])=>`<button class="qopt ${answered&&v===q.a?"is-right":""} ${answered&&v===ans&&!right?"is-wrong":""}" data-qa="${i}" data-v="${v}" ${answered?"disabled":""}>${esc(l)}</button>`).join("")}</div>
  ${answered?`<div class="qexp"><b>${right?"✓ "+t("right"):"✗ "+t("wrong")+" "+esc(corr)}</b><p>${esc(L?q.xen:q.xar)}</p><div class="row">${q.c==="inf"?`<span class="pill oos">${t("infN")}</span>`:""}<button class="lbadge" data-guide="${q.g}">؟ ${t("review")}</button>${q.cs?`<button class="lbadge" data-case="${q.cs}">📌 ${t("readCaseS")}: ${esc(L?LESSONS[q.cs].en:LESSONS[q.cs].ar)}</button>`:""}</div></div>`:""}</div></article>`};
 const R=QUIZ_RACI,opts=["","R","A","A+R","C","I"];
 const raci=`<div class="scroll"><table class="stack"><tr class="hd"><th>${L?"Decision":"القرار"}</th>${R.parties.map(p=>`<th>${esc(L?p[1]:p[0])}</th>`).join("")}</tr>
 ${R.rows.map((r,i)=>`<tr><td data-l="${L?"Decision":"القرار"}"><b>${esc(L?r[0][1]:r[0][0])}</b>${QR?`<div class="small muted" style="margin-top:4px">${esc(L?r[2][1]:r[2][0])}</div>`:""}</td>${r[1].map((m,j)=>{const v=(QR&&QR[i]&&QR[i][j])||"";const st=QR?(v===m?"is-right":"is-wrong"):"";return `<td data-l="${esc(L?R.parties[j][1]:R.parties[j][0])}"><select data-qr="${i}-${j}" class="${st}">${opts.map(o=>`<option ${o===v?"selected":""}>${o}</option>`).join("")}</select>${QR&&v!==m?`<div class="small qfix">→ ${m}</div>`:""}</td>`}).join("")}</tr>`).join("")}</table></div>`;
 const C=QUIZ_CASE;
 return `<section class="card"><h2 style="margin-top:0">✓ ${t("quiz")}</h2><p>${t("quizLead")}</p>
 <div class="row"><span class="pill lvl-green">${t("score")}: <bdi dir="ltr">${ok}/${QUIZ.length}</bdi></span>${done?`<button class="btn sm2" data-qreset="1">↺ ${t("resetQ")}</button>`:""}</div></section>
 <section class="card"><h3 style="margin-top:0">${t("secTFonly")}</h3>${(()=>{let n=0;return QUIZ.map((q,i)=>q.t==="tf"?card(q,i,++n):"").join("")})()}</section>
 <section class="card"><h3 style="margin-top:0">${t("secMC")}</h3>${(()=>{let n=0;return QUIZ.map((q,i)=>q.t==="mc"?card(q,i,++n):"").join("")})()}</section>
 <section class="card"><h3 style="margin-top:0">${t("secDesc")}</h3><p class="small muted">${t("descLead")}</p>${QUIZ_DESC.map((d,i)=>`<article class="qcard" data-qg="${d.g}"><div class="qnum">${i+1}</div><div class="qbody"><p class="qtext">${esc(L?d.en:d.ar)}</p><button class="btn sm2" data-qdesc="${i}">${QD.has(i)?t("hideModel"):t("showModel")}</button>${QD.has(i)?`<div class="qexp">${(()=>{const s=L?d.xen:d.xar;const parts=s.split(/\s*\d\)\s+/).filter(x=>x.trim());return /^1\)/.test(s.trim())?`<ul class="clist ok">${parts.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`:`<p>${esc(s)}</p>`})()}<button class="lbadge" data-guide="${d.g}">؟ ${t("review")}</button></div>`:""}</div></article>`).join("")}</section>
 <section class="card"><h3 style="margin-top:0">${t("secRACI")}</h3><p class="small muted">${t("raciLead")}</p><p class="small"><b>R</b> ${L?"Responsible":"المنفّذ"} · <b>A</b> ${L?"Accountable (one only)":"مالك القرار (واحد فقط)"} · <b>A+R</b> ${L?"owner and doer":"مالك ومنفّذ"} · <b>C</b> ${L?"Consulted":"يُستشار"} · <b>I</b> ${L?"Informed":"يُبلَّغ"}</p>${raci}
 <div class="row" style="margin-top:10px"><button class="btn pri" data-qcheck="1">${t("check")}</button></div>
</section>
 <section class="card"><h3 style="margin-top:0">${t("secCase")}</h3><p class="lead">${esc(L?C.en:C.ar)}</p>
 ${QC?`<h4>${t("calcSteps")}</h4><ul class="clist ok">${C.steps.map(s=>`<li><bdi>${esc(L?s[1]:s[0])}</bdi></li>`).join("")}</ul><p class="banner lvl-orange">${esc(L?C.note[1]:C.note[0])}</p>
 <h4>${t("riskT")}</h4><div class="scroll"><table class="stack"><tr class="hd"><th>#</th><th>${L?"Risk":"الخطر"}</th><th>${L?"Solution 1":"الحل 1"}</th><th>${L?"Solution 2":"الحل 2"}</th></tr>${C.risks.map((r,i)=>`<tr><td data-l="#">${i+1}</td><td data-l="${L?"Risk":"الخطر"}">${esc(L?r[1]:r[0])}</td><td data-l="${L?"Solution 1":"الحل 1"}">${esc(L?r[3]:r[2])}</td><td data-l="${L?"Solution 2":"الحل 2"}">${esc(L?r[5]:r[4])}</td></tr>`).join("")}</table></div>
 <p class="banner lvl-green"><b>${esc(L?C.lever[1]:C.lever[0])}</b></p><h4>${t("loopsT")}</h4><ul class="clist">${C.loops.map(l=>`<li>${esc(L?l[1]:l[0])}</li>`).join("")}</ul>
 <div class="row"><button class="lbadge" data-guide="p2-1">؟ ${t("review")}: ${L?"capacity":"السعة"}</button><button class="lbadge" data-guide="p3-1">؟ ${t("review")}: ${L?"leverage point":"نقطة الرافعة"}</button></div>`
 :`<button class="btn pri" data-qcase="1">${t("showAns")}</button>`}</section>
 <section class="card"><h3 style="margin-top:0">${t("qSources")}</h3><ol class="srcs">${QUIZ_SOURCES.map(x=>`<li><a href="${x[1]}" target="_blank" rel="noopener"><bdi dir="ltr">${esc(x[0])}</bdi></a></li>`).join("")}</ol></section>${nextPrev()}`}

/* ================= share: report specs ================= */
function specHeader(e,title){return{title,event:e.profile.name,meta:[e.profile.venue,e.profile.date&&e.profile.date.replace("T"," ")].filter(Boolean).join(" · ")}}
function capBlocks(e){const c=e.capacity,r=calc(c);return[{type:"stats",items:[[t("hold"),fmt(r.hold)],[t("entry"),fmt(r.entry)],[t("exitC"),fmt(r.exit)],[t("emerg"),fmt(r.emerg)]],gov:t(r.gov||"")},
 {type:"hero",label:t("approved"),value:fmt(r.approved),sub:r.gov?t("governing")+": "+t(r.gov):""},{type:"list",items:capSteps(c,r).map(s=>({text:s,mark:"•"}))}]}
function riskRows(e){return e.risks.map((r,k)=>({r,k,sc:r.P*r.I})).sort((a,b)=>b.sc-a.sc)}
function riskBlocks(e,onlyHigh){const rows=riskRows(e).filter(x=>!onlyHigh||["red","orange"].includes(prio(x.sc)));
 return[{type:"table",head:["#",t("rName"),t("score"),t("prev2"),t("corr"),t("owner")],w:[.05,.27,.12,.2,.2,.16],
  rows:rows.map(x=>[String(x.k+1),tx(x.r),{text:`${x.sc} ${UI.pr[prio(x.sc)][L]}`,tone:prio(x.sc)},x.r.prev||"—",x.r.corr||"—",x.r.owner||"—"])}]}
function raciBlocks(e){const r=e.raci;return[{type:"table",head:[t("decision"),...r.parties.map(tx)],w:[.32,...r.parties.map(()=>.68/r.parties.length)],
 rows:r.rows.map(row=>[tx(row),...row.cells.map(v=>({text:v||"—",tone:v==="A"||v==="A+R"?"pri":v==="R"?"green":v==="C"?"orange":""}))])},
 {type:"note",text:"R = "+(L?"Responsible":"المنفّذ")+" · A = "+(L?"Accountable":"مالك القرار")+" · C = "+(L?"Consulted":"يُستشار")+" · I = "+(L?"Informed":"يُبلَّغ")}]}
function chainBlocks(e){const c=e.chain;const lev=c.nodes.find(n=>n.id===(c.leverage||(suggestLev(c)||{}).id));
 return[{type:"svg"},{type:"hero",label:t("chosen"),value:lev?tx(lev):"—",small:true},{type:"h",text:t("loops")},{type:"list",items:c.loops.map(l=>({text:tx(l)+": "+l.ids.map(id=>{const n=c.nodes.find(x=>x.id===id);return n?tx(n):""}).join(" ← "),mark:"↻"}))},
 {type:"h",text:t("sols")},{type:"list",items:(c.solutions||"").split(/\n+/).filter(Boolean).map(s=>({text:s,mark:"✓"})).concat((c.solutions||"").trim()?[]:[{text:t("noData"),mark:"•"}])}]}
function phaseBlocks(e,ph){const blocks=[{type:"note",text:t("goal")+": "+(L?ph.goalEn:ph.goalAr)}];const s=stats(e);const[a,b]=s.per[ph.id];
 blocks.push({type:"stats",items:[[t("done"),`${a}/${b}`],[t("crit"),String(ph.groups.reduce((n,g)=>n+g.items.filter(it=>it[3]).length,0))]]});
 ph.groups.forEach(g=>{blocks.push({type:"h",text:tx(g)});blocks.push({type:"list",items:g.items.map(it=>{const x=e.items[it[0]]||{};const ok=x.done&&(x.owner||"").trim();
  return{text:(L?it[2]:it[1]),mark:ok?"✓":"○",tone:ok?"green":it[3]?"red":"",sub:[x.owner&&t("owner")+": "+x.owner,x.due&&t("due")+": "+x.due,x.note].filter(Boolean).join(" · ")}})})});
 return blocks}
function dayBlocks(e){const d=e.day;const cols=["green","yellow","orange","red"];return[{type:"note",text:d.incident?t("incident"):t("normal"),tone:d.incident?"red":"green"},
 {type:"note",text:t("alert")+": "+UI.alertsTxt[L][d.alert],tone:cols[d.alert]},
 {type:"h",text:t("dlog")},d.decisions.length?{type:"table",head:[t("time"),t("situation"),t("decisionTxt"),t("owner"),"ICS"],w:[.13,.3,.33,.14,.1],rows:d.decisions.map(x=>[new Date(x.start).toLocaleTimeString(),x.s,x.d,x.w,x.i?"✔":"—"])}:{type:"note",text:t("noData")},
 {type:"h",text:t("obsLog")},{type:"list",items:d.obs.slice(-12).reverse().map(o=>({text:new Date(o.t).toLocaleTimeString()+" — "+BEHAVIOUR_SIGNS[o.s][L]+(o.z?" ("+o.z+")":""),mark:"•"}))}]}
function reviewBlocks(e){const rv=e.review;return[{type:"table",head:[t("lesson"),t("root"),t("action"),t("owner"),t("due")],w:[.22,.22,.26,.15,.15],rows:rv.lessons.map(l=>[l.lesson,l.root,l.action,l.owner,l.due])},
 {type:"h",text:t("kpiT")},{type:"table",head:[t("dim"),t("kpi"),t("target"),t("actual"),t("owner")],w:[.2,.3,.17,.17,.16],rows:rv.kpis.map(k=>[UI.dims[L][k.dim],k.name,k.target,k.actual,k.owner])}]}
function briefBlocks(e){const s=stats(e);const c=calc(e.capacity);const p=e.profile;const ready=s.cd===s.ct;
 const owners=e.raci.rows.map(r=>{const j=r.cells.findIndex(v=>v==="A"||v==="A+R");return{text:tx(r)+": "+(j>=0?tx(e.raci.parties[j]):"—"),mark:"▸"}});
 const lev=e.chain.nodes.find(n=>n.id===(e.chain.leverage||(suggestLev(e.chain)||{}).id));
 return[{type:"kv",rows:[[t("type"),UI.types[L][p.type]||""],[t("expected"),fmt(p.expected)],[t("manager"),p.manager||"—"],[t("rival"),+p.rival?t("yes"):t("no")],[t("langs"),p.langs||"—"],[t("risk"),UI.levels[L][p.risk]]]},
 {type:"note",text:(ready?"✓ "+t("ready"):"⚠ "+t("notReady")+" — "+(s.ct-s.cd)+" "+t("openCrit"))+" · "+t("overall")+" "+(s.tot?Math.round(s.done*100/s.tot):0)+"%",tone:ready?"green":"red"},
 {type:"hero",label:t("approved"),value:fmt(c.approved),sub:c.gov?t("governing")+": "+t(c.gov):""},
 {type:"h",text:t("decOwners")},{type:"list",items:owners},{type:"note",text:t("golden"),tone:"pri"},
 {type:"h",text:t("keyRisks")},...riskBlocks(e,true),{type:"h",text:t("chosen")},{type:"list",items:[{text:lev?tx(lev):"—",mark:"◎"},...(e.chain.solutions||"").split(/\n+/).filter(Boolean).map(x=>({text:x,mark:"✓"}))]},
 ...(s.open.length?[{type:"h",text:t("openCrit")},{type:"list",items:s.open.slice(0,12).map(([,it])=>({text:L?it[2]:it[1],mark:"○",tone:"red"}))}]:[])]}
function buildSpec(kind){const e=ev();let title,blocks;
 if(kind==="brief"){title=t("brief");blocks=briefBlocks(e)}
 else if(kind==="capacity"){title=t("capT");blocks=capBlocks(e)}
 else if(kind==="risks"){title=t("riskT");blocks=riskBlocks(e,false)}
 else if(kind==="raci"){title=t("raciT");blocks=raciBlocks(e)}
 else if(kind==="chain"){title=t("chainT");blocks=chainBlocks(e)}
 else if(kind==="day"){title=t("day");blocks=dayBlocks(e)}
 else if(kind==="review"){title=t("reviewT");blocks=reviewBlocks(e)}
 else if(kind.startsWith("phase:")){const ph=PHASES.find(p=>p.id===kind.slice(6));title=(PHASES.indexOf(ph)+1)+". "+tx(ph);blocks=phaseBlocks(e,ph)}
 else if(kind==="full"){title=t("fullReport");blocks=[...briefBlocks(e),{type:"page"},{type:"h1",text:t("capT")},...capBlocks(e),{type:"h1",text:t("riskT")},...riskBlocks(e,false),{type:"page"},{type:"h1",text:t("raciT")},...raciBlocks(e),{type:"h1",text:t("chainT")},...chainBlocks(e),
  ...PHASES.flatMap(ph=>[{type:"page"},{type:"h1",text:(PHASES.indexOf(ph)+1)+". "+tx(ph)},...phaseBlocks(e,ph)]),{type:"page"},{type:"h1",text:t("day")},...dayBlocks(e),{type:"h1",text:t("reviewT")},...reviewBlocks(e)]}
 return{...specHeader(e,title),blocks}}
function specToText(sp){const out=[`*${sp.title}*`,`${sp.event}${sp.meta?" — "+sp.meta:""}`,""];
 sp.blocks.forEach(b=>{if(b.type==="h"||b.type==="h1")out.push("","*"+b.text+"*");
  else if(b.type==="kv")b.rows.forEach(r=>out.push(`${r[0]}: ${r[1]}`));
  else if(b.type==="stats")b.items.forEach(r=>out.push(`${r[0]}: ${r[1]}`));
  else if(b.type==="hero")out.push(`*${b.label}: ${b.value}*${b.sub?" ("+b.sub+")":""}`);
  else if(b.type==="note")out.push(b.text);
  else if(b.type==="list")b.items.forEach(i=>out.push(`${i.mark||"•"} ${i.text}${i.sub?" ("+i.sub+")":""}`));
  else if(b.type==="table")b.rows.forEach(r=>out.push("▸ "+r.map((c,j)=>{const v=typeof c==="object"?c.text:c;return j?`${b.head[j]}: ${v||"—"}`:v}).join(" | ")))});
 out.push("","— CMEC · alioh.com");return out.join("\n").replace(/\n{3,}/g,"\n\n")}

/* ================= share: canvas renderer ================= */
const PAL={bg:"#ffffff",ink:"#0f172a",muted:"#64748b",line:"#e2e8f0",soft:"#f8fafc",pri:"#0f3d63",pri2:"#1d5f95",priSoft:"#e8f0f8",
 red:["#c2312b","#fdeceb"],orange:["#c2620a","#fff1e3"],yellow:["#a37a00","#fff8db"],green:["#1f7a3a","#e9f6ec"]};
const FF='"IBM Plex Sans Arabic", Tahoma, "Segoe UI", Arial, sans-serif';
async function renderSpec(sp){try{await document.fonts.ready}catch(e){}
 const W=1080,P=56,rtl=!L;let svgImg=null;
 if(sp.blocks.some(b=>b.type==="svg")){const r=chainSVG(ev(),600,{ink:PAL.ink,line:PAL.muted,acc:PAL.pri2,card:"#ffffff"});svgImg=await new Promise(res=>{const im=new Image();im.onload=()=>res({im,w:r.W,h:r.H});im.onerror=()=>res(null);im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(r.svg)})}
 const pass=(ctx,draw)=>{let y=0;const X=(x,w=0)=>rtl?W-x-w:x;
  const font=(sz,wt=400)=>{ctx.font=`${wt} ${sz}px ${FF}`};
  const wrap=(text,maxW)=>{const words=String(text??"").split(/\s+/);const lines=[];let cur="";words.forEach(w=>{const tst=cur?cur+" "+w:w;if(ctx.measureText(tst).width>maxW&&cur){lines.push(cur);cur=w}else cur=tst});lines.push(cur);return lines};
  const txt=(s,x,yy,color,align="start")=>{if(!draw)return;ctx.fillStyle=color;ctx.textAlign=align;ctx.direction=rtl?"rtl":"ltr";ctx.fillText(s,x,yy)};
  const rect=(x,yy,w,h,fill,r=12,stroke)=>{if(!draw)return;ctx.beginPath();ctx.roundRect?ctx.roundRect(X(x,w),yy,w,h,r):ctx.rect(X(x,w),yy,w,h);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}};
  const tone=(t_)=>t_==="pri"?[PAL.pri,PAL.priSoft]:PAL[t_]||[PAL.ink,PAL.soft];
  const pages=[0];
  // header
  font(40,700);const tl=wrap(sp.title,W-2*P).slice(0,2);const hdrH=104+tl.length*46+40;
  if(draw){ctx.fillStyle=PAL.bg;ctx.fillRect(0,0,W,ctx.canvas.height);ctx.fillStyle=PAL.pri;ctx.fillRect(0,0,W,hdrH)}
  font(22,600);txt("CMEC · "+(L?"Crowd Manager Guide":"دليل مدير الحشود"),X(P),52,"#cfe0f0");
  font(40,700);tl.forEach((l,i)=>txt(l,X(P),104+i*46,"#ffffff"));
  font(24,500);txt([sp.event,sp.meta].filter(Boolean).join(" · "),X(P),104+tl.length*46+4,"#dbe7f3");
  y=hdrH+30;
  const CW=W-2*P;
  sp.blocks.forEach(b=>{
   if(b.type==="page"){pages.push(y);y+=10;return}
   if(b.type==="h1"){y+=14;font(32,700);wrap(b.text,CW).forEach(l=>{txt(l,X(P),y+32,PAL.pri);y+=42});if(draw){ctx.fillStyle=PAL.pri2;ctx.fillRect(X(P,90),y+4,90,5)}y+=26;return}
   if(b.type==="h"){y+=10;font(27,700);wrap(b.text,CW).forEach(l=>{txt(l,X(P),y+28,PAL.ink);y+=38});y+=6;return}
   if(b.type==="note"){font(24,500);const [c,bg]=tone(b.tone);const ls=wrap(b.text,CW-40);const h=ls.length*36+28;rect(P,y,CW,h,b.tone?bg:PAL.soft,14);ls.forEach((l,i)=>txt(l,X(P+20),y+40+i*36,b.tone?c:PAL.ink));y+=h+14;return}
   if(b.type==="hero"){const h=b.small?110:140;rect(P,y,CW,h,PAL.pri,16);font(23,500);txt(b.label,X(P+26),y+40,"#cfe0f0");font(b.small?32:52,700);const v=wrap(b.value,CW-52)[0];txt(v,X(P+26),y+(b.small?84:100),"#ffffff");
    if(b.sub){font(22,500);txt(b.sub,rtl?P+26:W-P-26,y+(b.small?84:100),"#cfe0f0","end")}y+=h+16;return}
   if(b.type==="stats"){const n=b.items.length,cols=Math.min(n,4),gap=14,w=(CW-gap*(cols-1))/cols,h=112;b.items.forEach((it,i)=>{const r=Math.floor(i/cols),cI=i%cols;const x=P+cI*(w+gap),yy=y+r*(h+gap);
     const gov=b.gov&&it[0]===b.gov;rect(x,yy,w,h,gov?PAL.priSoft:PAL.soft,14,gov?PAL.pri2:PAL.line);font(20,500);wrap(it[0],w-30).slice(0,1).forEach(l=>txt(l,X(x+16),yy+36,PAL.muted));font(34,700);txt(it[1],X(x+16),yy+86,PAL.ink)});
    y+=Math.ceil(n/cols)*(h+gap)+6;return}
   if(b.type==="kv"){const cols=2,gap=14,w=(CW-gap)/2,h=88;b.rows.forEach((r,i)=>{const x=P+(i%cols)*(w+gap),yy=y+Math.floor(i/cols)*(h+10);rect(x,yy,w,h,PAL.soft,12,PAL.line);font(19,500);txt(r[0],X(x+16),yy+32,PAL.muted);font(25,600);txt(wrap(r[1],w-32)[0],X(x+16),yy+68,PAL.ink)});
    y+=Math.ceil(b.rows.length/cols)*(h+10)+10;return}
   if(b.type==="list"){b.items.forEach(it=>{const [c]=tone(it.tone);font(24,400);const ls=wrap(it.text,CW-46);ls.forEach((l,i)=>{if(i===0){font(24,700);txt(it.mark||"•",X(P),y+30,it.tone?c:PAL.pri2);font(24,400)}txt(l,X(P+40),y+30,PAL.ink);y+=36});
     if(it.sub){font(19,400);wrap(it.sub,CW-46).forEach(l=>{txt(l,X(P+40),y+24,PAL.muted);y+=28})}y+=8});y+=6;return}
   if(b.type==="table"){const ws=b.w.map(f=>f*CW);font(19,700);const hh=52;rect(P,y,CW,hh,PAL.pri,10);let x=P;b.head.forEach((h,j)=>{txt(wrap(h,ws[j]-16)[0],X(x+10),y+33,"#ffffff");x+=ws[j]});y+=hh;
    if(!b.rows.length){font(22,400);txt(t("noData"),X(P+12),y+36,PAL.muted);y+=56}
    b.rows.forEach((row,ri)=>{font(21,400);const cells=row.map((c,j)=>{const v=typeof c==="object"?c:{text:c};return{...v,lines:wrap(v.text||"—",ws[j]-20).slice(0,4)}});const h=Math.max(...cells.map(c=>c.lines.length))*30+22;
     rect(P,y,CW,h,ri%2?PAL.soft:"#ffffff",0);let xx=P;cells.forEach((c,j)=>{if(c.tone){const [fc,bg]=tone(c.tone);rect(xx+6,y+8,ws[j]-12,h-16,bg,8);font(21,700);c.lines.forEach((l,i)=>txt(l,X(xx+14),y+32+i*30,fc))}
      else{font(21,j===0?600:400);c.lines.forEach((l,i)=>txt(l,X(xx+10),y+32+i*30,PAL.ink))}xx+=ws[j]});if(draw){ctx.fillStyle=PAL.line;ctx.fillRect(P,y+h-1,CW,1)}y+=h});y+=18;return}
   if(b.type==="svg"&&svgImg){const sc=Math.min(1.7,CW/svgImg.w);const h=svgImg.h*sc;if(draw)ctx.drawImage(svgImg.im,P+(CW-svgImg.w*sc)/2,y,svgImg.w*sc,h);y+=h+16;return}
  });
  y+=20;if(draw){ctx.fillStyle=PAL.line;ctx.fillRect(P,y,CW,1)}font(19,400);txt(t("generated")+": "+new Date().toLocaleString(L?"en-GB":"ar-SA-u-nu-latn")+"  ·  CMEC — alioh.com",X(P),y+36,PAL.muted);y+=64;
  return{h:y,pages}};
 const tmp=document.createElement("canvas").getContext("2d");const m=pass(tmp,false);
 const cv=document.createElement("canvas");cv.width=W;cv.height=Math.ceil(m.h);const ctx=cv.getContext("2d");const r=pass(ctx,true);return{canvas:cv,pages:r.pages}}

/* ================= share: PDF (no library) ================= */
function b64ToBytes(b){const s=atob(b);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
function makePDF(canvas,breaks){const W=canvas.width,pageH=Math.round(W*1.4142);const slices=[];
 // page break points: forced breaks + natural every pageH
 let start=0;const forced=(breaks||[]).filter(b=>b>0).sort((a,b)=>a-b);
 while(start<canvas.height-4){let end=Math.min(start+pageH,canvas.height);const f=forced.find(b=>b>start+80&&b<end);if(f)end=f;slices.push([start,end]);start=end}
 const enc=new TextEncoder();const chunks=[];let len=0;const offs=[];const push=x=>{const u=typeof x==="string"?enc.encode(x):x;chunks.push(u);len+=u.length};
 const n=slices.length;const pW=595.28,pH=841.89;push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
 const obj=(id,body)=>{offs[id]=len;push(`${id} 0 obj\n`);body();push("\nendobj\n")};
 obj(1,()=>push("<< /Type /Catalog /Pages 2 0 R >>"));
 obj(2,()=>push(`<< /Type /Pages /Count ${n} /Kids [${slices.map((_,i)=>`${3+i*3} 0 R`).join(" ")}] >>`));
 slices.forEach(([a,b],i)=>{const c=document.createElement("canvas");c.width=W;c.height=b-a;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,c.height);x.drawImage(canvas,0,a,W,b-a,0,0,W,b-a);
  const jpg=b64ToBytes(c.toDataURL("image/jpeg",0.9).split(",")[1]);const pid=3+i*3,cid=pid+1,iid=pid+2;const dh=(b-a)/W*pW;
  const content=`q ${pW} 0 0 ${dh.toFixed(2)} 0 ${(pH-dh).toFixed(2)} cm /Im0 Do Q`;
  obj(pid,()=>push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pW} ${pH}] /Resources << /XObject << /Im0 ${iid} 0 R >> >> /Contents ${cid} 0 R >>`));
  obj(cid,()=>push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`));
  obj(iid,()=>{push(`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${b-a} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);push(jpg);push("\nendstream")})});
 const total=3+n*3;const xref=len;push(`xref\n0 ${total}\n0000000000 65535 f \n`);for(let i=1;i<total;i++)push(String(offs[i]).padStart(10,"0")+" 00000 n \n");
 push(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);return new Blob(chunks,{type:"application/pdf"})}

/* ================= share: modal ================= */
let shareState=null;
const fname=(sp,ext)=>`CMEC - ${sp.event} - ${sp.title}`.replace(/[\\/:*?"<>|]/g,"").slice(0,90)+"."+ext;
async function openShare(kind){const sp=buildSpec(kind);const m=$("#modal");m.classList.remove("hide");
 m.innerHTML=`<div class="sheet"><div class="card-h"><div><div class="eyebrow">${t("shareT")}</div><h3 style="margin:0">${esc(sp.title)}</h3></div><button class="btn x" data-close aria-label="${t("close")}">✕</button></div>
 <div class="preview" id="pv"><p class="muted" style="padding:30px">${t("preparing")}</p></div>
 <div class="share-grid"><button class="btn wa" data-sh="wa">${t("wa")}</button><button class="btn" data-sh="copy">${t("copyTxt")}</button>
 <button class="btn" data-sh="png">⬇ ${t("img")}</button><button class="btn" data-sh="pdf">⬇ ${t("pdf")}</button>
 ${navigator.share?`<button class="btn pri" data-sh="native" style="grid-column:1/-1">⤴ ${t("native")}</button>`:""}</div></div>`;
 const out=await renderSpec(sp);shareState={sp,canvas:out.canvas,pages:out.pages,text:specToText(sp)};
 const url=out.canvas.toDataURL("image/png");$("#pv").innerHTML=`<img alt="${esc(sp.title)}" src="${url}">`}
function blobOf(canvas){return new Promise(r=>canvas.toBlob(r,"image/png"))}
function download(name,blob){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
async function doShare(kind){const s=shareState;if(!s)return;track("checklist_exported",{format:{wa:"whatsapp",copy:"text",png:"png",pdf:"pdf",native:"native_share"}[kind]||kind});
 if(kind==="wa"){window.open("https://wa.me/?text="+encodeURIComponent(s.text),"_blank","noopener");return}
 if(kind==="copy"){try{await navigator.clipboard.writeText(s.text);toast(t("copied"))}catch(e){}return}
 if(kind==="png"){download(fname(s.sp,"png"),await blobOf(s.canvas));toast(t("downloaded"));return}
 if(kind==="pdf"){download(fname(s.sp,"pdf"),makePDF(s.canvas,s.pages));toast(t("downloaded"));return}
 if(kind==="native"){const png=new File([await blobOf(s.canvas)],fname(s.sp,"png"),{type:"image/png"});const pdf=new File([makePDF(s.canvas,s.pages)],fname(s.sp,"pdf"),{type:"application/pdf"});
  const data={title:s.sp.title,text:s.text};
  try{if(navigator.canShare&&navigator.canShare({files:[png,pdf]}))await navigator.share({...data,files:[png,pdf]});else if(navigator.canShare&&navigator.canShare({files:[png]}))await navigator.share({...data,files:[png]});else await navigator.share(data)}catch(e){}}}

/* ================= events ================= */
document.addEventListener("click",ev_=>{
 const ts=ev_.target.closest("[data-tlscroll]");if(ts){const tl=document.querySelector(".tl");if(tl)tl.scrollBy({left:(+ts.dataset.tlscroll)*(L?1:-1)*440,behavior:"smooth"});return}
 const ct=ev_.target.closest("[data-cltoggle]");if(ct){const CL=["dash","profile",...PHASES.map(p=>p.id),"day"];if(CL.includes(tab))clOpen=!clOpen;else{if(goTab("dash"))return;clOpen=true;tab="dash";render();window.scrollTo(0,0)}clAuto=false;nav();return}
 const tlt=ev_.target.closest("[data-tltoggle]");if(tlt){toolsOpen=!toolsOpen;nav();return}
 const gt=ev_.target.closest("[data-gtoggle]");if(gt){ev_.preventDefault();if(tab==="guide")guideOpen=!guideOpen;else{guideOpen=true;tab="guide";render();window.scrollTo(0,0)}nav();return}
 const rt=ev_.target.closest("[data-reftoggle]");if(rt){if(tab==="ref"||tab==="cases"||tab.startsWith("case:"))refOpen=!refOpen;else{refOpen=true;tab="ref";render();window.scrollTo(0,0)}nav();return}
 const rs=ev_.target.closest("[data-refsec]");if(rs&&rs.dataset.refsec==="cases"){ev_.preventDefault();if(goTab("cases"))return;tab="cases";refOpen=true;nav();render();window.scrollTo(0,0);return}
 if(rs){ev_.preventDefault();tab="ref";refOpen=true;nav();render();const el=document.getElementById("ref-"+rs.dataset.refsec);if(el)el.scrollIntoView({block:"start"});return}
 const qa=ev_.target.closest("[data-qa]");if(qa){const i=+qa.dataset.qa,q=QUIZ[i];QA[i]=q.t==="tf"?qa.dataset.v==="true":+qa.dataset.v;if(!quizTracked&&Object.keys(QA).length===QUIZ.length){quizTracked=true;track("quiz_completed",{score:Object.entries(QA).filter(([k,v])=>v===QUIZ[k].a).length,total:QUIZ.length})}const y=window.scrollY;render();window.scrollTo(0,y);return}
 const qrs=ev_.target.closest("[data-qreset]");if(qrs){QA={};QR=null;QC=false;QD=new Set();render();window.scrollTo(0,0);return}
 const qck=ev_.target.closest("[data-qcheck]");if(qck){const v=[];document.querySelectorAll("[data-qr]").forEach(s=>{const[i,j]=s.dataset.qr.split("-").map(Number);(v[i]=v[i]||[])[j]=s.value});QR=v;const y=window.scrollY;render();window.scrollTo(0,y);return}
 const qd=ev_.target.closest("[data-qdesc]");if(qd){const i=+qd.dataset.qdesc;QD.has(i)?QD.delete(i):QD.add(i);const y=window.scrollY;render();window.scrollTo(0,y);return}
 const qcs=ev_.target.closest("[data-qcase]");if(qcs){QC=true;const y=window.scrollY;render();window.scrollTo(0,y);return}
 const gd=ev_.target.closest("[data-guide]");if(gd){ev_.preventDefault();tab="guide";guideOpen=true;nav();render();const el=document.getElementById("g-"+gd.dataset.guide);if(el){el.scrollIntoView({block:"start"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600)}return}
 const ga=ev_.target.closest("[data-grpall]");if(ga){const on=ga.dataset.grpall==="1";document.querySelectorAll("details.grp[data-gk]").forEach(d=>{d.open=on;on?openG.add(d.dataset.gk):openG.delete(d.dataset.gk)});saveOG();return}
 const dp=ev_.target.closest("[data-delparty]");if(dp){const j=+dp.dataset.delparty,e=ev();confirmBox(t("delPartyQ")+" ("+tx(e.raci.parties[j])+")",()=>{e.raci.parties.splice(j,1);e.raci.rows.forEach(r=>r.cells.splice(j,1));save();render();const el=document.getElementById("tool-raci");if(el)el.scrollIntoView({block:"start"})});return}
 const cs=ev_.target.closest("[data-case]");if(cs){ev_.preventDefault();if(PG.key!=="crowd-disasters"){location.href=pageURL("crowd-disasters")+"#case="+cs.dataset.case;return}history.replaceState(null,"",location.pathname+"#case="+cs.dataset.case);tab="case:"+cs.dataset.case;refOpen=true;nav();render();window.scrollTo(0,0);return}
 const cl=ev_.target.closest("[data-copylink]");if(cl){const u=APP_URL+(L?"en/":"")+"crowd-disasters/#case="+cl.dataset.copylink;if(navigator.share)navigator.share({title:document.title,url:u}).catch(()=>{});else navigator.clipboard.writeText(u).then(()=>toast("✓ "+u));return}
 const sh=ev_.target.closest("[data-share]");if(sh){openShare(sh.dataset.share);return}
 const sx=ev_.target.closest("[data-sh]");if(sx){doShare(sx.dataset.sh);return}
 if(ev_.target.closest("[data-close]")||ev_.target.id==="modal"){$("#modal").classList.add("hide");$("#modal").innerHTML="";shareState=null;return}
 const b=ev_.target.closest("[data-tab],[data-act],[data-alert],[data-sign],[data-copy],[data-copyen],[data-wamsg],[data-delexit],[data-delrisk],[data-delnode],[data-delloop],[data-delrow],[data-delles],[data-delkpi]");if(!b)return;
 const e=ev();const ds=b.dataset;
 if(ds.tab){ev_.preventDefault();if(goTab(ds.tab,ds.qtopic?"#topic="+ds.qtopic:""))return;if(ds.tab==="quiz"){guideOpen=true}if(ds.jump&&ITEM_G[ds.jump]){openG.add(ITEM_G[ds.jump]);saveOG()}if(location.hash)history.replaceState(null,"",location.pathname+location.search);tab=ds.tab;if(["calc","raci","risk","evac"].includes(tab))toolsOpen=true;if(tab==="cases")refOpen=true;nav();render();if(ds.qtopic){const el=document.querySelector(`.qcard[data-qg="${ds.qtopic}"]`);if(el){el.scrollIntoView({block:"center"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600);return}}if(ds.jumpTool){const el=document.getElementById("tool-"+ds.jumpTool);if(el){el.scrollIntoView({block:"start"});return}}if(ds.jump){const el=document.getElementById("it-"+ds.jump);if(el){el.scrollIntoView({block:"center"});el.querySelector("[data-k=owner]").focus()}}else window.scrollTo(0,0);return}
 if(ds.delexit!==undefined){e.capacity.exits.splice(+ds.delexit,1);if(!e.capacity.exits.length)e.capacity.exits.push({count:"",width:"",type:66})}
 else if(ds.delrisk!==undefined)e.risks.splice(+ds.delrisk,1);
 else if(ds.delnode!==undefined){const id=e.chain.nodes[+ds.delnode].id;e.chain.nodes.splice(+ds.delnode,1);e.chain.nodes.forEach(n=>n.to=n.to.filter(x=>x!==id));e.chain.loops.forEach(l=>l.ids=l.ids.filter(x=>x!==id));if(e.chain.leverage===id)e.chain.leverage=""}
 else if(ds.delloop!==undefined)e.chain.loops.splice(+ds.delloop,1);
 else if(ds.delrow!==undefined)e.raci.rows.splice(+ds.delrow,1);
 else if(ds.delles!==undefined)e.review.lessons.splice(+ds.delles,1);
 else if(ds.delkpi!==undefined)e.review.kpis.splice(+ds.delkpi,1);
 else if(ds.alert!==undefined){userActed=true;e.day.alert=+ds.alert}
 else if(ds.sign!==undefined){e.day.obs.push({t:Date.now(),s:+ds.sign,z:($("#obsZone")||{}).value||""});toast("✓ "+BEHAVIOUR_SIGNS[+ds.sign][L])}
 else if(ds.copy!==undefined||ds.copyen!==undefined){const i=+(ds.copy??ds.copyen);const txt=MESSAGES[i][ds.copyen!==undefined?3:2+L];navigator.clipboard&&navigator.clipboard.writeText(txt).then(()=>toast(t("copied")));return}
 else if(ds.wamsg!==undefined){window.open("https://wa.me/?text="+encodeURIComponent(MESSAGES[+ds.wamsg][2+L]),"_blank","noopener");return}
 else if(ds.act)return act(ds.act,e);
 save();render()});
function act(a,e){userActed=true;
 if(a==="print"){track("checklist_exported",{format:"print"});window.print();return}
 if(a==="export"){track("checklist_exported",{format:"json"});download(`${e.profile.name||"event"}.json`,new Blob([JSON.stringify(e,null,2)],{type:"application/json"}));return}
 if(a==="csv"){track("checklist_exported",{format:"csv"});const rows=[["#","risk","category","P","I","score","preventive","corrective","owner"],...e.risks.map((r,k)=>[k+1,tx(r),UI.cats[r.cat][L],r.P,r.I,r.P*r.I,r.prev,r.corr,r.owner]),[],
  ["decision",...e.raci.parties.map(tx)],...e.raci.rows.map(r=>[tx(r),...r.cells]),[],["time","situation","options","decision","owner","ICS"],...e.day.decisions.map(d=>[new Date(d.start).toISOString(),d.s,d.o,d.d,d.w,d.i?1:0])];
  download(`${e.profile.name||"event"}.csv`,new Blob(["﻿"+rows.map(r=>r.map(c=>`"${String(c??"").replace(/"/g,'""')}"`).join(",")).join("\n")],{type:"text/csv"}));return}
 if(a==="dup"){track("plan_created",{method:"duplicate"});const n=JSON.parse(JSON.stringify(e));n.id=uid();n.profile.name+=" (copy)";n.items={};Object.keys(e.items).forEach(k=>n.items[k]={owner:e.items[k].owner||"",due:"",note:"",done:false});n.day={alert:0,incident:null,obs:[],decisions:[]};n.review.lessons=[];store.events[n.id]=n;store.current=n.id}
 if(a==="del"){confirmBox(t("deleteQ"),()=>{delete store.events[e.id];store.current=Object.keys(store.events)[0]||null;ensure();save();shell()});return}
 if(a==="addExit")e.capacity.exits.push({count:"",width:"",type:66});
 if(a==="addRisk")e.risks.push({id:uid(),ar:"",en:"",cat:"op",cAr:"",cEn:"",P:3,I:3,prev:"",corr:"",owner:""});
 if(a==="addNode")e.chain.nodes.push({id:uid(),ar:"",en:"",to:[],scope:true});
 if(a==="addLoop")e.chain.loops.push({ar:"",en:"",ids:[]});
 if(a==="addRow")e.raci.rows.push({ar:"",en:"",cells:e.raci.parties.map(()=>"")});
 if(a==="addParty"){e.raci.parties.push({ar:"جهة",en:"Agency"});e.raci.rows.forEach(r=>r.cells.push(""))}
 if(a==="addLesson")e.review.lessons.push({lesson:"",root:"",action:"",owner:"",kpi:"",due:""});
 if(a==="addKpi")e.review.kpis.push({dim:0,name:"",target:"",actual:"",owner:""});
 if(a==="incident")e.day.incident=e.day.incident?null:Date.now();
 if(a==="newDec"){draft={start:Date.now(),s:"",o:"",d:"",w:e.profile.manager||"",i:!!e.day.incident};clearInterval(timerInt);timerInt=setInterval(tick,1000)}
 if(a==="saveDec"&&draft){e.day.decisions.push({start:draft.start,end:Date.now(),s:$("#dS").value,o:$("#dO").value,d:$("#dD").value,w:$("#dW").value,i:$("#dI").checked});draft=null;clearInterval(timerInt)}
 if(a==="cancelDec"){draft=null;clearInterval(timerInt)}
 save();shell();if(draft)tick()}

function refreshTool(name){const host=document.getElementById("tool-"+name);if(!host)return;const a=document.activeElement;const sel=a&&a.dataset&&host.contains(a)?Object.entries(a.dataset).map(([k,v])=>`[data-${k.replace(/[A-Z]/g,m=>"-"+m.toLowerCase())}="${v}"]`).join(""):"";
 let pos=null;try{pos=a.selectionStart}catch(e){}host.innerHTML=TOOLS[name](ev());if(name==="capacity"){const r=calc(ev().capacity),key=r.approved+"|"+r.gov;if(r.approved>0&&key!==lastCap){lastCap=key;track("capacity_calculated",{result_capacity:Math.round(r.approved),limiting_factor:{hold:"holding",entry:"entry",exitC:"exit",emerg:"emergency"}[r.gov]||r.gov})}}if(name==="chain")drawChain(ev());if(sel){const n=host.querySelector(sel);if(n){n.focus();try{if(pos!=null)n.setSelectionRange(pos,pos)}catch(e){}}}}
let rt=null;const later=(n)=>{clearTimeout(rt);rt=setTimeout(()=>refreshTool(n),450)};
document.addEventListener("input",x=>{const el=x.target,d=el.dataset,e=ev();if(!e)return;userActed=true;
 if(d.item){const s=e.items[d.item]=e.items[d.item]||{};s[d.k]=el.type==="checkbox"?el.checked:el.value;if(el.type==="checkbox"&&el.checked)track("checklist_item_checked",{phase:(ITEM_G[d.item]||"").split("-")[0]});save();
  if(el.type==="checkbox"||d.k==="owner"){const row=document.getElementById("it-"+d.item);const ok=s.done&&(s.owner||"").trim();row.classList.toggle("done",!!ok);if(el.type==="checkbox"){render()}else nav()}return}
 if(d.prof!==undefined){e.profile[d.prof]=el.tagName==="SELECT"?+el.value:el.value;save();if(d.prof==="name")$("#eventSel").selectedOptions[0].textContent=el.value;return}
 if(d.cap){e.capacity[d.cap]=el.value;save();later("capacity");return}
 if(d.exit!==undefined){e.capacity.exits[+d.exit][d.k]=d.k==="type"?+el.value:el.value;save();later("capacity");return}
 if(d.risk!==undefined){const r=e.risks[+d.risk];r[d.k]=["P","I"].includes(d.k)?+el.value:el.value;save();if(["P","I","cat"].includes(d.k))refreshTool("risks");else later("risks");return}
 if(d.node!==undefined){const n=e.chain.nodes[+d.node];if(d.k==="to")n.to=[...el.selectedOptions].map(o=>o.value);else if(d.k==="scope")n.scope=el.value==="1";else n[d.k]=el.value;save();drawChain(e);if(el.tagName==="SELECT")refreshTool("chain");return}
 if(d.loop!==undefined){const l=e.chain.loops[+d.loop];if(d.k==="ids")l.ids=[...el.selectedOptions].map(o=>o.value);else l[d.k]=el.value;save();drawChain(e);return}
 if(d.chain){e.chain[d.chain]=el.value;save();if(d.chain==="leverage")drawChain(e);return}
 if(d.pc!==undefined){e.raci.parties[+d.pc][d.k]=el.value;save();return}
 if(d.party!==undefined){e.raci.parties[+d.party][L?"en":"ar"]=el.value;save();document.querySelectorAll(`[data-pname="${d.party}"]`).forEach(x=>x.textContent=el.value);return}
 if(d.rrow!==undefined){e.raci.rows[+d.rrow][L?"en":"ar"]=el.value;save();return}
 if(d.cell){const[i,j]=d.cell.split(",").map(Number);e.raci.rows[i].cells[j]=el.value;save();refreshTool("raci");return}
 if(d.les!==undefined){e.review.lessons[+d.les][d.k]=el.value;save();if(d.k==="due")refreshTool("review");return}
 if(d.kpi!==undefined){e.review.kpis[+d.kpi][d.k]=d.k==="dim"?+el.value:el.value;save();return}
 if(el.id==="gSearch"){const q=el.value.toLowerCase();document.querySelectorAll(".gl").forEach(g=>g.classList.toggle("hide",!g.textContent.toLowerCase().includes(q)))}});
$("#eventSel").addEventListener("change",x=>{store.current=x.target.value;save();shell()});
$("#newEv").addEventListener("click",()=>{tab="events";shell();window.scrollTo(0,0)});
$("#langBtn").addEventListener("click",()=>{const to=L?"ar":"en";$("#langBtn").href=pageURL(PG.key,to)+location.hash;track("language_switch",{to_language:to})});
$("#themeBtn").addEventListener("click",()=>{store.theme=store.theme==="dark"?"light":"dark";save();shell()});
document.addEventListener("keydown",x=>{if(x.key==="Escape"&&!$("#modal").classList.contains("hide")){$("#modal").classList.add("hide");$("#modal").innerHTML=""}});
let rz=null;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(tab==="p3")drawChain(ev())},200)});
/* ================= events manager & event sharing ================= */
Object.assign(UI,{
 events:["الفعاليات المحفوظة","Saved events"],eventsSub:["كل الفعاليات محفوظة في هذا المتصفح فقط. شاركها برابط أو ملف، أو خذ نسخة احتياطية.","All events live only in this browser. Share them by link or file, or back them up."],
 openEv:["فتح","Open"],addEv:["+ فعالية جديدة","+ New event"],editDet:["تعديل التفاصيل","Edit details"],rename:["إعادة تسمية","Rename"],duplicate:["نسخ","Duplicate"],exportEv:["تصدير ملف","Export file"],shareEv:["مشاركة الفعالية","Share event"],
 current:["الحالية","Current"],updated:["آخر تعديل","Last edited"],progress:["الإنجاز","Progress"],backupAll:["نسخة احتياطية لكل الفعاليات","Back up all events"],
 importF:["استيراد فعالية أو نسخة احتياطية","Import event or backup"],deleteQ:["حذف هذه الفعالية نهائياً من هذا المتصفح؟","Permanently delete this event from this browser?"],
 deleteAllQ:["حذف كل الفعاليات من هذا المتصفح؟","Delete all events from this browser?"],deleteAll:["حذف الكل","Delete all"],confirm:["تأكيد","Confirm"],
 shareEvT:["مشاركة الفعالية كاملة","Share the full event"],shareEvSub:["يستلم الطرف الآخر الفعالية بكل بياناتها: البنود والملّاك والسعة والمخاطر وRACI والخريطة وسجل يوم الفعالية والدروس.","The recipient gets the whole event: items, owners, capacity, risks, RACI, map, event-day log and lessons."],
 byLink:["برابط","By link"],byFile:["بملف","By file"],copyLink:["نسخ الرابط","Copy link"],waLink:["إرسال الرابط بواتساب","Send link via WhatsApp"],
 dlFile:["تنزيل ملف .json","Download .json file"],shareFile:["مشاركة الملف…","Share file…"],linkLong:["الرابط طويل، والأفضل المشاركة بملف","The link is long; sharing a file is better"],
 linkNote:["الرابط يحمل البيانات نفسها ولا يمرّ بأي خادم. من يفتحه يختار إضافتها إلى متصفحه.","The link carries the data itself and passes through no server. Whoever opens it chooses to add it to their browser."],
 incoming:["فعالية مشتركة معك","An event was shared with you"],addNew:["إضافة كفعالية جديدة","Add as a new event"],replace:["استبدال النسخة الموجودة","Replace existing copy"],
 existsNote:["لديك نسخة من هذه الفعالية بالفعل.","You already have a copy of this event."],imported:["تمت الإضافة","Added"],badLink:["الرابط غير صالح أو تالف","The link is invalid or damaged"],
 backupDone:["تم استيراد",
 "Imported"],eventsWord:["فعاليات","events"],waMsg:["فعالية مشتركة عبر دليل مدير الحشود (CMEC):","Event shared via the Crowd Manager Guide (CMEC):"]
});
const APP_URL="https://alioh.github.io/CMEC/";
function baseURL(){return location.protocol.startsWith("http")?location.origin+location.pathname:APP_URL}
function b64url(bytes){let s="";for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function unb64url(s){s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return b64ToBytes(s)}
async function pack(obj){const raw=new TextEncoder().encode(JSON.stringify(obj));if(!window.CompressionStream)return"j"+b64url(raw);
 const cs=new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"));return"z"+b64url(new Uint8Array(await new Response(cs).arrayBuffer()))}
async function unpack(s){const kind=s[0],bytes=unb64url(s.slice(1));let raw=bytes;
 if(kind==="z"){const ds=new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));raw=new Uint8Array(await new Response(ds).arrayBuffer())}
 return JSON.parse(new TextDecoder().decode(raw))}
function validEvent(e){return e&&typeof e==="object"&&e.profile&&e.items&&e.capacity&&e.risks&&e.raci}
function normalize(e){const b=blankEvent();const out={...b,...e};out.day={...b.day,...(e.day||{})};out.review={...b.review,...(e.review||{})};out.chain={...b.chain,...(e.chain||{})};return out}
function isPristine(x){return x&&!Object.keys(x.items||{}).length&&!x.profile.venue&&!x.profile.date&&!x.profile.manager&&[UI.untitled[0],UI.untitled[1]].includes(x.profile.name)&&!(x.day&&x.day.decisions.length)}
function addEvent(e,keepId){Object.values(store.events).forEach(x=>{if(isPristine(x))delete store.events[x.id]});e=normalize(JSON.parse(JSON.stringify(e)));if(!keepId||!store.events[e.id]){if(!keepId)e.id=uid()}e.updated=Date.now();store.events[e.id]=e;store.current=e.id;save();return e}
const _save=save;save=function(){const e=store.events&&store.events[store.current];if(e)e.updated=Date.now();_save();if(userActed&&!savedTracked&&e){savedTracked=true;track("plan_saved")}};
function fileName(e,ext){return `CMEC - ${e.profile.name||"event"}`.replace(/[\\/:*?"<>|]/g,"").slice(0,80)+"."+ext}
function eventFileBlob(e){return new Blob([JSON.stringify({cmec:1,type:"event",event:e},null,1)],{type:"application/json"})}

/* ---- events page ---- */
function eventsPage(){const list=Object.values(store.events).sort((a,b)=>(b.updated||0)-(a.updated||0));
 return `<section class="card"><div class="card-h"><div><div class="eyebrow">${list.length} ${t("eventsWord")}</div><h2>${t("events")}</h2></div>
 <div class="row"><button class="btn pri" data-act="newEvent">${t("addEv")}</button></div></div><p class="muted small" style="margin-top:0">${t("eventsSub")}</p>
 <div class="row"><button class="btn" data-act="backupAll">⬇ ${t("backupAll")}</button><label class="btn">⬆ ${t("importF")}<input type="file" accept=".json,application/json" id="impFile" class="hide" multiple></label>
 <button class="btn danger" data-act="deleteAll">${t("deleteAll")}</button></div></section>
 ${list.map(e=>{const s=stats(e);const pct=s.tot?Math.round(s.done*100/s.tot):0;const c=calc(e.capacity);const cur=e.id===store.current;
 return `<section class="card" style="${cur?"border-color:var(--primary2);border-width:2px":""}"><div class="card-h"><div style="min-width:0;flex:1">
 ${cur?`<span class="pill oos">${t("current")}</span>`:""}<h3 style="margin:4px 0 2px"><input data-rename="${e.id}" value="${esc(e.profile.name)}" aria-label="${t("rename")}" style="font-weight:700;font-size:17px;border-color:transparent;background:transparent;padding:4px 0"></h3>
 <div class="muted small">${[e.profile.venue,e.profile.date&&e.profile.date.replace("T"," ")].filter(Boolean).map(esc).join(" · ")||"—"}</div></div>
 <button class="btn pri" data-openev="${e.id}">${t("openEv")}</button></div>
 <div class="grid"><div class="kpi"><span class="k">${t("progress")}</span><b><bdi dir="ltr">${pct}%</bdi></b><div class="bar"><i style="width:${pct}%"></i></div></div>
 <div class="kpi"><span class="k">${t("crit")}</span><b><bdi dir="ltr">${s.cd} / ${s.ct}</bdi></b></div><div class="kpi"><span class="k">${t("approved")}</span><b>${fmt(c.approved)}</b></div>
 <div class="kpi"><span class="k">${t("updated")}</span><b style="font-size:15px">${e.updated?new Date(e.updated).toLocaleString(L?"en-GB":"ar-SA-u-nu-latn"):"—"}</b></div></div>
 <div class="row" style="margin-top:12px"><button class="btn share" data-shareev="${e.id}">⤴ ${t("shareEv")}</button><button class="btn" data-editev="${e.id}">✎ ${t("editDet")}</button><button class="btn" data-dupev="${e.id}">${t("duplicate")}</button>
 <button class="btn" data-expev="${e.id}">⬇ ${t("exportEv")}</button><button class="btn danger" data-delev="${e.id}">${t("del1")}</button></div></section>`}).join("")}`}

/* ---- modals ---- */
function modal(html){const m=$("#modal");m.innerHTML=`<div class="sheet">${html}</div>`;m.classList.remove("hide")}
function closeModal(){const m=$("#modal");m.classList.add("hide");m.innerHTML="";shareState=null}
function confirmBox(msg,onYes){modal(`<h3 style="margin-top:0">${esc(msg)}</h3><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-close>${t("cancel")}</button><button class="btn pri" id="cfYes" style="background:var(--red);border-color:var(--red)">${t("confirm")}</button></div>`);
 $("#cfYes").onclick=()=>{closeModal();onYes()}}
let evShare=null;
async function openEventShare(id){const e=store.events[id];if(!e)return;
 modal(`<div class="card-h"><div><div class="eyebrow">${t("shareEvT")}</div><h3 style="margin:0">${esc(e.profile.name)}</h3></div><button class="btn x" data-close aria-label="${t("close")}">✕</button></div>
 <p class="small muted" style="margin-top:0">${t("shareEvSub")}</p><h3>🔗 ${t("byLink")}</h3><div id="lnk" class="small muted">…</div>
 <div class="share-grid" style="margin-top:8px"><button class="btn wa" data-evsh="wa">${t("waLink")}</button><button class="btn" data-evsh="copy">${t("copyLink")}</button>
 ${navigator.share?`<button class="btn pri" data-evsh="nlink" style="grid-column:1/-1">⤴ ${t("native")}</button>`:""}</div>
 <p class="small muted">${t("linkNote")}</p><h3>📄 ${t("byFile")}</h3><div class="share-grid"><button class="btn" data-evsh="file">⬇ ${t("dlFile")}</button>${navigator.share?`<button class="btn" data-evsh="nfile">⤴ ${t("shareFile")}</button>`:""}</div>`);
 const url=baseURL()+"#share="+await pack(e);evShare={e,url};
 $("#lnk").innerHTML=`<input readonly value="${esc(url)}" style="font-size:12px" onclick="this.select()">${url.length>30000?`<div class="banner lvl-orange" style="margin-top:6px">${t("linkLong")}</div>`:""}`}
async function doEventShare(k){const s=evShare;if(!s)return;const e=s.e;
 if(k==="wa"){window.open("https://wa.me/?text="+encodeURIComponent(t("waMsg")+" "+e.profile.name+"\n"+s.url),"_blank","noopener");return}
 if(k==="copy"){try{await navigator.clipboard.writeText(s.url);toast(t("copied"))}catch(x){}return}
 if(k==="nlink"){try{await navigator.share({title:e.profile.name,text:t("waMsg")+" "+e.profile.name,url:s.url})}catch(x){}return}
 if(k==="file"){download(fileName(e,"json"),eventFileBlob(e));toast(t("downloaded"));return}
 if(k==="nfile"){const f=new File([eventFileBlob(e)],fileName(e,"json"),{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:e.profile.name});else download(f.name,f)}catch(x){}}}
function incomingBox(e){const s=stats(e);const exists=!!store.events[e.id];
 modal(`<div class="eyebrow">${t("incoming")}</div><h2 style="margin:4px 0">${esc(e.profile.name)}</h2><div class="muted small">${[e.profile.venue,e.profile.date&&e.profile.date.replace("T"," ")].filter(Boolean).map(esc).join(" · ")}</div>
 <div class="grid" style="margin:12px 0"><div class="kpi"><span class="k">${t("progress")}</span><b><bdi dir="ltr">${s.tot?Math.round(s.done*100/s.tot):0}%</bdi></b></div><div class="kpi"><span class="k">${t("approved")}</span><b>${fmt(calc(e.capacity).approved)}</b></div></div>
 ${exists?`<div class="banner lvl-orange">${t("existsNote")}</div>`:""}<div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn" data-close>${t("cancel")}</button>
 ${exists?`<button class="btn" id="inRep">${t("replace")}</button>`:""}<button class="btn pri" id="inNew">${t("addNew")}</button></div>`);
 $("#inNew").onclick=()=>{track("plan_created",{method:"import"});addEvent(e,false);closeModal();if(goTab("dash"))return;tab="dash";shell();toast(t("imported"))};
 if(exists)$("#inRep").onclick=()=>{const keep=e.id;store.events[keep]=normalize(e);store.current=keep;save();closeModal();if(goTab("dash"))return;tab="dash";shell();toast(t("imported"))}}
async function checkHash(){const cm=location.hash.match(/^#case=(\w+)$/);if(cm&&CASES[cm[1]]){if(PG.key!=="crowd-disasters"){location.replace(pageURL("crowd-disasters")+location.hash);return}tab="case:"+cm[1];refOpen=true;nav();render();return}
 const qt=location.hash.match(/^#topic=([\w-]+)$/);if(qt&&tab==="quiz"){const el=document.querySelector(`.qcard[data-qg="${qt[1]}"]`);if(el){el.scrollIntoView({block:"center"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600)}return}
 const m=location.hash.match(/^#share=(.+)$/);if(!m)return;history.replaceState(null,"",location.pathname+location.search);
 try{const e=await unpack(m[1]);if(!validEvent(e))throw 0;incomingBox(e)}catch(x){toast(t("badLink"))}}
function importFiles(files){let n=0;const jobs=[...files].map(f=>f.text().then(txt=>{const d=JSON.parse(txt);
  if(d&&d.cmec&&d.type==="backup"&&Array.isArray(d.events)){d.events.filter(validEvent).forEach(ev=>{addEvent(ev,true);n++})}
  else if(d&&d.cmec&&d.type==="event"&&validEvent(d.event)){if(files.length===1){incomingBox(d.event);n=-1}else{addEvent(d.event,false);n++}}
  else if(validEvent(d)){if(files.length===1){incomingBox(d);n=-1}else{addEvent(d,false);n++}}
  else throw 0}).catch(()=>toast("✕ "+f.name)));
 Promise.all(jobs).then(()=>{if(n>0){shell();toast(`${t("backupDone")} ${n} ${t("eventsWord")}`)}})}

/* ---- wiring ---- */
document.addEventListener("click",x=>{const b=x.target.closest("[data-openev],[data-editev],[data-shareev],[data-dupev],[data-expev],[data-delev],[data-evsh],[data-act=newEvent],[data-act=backupAll],[data-act=deleteAll]");if(!b)return;
 x.stopImmediatePropagation();const d=b.dataset;
 if(d.openev){store.current=d.openev;save();if(goTab("dash"))return;tab="dash";shell();window.scrollTo(0,0);return}
 if(d.editev){store.current=d.editev;save();tab="profile";shell();window.scrollTo(0,0);return}
 if(d.shareev){openEventShare(d.shareev);return}
 if(d.evsh){doEventShare(d.evsh);return}
 if(d.dupev){track("plan_created",{method:"duplicate"});const src=store.events[d.dupev];const n=addEvent(src,false);n.profile.name+=" (2)";save();tab="events";shell();return}
 if(d.expev){track("checklist_exported",{format:"json"});const e=store.events[d.expev];download(fileName(e,"json"),eventFileBlob(e));return}
 if(d.delev){confirmBox(t("deleteQ"),()=>{delete store.events[d.delev];if(store.current===d.delev)store.current=Object.keys(store.events)[0]||null;ensure();save();shell()});return}
 if(d.act==="newEvent"){track("plan_created",{method:"new"});const e=blankEvent();store.events[e.id]=e;store.current=e.id;tab="profile";save();shell();return}
 if(d.act==="backupAll"){track("checklist_exported",{format:"backup_json"});download(`CMEC backup ${new Date().toISOString().slice(0,10)}.json`,new Blob([JSON.stringify({cmec:1,type:"backup",created:Date.now(),events:Object.values(store.events)},null,1)],{type:"application/json"}));return}
 if(d.act==="deleteAll"){confirmBox(t("deleteAllQ"),()=>{store.events={};store.current=null;ensure();shell()});return}
},true);
document.addEventListener("input",x=>{const d=x.target.dataset;if(!d||!d.rename)return;x.stopImmediatePropagation();const e=store.events[d.rename];if(!e)return;e.profile.name=x.target.value;_save();
 const o=[...$("#eventSel").options].find(o=>o.value===d.rename);if(o)o.textContent=x.target.value},true);
document.addEventListener("change",x=>{if(x.target.id!=="impFile")return;x.stopImmediatePropagation();if(x.target.files.length)importFiles(x.target.files);x.target.value=""},true);
window.addEventListener("hashchange",checkHash);

document.addEventListener("toggle",ev_=>{const d=ev_.target;if(d.matches&&d.matches("details.grp[data-gk]")){d.open?openG.add(d.dataset.gk):openG.delete(d.dataset.gk);saveOG()}},true);
load();L=PG.lang==="en"?1:0;tab=PG.tab;try{const nt=(performance.getEntriesByType("navigation")[0]||{}).type;const v=["reload","back_forward"].includes(nt)?JSON.parse(sessionStorage.getItem("cmec.view")||"null"):null;if(v&&v.k===PG.key&&v.t&&v.t!==PG.tab&&!TAB_PAGE[v.t]&&(["events","profile","guide","ref"].includes(v.t)||/^p\d$/.test(v.t)||(v.t.startsWith("case:")&&CASES[v.t.slice(5)])))tab=v.t}catch(x){}if(tab==="quiz")guideOpen=true;if(tab==="cases"||tab.startsWith("case:"))refOpen=true;ensure();shell();checkHash();
