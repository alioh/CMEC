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
