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
