/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Branding & Navigation
    "brand.title": "Ahmed Samir",
    "brand.subtitle": "Lecturer",
    "nav.experience": "Experience & CV",
    "nav.skills": "Skills Grid",
    "nav.services": "Industrial Services",
    "nav.lab": "Interactive Student Lab",
    "nav.teaching": "Teaching Philosophy",
    "nav.projects": "Key Projects",
    "nav.courses": "My Courses",
    "nav.lms": "LMS Integration",
    "nav.gallery": "Gallery",
    "nav.certificates": "Certificates",
    "nav.contact": "Contact",
    "nav.downloadCV": "Download CV",
    "nav.exportJSON": "Export JSON",

    // Track Filter Labels
    "track.all": "Unified View",
    "track.academic": "Academic & Pedagogy",
    "track.automotive": "Automotive Training",

    // Hero Section
    "hero.hi": "Hi, I'm",
    "hero.all.badge": "Hybrid Specialist",
    "hero.all.title":
      "Chalk & Wrench: Bridging Classroom Theory & Engine Diagnostics",
    "hero.all.subtitle":
      "Automotive Engineer & Lecturer Assistant",
    "hero.all.tagline":
      "Unifying Academic Pedagogy and Hands-On Workshop Mechanics",
    "hero.all.cta": "Explore Student Diagnostics Lab",

    "hero.academic.badge": "Higher Education & Tutorials",
    "hero.academic.title":
      "Nurturing Engineering Curiosity Through Rigorous Theory",
    "hero.academic.subtitle":
      "Lecturer's Assistant & Undergraduate Laboratory Advisor",
    "hero.academic.tagline":
      "Thermodynamics Recitations, Vehicle Dynamics, & Academic Curricula",
    "hero.academic.cta": "View Academic Resume",

    "hero.automotive.badge": "Hands-On Workshop Mastery",
    "hero.automotive.title":
      "Mastering the Mechanics of Modern Diagnostic Power",
    "hero.automotive.subtitle":
      "Automotive Technology Instructor & Technical Workshop Trainer",
    "hero.automotive.tagline":
      "Computerized Scanning, OBD-II Telemetry, and High-Voltage Safety",
    "hero.automotive.cta": "Launch Engine Misfire Sim",
    "hero.hireMe": "Hire Me / Services",
    "hero.aboutMe":
      "Highly accomplished Systems Engineer bridging the gap between heavy industrial turbo-machinery and advanced autonomous robotics platforms. Recognized as an international robotics coach and national champion, with extensive expertise spanning embedded firmware execution (C/C++), structural finite element analysis (ANSYS), and custom hardware prototyping (Altium). Formally certified in industrial safety operations within the Egyptian petroleum sector.",
    "hero.location": "Cairo, Egypt",
    "hero.highlightsTitle": "Career Highlights at a Glance",
    "hero.highlight1": "1st Place National Champion & Top 16 Worldwide | World Robot Olympiad (WRO)",
    "hero.highlight2": "National Team Head Coach | International RoboGames (California, USA)",
    "hero.highlight3": "Academic Excellence | A+ Grade Humanoid Robotics Graduation Capstone",
    "hero.highlight4": "Certified Industrial Professional | OGS / NAIT HSE Safety Diploma (ID: 513888)",

    // Academic Philosophy & Teaching Statement
    "teaching.badge": "Academic Philosophy",
    "teaching.title": "Teaching Statement & Pedagogy",
    "teaching.intro":
      "Ahmed’s approach to mechatronics and mechanical engineering drawing is founded on active experimentation, industry-guided curriculum standards, and dynamic lab simulations.",
    "teaching.beliefs": "Pedagogical Core Beliefs",
    "teaching.clickPillar":
      "Click a pillar to view core teaching methodologies",
    "teaching.blueprint": "Teaching Philosophy Blueprint",
    "teaching.institutions": "AAST & Polytechnic Bahrain",
    "teaching.deliveredTitle": "Delivered Undergraduate Courses",
    "teaching.deliveredSubtitle":
      "12 foundational and high-level engineering modules instructed",
    "teaching.searchPlaceholder": "Search course or code...",
    "teaching.noCourses": "No matching courses found.",
    "teaching.potentialTitle": "Potential & Advanced Target Modules",
    "teaching.potentialSubtitle":
      "Deep mechatronics background qualifies Ahmed for high-level specialized engineering delivery",

    // Teaching pillars (detailed)
    "pillar.active.title": "Active Learning",
    "pillar.active.desc":
      "Technical skills and concepts cannot be fully grasped by students without putting them into practice, seeking new knowledge and facing difficulties.",
    "pillar.active.b1":
      "Establish a conducive laboratory and classroom setting that fosters students' ability to readily identify and comprehend complex mechatronics concepts.",
    "pillar.active.b2":
      "Design practical exercises that enable students to physically construct, participate in, code, and gain a deeper understanding of theoretical topics.",
    "pillar.active.b3":
      "Ensure class materials and real-world examples enable students to apply physical theories directly to hands-on scenarios.",
    "pillar.active.b4":
      "Fosters collaboration and peer-to-peer experimentation to test innovative solutions and ideas.",

    "pillar.engage.title": "Engagement",
    "pillar.engage.desc":
      "Through active student involvement, enthusiasm, and structured communication, I enhance comprehension and build self-assurance in learners.",
    "pillar.engage.b1":
      "Conduct live exercises and interactive demonstrations in front of classes to boost student involvement and confidence.",
    "pillar.engage.b2":
      "Incorporate live breadboard prototyping and code debugging with active, commentary-driven explanation of logical reasoning.",
    "pillar.engage.b3":
      "Provide rich laboratory tutorials and organize direct industrial visits to strategic automotive and manufacturing partners.",
    "pillar.engage.b4":
      "Use enjoyable, engaging demonstrations of manufacturing techniques to showcase their pivotal role in the production lifecycle.",

    "pillar.community.title": "Community",
    "pillar.community.desc":
      "A classroom should be a cohesive and collaborative space where students' ethical and leadership growth is nurtured alongside technical skills.",
    "pillar.community.b1":
      "Create a supportive mechatronics environment that encourages students to think thoroughly, work efficiently, and take ownership of their designs.",
    "pillar.community.b2":
      "Utilize collaborative assignments (e.g., individual team members sketch and fabricate different system components, then assemble them collectively) to build teamwork and managerial skills.",
    "pillar.community.b3":
      "Promote active project roles like leading collegiate Formula Student teams to cultivate ethics, holistic thinking, and professional responsibility.",
    "pillar.community.b4":
      "Foster a welcoming environment for all students to achieve higher educational goals and prepare them for the modern engineering workforce.",

    // Experience section
    "experience.badge": "Chronology",
    "experience.title": "Professional Experience",
    "experience.intro":
      "A dual-track career trajectory spanning prestigious higher education institutions and premium mechanical workshops.",
    "experience.downloadFull": "Download Full Academic & Tech CV",
    "experience.skillsTitle": "Competencies Acquired:",
    "experience.gainedTitle": "Key Contributions & Gained Skills:",

    // Skills section
    "skills.badge": "Abilities Matrix",
    "skills.title": "Engineering & Pedagogical Skills",
    "skills.intro":
      "Ahmed’s combined expertise across dual domains. Filter by career track above to highlight specific strengths.",
    "skills.legend": "Proficiency Level Map",
    "skills.legend.advanced": "Advanced / Certified",
    "skills.legend.intermediate": "Intermediate / Expert",
    "skills.legend.beginner": "Core / Academic Foundation",

    // Interactive Lab section
    "lab.badge": "Gamified Diagnostics",
    "lab.title": "Interactive Student Lab",
    "lab.intro":
      "A mock OBD-II Fault Simulator designed for students. Choose a common automotive diagnostic scenario below, run the simulation, and explore how Ahmed teaches the diagnostic workflow.",
    "lab.selectPrompt": "Select a Diagnostic Lesson Scenario:",
    "lab.obdTelemetry": "Live OBD-II Telemetry Feed",
    "lab.engineStatus": "Virtual Engine Status",
    "lab.running": "RUNNING",
    "lab.stopped": "OFF / READY",
    "lab.misfireDetected": "MISFIRE DETECTED",
    "lab.systemCheck": "SYSTEM CHECK FAILED",
    "lab.canBus": "CAN BUS OVERLOAD",
    "lab.systemStable": "SYSTEM STABLE",
    "lab.diagnose": "Diagnose & Teach Scenario",
    "lab.diagnosticStrategy": "Pedagogical Explanation & Workflow",
    "lab.academicAngle": "Academic & Physics Recitation Angle",
    "lab.technicalExplanation": "Technical Workshop Scan & Telemetry",
    "lab.action": "Standard Field Repair Action",
    "lab.level": "Class Target Level",
    "lab.obdCode": "OBD DTC Code",

    // Projects Section
    "projects.badge": "Highlights",
    "projects.title": "Key Projects",
    "projects.intro":
      "Selected designs, teaching modules, and workshop layouts constructed by Ahmed Samir.",
    "projects.all": "All Projects",
    "projects.educational": "Academic",
    "projects.automotive": "Automotive",
    "projects.viewDetails": "View Details & Outcomes",
    "projects.outcomesTitle": "Project Outcomes & Student Impact",
    "projects.close": "Close",

    // Contact Section
    "contact.badge": "Collaboration",
    "contact.title": "Get In Touch",
    "contact.intro":
      "Interested in collaborating on mechatronics curricula, student workshops, or premium vehicle restoration projects? Leave a message below.",
    "contact.info": "Contact Information",
    "contact.locTitle": "Current Academic & Workshop Bases",
    "contact.locAAST": "Alexandria, Egypt (AASTMT Campus)",
    "contact.locBahrain": "Isa Town, Kingdom of Bahrain (Polytechnic)",
    "contact.formTitle": "Send a Message",
    "contact.name": "Your Name",
    "contact.email": "Your Email",
    "contact.subject": "Subject",
    "contact.msg": "Message",
    "contact.sending": "Sending...",
    "contact.send": "Send Message",
    "contact.success": "Thank you! Your message has been sent successfully.",
    "contact.error": "Something went wrong. Please try again.",

    // Theme selector tooltip
    "theme.selector": "Select Canvas Vibe Preset",
    "motion.title": "Motion & Animations",
    "motion.desc": "Reduce screen motion for accessibility",
    "motion.toggle": "Animations Toggle",
    "read.time": "read",
  },
  ar: {
    // Branding & Navigation
    "brand.title": "أحمد سمير",
    "brand.subtitle": "محاضر",
    "nav.experience": "الخبرة والمسار المهني",
    "nav.skills": "مصفوفة المهارات",
    "nav.services": "الخدمات الصناعية",
    "nav.lab": "المختبر التفاعلي للطلاب",
    "nav.teaching": "الفلسفة التعليمية",
    "nav.projects": "المشاريع الرئيسية",
    "nav.courses": "المقررات الدراسية",
    "nav.lms": "ربط أنظمة التعلم",
    "nav.gallery": "معرض الصور",
    "nav.certificates": "الشهادات والاعتمادات",
    "nav.contact": "تواصل معي",
    "nav.downloadCV": "تحميل السيرة الذاتية",
    "nav.exportJSON": "تصدير JSON",

    // Track Filter Labels
    "track.all": "عرض شامل متكامل",
    "track.academic": "الأكاديمي والتدريس",
    "track.automotive": "التدريب العملي للسيارات",

    // Hero Section
    "hero.hi": "مرحباً، أنا",
    "hero.all.badge": "أخصائي هندسة هجينة",
    "hero.all.title":
      "الطباشير والمفتاح: الربط بين النظريات وتفتيش محركات السيارات",
    "hero.all.subtitle":
      "مهندس سيارات ومساعد محاضر",
    "hero.all.tagline":
      "توحيد العلوم الأكاديمية والمهارات التطبيقية في الورش الهندسية",
    "hero.all.cta": "استكشف مختبر تشخيص الأعطال للطلاب",

    "hero.academic.badge": "التعليم العالي والمحاضرات",
    "hero.academic.title":
      "تنمية الشغف الهندسي من خلال النظريات الدقيقة والعملية",
    "hero.academic.subtitle":
      "مساعد عضو هيئة تدريس ومشرف مختبرات لطلاب البكالوريوس",
    "hero.academic.tagline":
      "محاضرات الديناميكا الحرارية، ديناميكا المركبات، والمناهج الأكاديمية",
    "hero.academic.cta": "عرض السيرة الذاتية الأكاديمية",

    "hero.automotive.badge": "إتقان الورش والتدريب الميداني",
    "hero.automotive.title":
      "السيطرة التامة على ميكانيكا تشخيص الأعطال الحديثة",
    "hero.automotive.subtitle":
      "مدرب تكنولوجيا السيارات وخبير الورش الفنية المتخصصة",
    "hero.automotive.tagline":
      "الفحص بالكمبيوتر، قراءات OBD-II، وإجراءات السلامة للجهد العالي",
    "hero.automotive.cta": "تشغيل محاكي أعطال المحركات",
    "hero.hireMe": "وظفني / خدمات الاستشارة",
    "hero.aboutMe":
      "مهندس أنظمة ذو كفاءة عالية يسد الفجوة بين الآلات الصناعية الثقيلة ومنصات الروبوتات المستقلة المتقدمة. معترف بي كمدرب روبوتات دولي وبطل وطني، ولدي خبرة واسعة تشمل تنفيذ البرامج الثابتة المدمجة (C/C++)، والتحليل الهيكلي للعناصر المحدودة (ANSYS)، وتصميم الأجهزة المخصصة (Altium). معتمد رسمياً في عمليات السلامة الصناعية داخل قطاع البترول المصري.",
    "hero.location": "القاهرة، مصر",
    "hero.highlightsTitle": "أبرز المحطات المهنية",
    "hero.highlight1": "المركز الأول كبطل وطني وضمن أفضل 16 عالمياً | الأولمبياد العالمي للروبوت (WRO)",
    "hero.highlight2": "المدير الفني للمنتخب الوطني | مسابقات روبوجيمز الدولية (كاليفورنيا، الولايات المتحدة)",
    "hero.highlight3": "التميز الأكاديمي | تقدير امتياز (A+) في مشروع التخرج لبرمجة روبوت بشري",
    "hero.highlight4": "محترف صناعي معتمد | دبلوم السلامة والصحة المهنية من OGS / NAIT (رقم الاعتماد: 513888)",

    // Academic Philosophy & Teaching Statement
    "teaching.badge": "الفلسفة الأكاديمية",
    "teaching.title": "فلسفة التدريس ومنهجية التعليم",
    "teaching.intro":
      "يرتكز نهج أحمد في تدريس الميكاترونكس والرسم الهندسي الميكانيكي على التجربة النشطة، وتطبيق معايير المناهج الصناعية المتكاملة، ومحاكاة المختبرات الحركية.",
    "teaching.beliefs": "المبادئ والركائز التعليمية",
    "teaching.clickPillar":
      "انقر على أحد الركائز لعرض منهجيات التدريس الأساسية المعتمدة",
    "teaching.blueprint": "مخطط الفلسفة التعليمية والتربوية",
    "teaching.institutions": "الأكاديمية العربية للعلوم وبوليتكنك البحرين",
    "teaching.deliveredTitle": "المقررات الدراسية التي قمت بتدريسها",
    "teaching.deliveredSubtitle":
      "١٢ مادة هندسية أساسية ومتقدمة تم الإشراف عليها وشرحها",
    "teaching.searchPlaceholder": "البحث عن مادة أو كود المقرر الدراسية...",
    "teaching.noCourses": "لم يتم العثور على مقررات دراسية تطابق بحثك.",
    "teaching.potentialTitle": "المقررات المقترحة والمستهدفة للتوصيل",
    "teaching.potentialSubtitle":
      "الخلفية العميقة في الميكاترونكس تؤهل أحمد لتقديم مناهج هندسية متخصصة عالية المستوى",

    // Teaching pillars (detailed)
    "pillar.active.title": "التعلم النشط والفعال",
    "pillar.active.desc":
      "المهارات التقنية والمفاهيم الهندسية لا يمكن استيعابها بالكامل دون الممارسة الفعلية، والبحث المستمر، ومواجهة التحديات المباشرة.",
    "pillar.active.b1":
      "تأسيس بيئة مختبر وفصل مريحة تعزز قدرة الطلاب على استيعاب وتحديد مفاهيم الميكاترونكس المعقدة بوضوح.",
    "pillar.active.b2":
      "تصميم تمارين عملية تتيح للطلاب البناء المادي، المشاركة، البرمجة، والتعمق في فهم النظريات الهندسية.",
    "pillar.active.b3":
      "ضمان توافق المواد الدراسية والأمثلة الواقعية مع النظريات الفيزيائية المطبقة مباشرة على سيناريوهات حية.",
    "pillar.active.b4":
      "تشجيع العمل الجماعي والتجريب لتبادل الأفكار واختبار الحلول الابتكارية المتقدمة.",

    "pillar.engage.title": "المشاركة والتفاعل التام",
    "pillar.engage.desc":
      "من خلال إشراك الطلاب الفعال، وبناء روح الحماس والتواصل المنظم، أساهم في تطوير الفهم الفني وتعزيز ثقة المتعلم بنفسه.",
    "pillar.engage.b1":
      "تقديم تدريبات وعروض حية تفاعلية أمام الطلاب لبناء الشغف والثقة في التطبيق الميداني المباشر.",
    "pillar.engage.b2":
      "تطبيق النمذجة المباشرة للدوائر الإلكترونية واكتشاف الأخطاء البرمجية بالتزامن مع شرح منطقي تفصيلي.",
    "pillar.engage.b3":
      "توفير أدلة وكتيبات تعليمية ثرية وتنظيم زيارات صناعية ميدانية للشركاء الاستراتيجيين بمصانع السيارات.",
    "pillar.engage.b4":
      "استخدام تجارب وأساليب تصنيع ممتعة وجذابة لتوضيح دورها المحوري والأساسي في خطوط الإنتاج والإنشاء.",

    "pillar.community.title": "بيئة مجتمعية وتنمية المهارات",
    "pillar.community.desc":
      "يجب أن يكون الفصل الدراسي مساحة متماسكة وتعاونية يتم فيها رعاية نمو الطلاب القيادي والأخلاقي جنباً إلى جنب مع المهارات الفنية.",
    "pillar.community.b1":
      "خلق بيئة ميكاترونكس مشجعة تدفع الطلاب للتفكير بعمق، والعمل بكفاءة، وتولي المسؤولية الكاملة لتصميماتهم.",
    "pillar.community.b2":
      "توظيف المهام الجماعية المشتركة (مثل قيام الطلاب بتصميم وتصنيع أجزاء مختلفة من نظام ميكانيكي ثم تركيبها معاً) لتعزيز القيادة.",
    "pillar.community.b3":
      "دعم الأدوار النشطة مثل قيادة فرق الطلاب المشاركة بمسابقات فورمولا ستيودنت العالمية لتنمية الأخلاق المهنية والمسؤولية.",
    "pillar.community.b4":
      "توفير مناخ ترحيبي لجميع الطلاب لتحقيق أهدافهم التعليمية العليا وإعدادهم بكفاءة لسوق العمل الهندسي الحديث.",

    // Experience section
    "experience.badge": "التسلسل الزمني",
    "experience.title": "الخبرة المهنية والعملية",
    "experience.intro":
      "مسار مهني مزدوج يجمع بين التدريس في كبرى المؤسسات الأكاديمية والعمل التطبيقي بورش السيارات المتقدمة.",
    "experience.downloadFull": "تحميل السيرة الذاتية المهنية والأكاديمية",
    "experience.skillsTitle": "الكفاءات المكتسبة:",
    "experience.gainedTitle": "المساهمات والمهارات المكتسبة الرئيسية:",

    // Skills section
    "skills.badge": "مصفوفة القدرات",
    "skills.title": "المهارات الهندسية والتربوية",
    "skills.intro":
      "الخبرات والمهارات المجمعة لأحمد سمير عبر كلا المجالين. حدد المسار المهني من الأعلى لتصفية نقاط القوة.",
    "skills.legend": "مستويات إتقان المهارات",
    "skills.legend.advanced": "مستوى متقدم / معتمد",
    "skills.legend.intermediate": "مستوى متوسط / خبير",
    "skills.legend.beginner": "أساسيات / أساس أكاديمي",

    // Interactive Lab section
    "lab.badge": "محاكاة تشخيصية تفاعلية",
    "lab.title": "مختبر الطلاب التفاعلي",
    "lab.intro":
      "محاكي تفاعلي لأعطال السيارات (OBD-II) مخصص للطلاب. اختر سيناريو من الأعطال الشائعة أدناه، وقم بتشغيل الفحص التفاعلي لرؤية كيفية تدريس أحمد لخطوات كشف العطل وإصلاحه.",
    "lab.selectPrompt": "اختر سيناريو العطل التعليمي:",
    "lab.obdTelemetry": "قراءات وبيانات OBD-II الحية",
    "lab.engineStatus": "حالة المحرك الافتراضية",
    "lab.running": "يعمل بنشاط",
    "lab.stopped": "مغلق / جاهز للبدء",
    "lab.misfireDetected": "تم رصد خلل في الإشعال",
    "lab.systemCheck": "فشل فحص النظام",
    "lab.canBus": "حمل زائد على شبكة CAN BUS",
    "lab.systemStable": "النظام مستقر تماماً",
    "lab.diagnose": "تشغيل محاكاة وشرح العطل",
    "lab.diagnosticStrategy": "الشرح والمنهجية التربوية للطلاب",
    "lab.academicAngle": "المنظور الأكاديمي والفيزيائي للعطل",
    "lab.technicalExplanation": "الفحص الفني وقراءات أجهزة الورشة",
    "lab.action": "إجراء الإصلاح الفني المعتمد ميكانيكياً",
    "lab.level": "مستوى الطلاب المستهدف",
    "lab.obdCode": "كود عطل OBD DTC",

    // Projects Section
    "projects.badge": "أبرز الأعمال",
    "projects.title": "المشاريع الهندسية والعملية",
    "projects.intro":
      "مجموعة مختارة من التصميمات والمناهج التدريبية وتجهيز الورش المنجزة بواسطة المهندس أحمد سمير.",
    "projects.all": "كل المشاريع",
    "projects.educational": "المشاريع الأكاديمية",
    "projects.automotive": "مشاريع الورش والسيارات",
    "projects.viewDetails": "عرض تفاصيل المشروع والمخرجات",
    "projects.outcomesTitle": "مخرجات المشروع والأثر التعليمي على الطلاب",
    "projects.close": "إغلاق النافذة",

    // Contact Section
    "contact.badge": "التعاون المهني",
    "contact.title": "تواصل معي مباشرة",
    "contact.intro":
      "هل أنت مهتم بتطوير مناهج الميكاترونكس، ورش العمل الطلابية، أو مشاريع تجديد السيارات المتخصصة؟ اترك رسالة أدناه.",
    "contact.info": "معلومات الاتصال والقنوات",
    "contact.locTitle": "المقار الأكاديمية والميدانية الحالية",
    "contact.locAAST":
      "الإسكندرية، مصر (مقر الأكاديمية العربية للعلوم والتكنولوجيا)",
    "contact.locBahrain": "مدينة عيسى، مملكة البحرين (مقر بوليتكنك البحرين)",
    "contact.formTitle": "أرسل رسالة مباشرة",
    "contact.name": "الاسم الكامل",
    "contact.email": "البريد الإلكتروني",
    "contact.subject": "عنوان الرسالة",
    "contact.msg": "نص الرسالة",
    "contact.sending": "جاري الإرسال...",
    "contact.send": "إرسال الرسالة الآن",
    "contact.success":
      "شكراً جزيلاً! لقد تم إرسال رسالتك بنجاح وسوف يتم التواصل معك قريباً.",
    "contact.error": "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.",

    // Theme selector tooltip
    "theme.selector": "تغيير طابع وألوان اللوحة",
    "motion.title": "الحركة والرسوم المتحركة",
    "motion.desc":
      "تقليل حركة الشاشة لتسهيل القراءة لذوي الاحتياجات الخاصة والسرعة",
    "motion.toggle": "تفعيل/إلغاء الحركات",
    "read.time": "قراءة",
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("ahmed_portfolio_lang");
    return saved === "en" || saved === "ar" ? saved : "en";
  });

  useEffect(() => {
    localStorage.setItem("ahmed_portfolio_lang", language);
    // Apply layout direction based on active language
    const dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = language;

    // Add RTL class helper to body for specific conditional styling in other files if needed
    if (language === "ar") {
      document.body.classList.add("rtl-active");
    } else {
      document.body.classList.remove("rtl-active");
    }
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || translations["en"][key] || key;
  };

  const isRtl = language === "ar";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
