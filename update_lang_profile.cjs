const fs = require('fs');
let langContent = fs.readFileSync('src/LanguageContext.tsx', 'utf8');

const oldAboutMeEn = `"hero.aboutMe":
      "People always ask me if I am an academic or a field engineer. The truth is, I don't see a difference. With an M.Sc. from Cranfield, extensive Mercedes-Benz technical training, and hands-on robotics coaching, my work bridges the exact gap between high-level academic theory and elite workshop execution. From Problem-Based Learning (PBL) curriculum design and EV powertrain modeling to CAN/LIN-bus analysis and advanced diagnostics, I don't just study the future of mobility, I build it. As an educator, my job is to equip the next generation with both the analytical rigor and physical troubleshooting skills required to lead the automotive industry. We are solving complex mechanical challenges from the classroom straight to the workshop. If you are ready to build the future, class is in session.",`;

const newAboutMeEn = `"hero.aboutMe":
      "Highly accomplished Systems Engineer bridging the gap between heavy industrial turbo-machinery and advanced autonomous robotics platforms. Recognized as an international robotics coach and national champion, with extensive expertise spanning embedded firmware execution (C/C++), structural finite element analysis (ANSYS), and custom hardware prototyping (Altium). Formally certified in industrial safety operations within the Egyptian petroleum sector.",
    "hero.location": "Cairo, Egypt",
    "hero.highlightsTitle": "Career Highlights at a Glance",
    "hero.highlight1": "1st Place National Champion & Top 16 Worldwide | World Robot Olympiad (WRO)",
    "hero.highlight2": "National Team Head Coach | International RoboGames (California, USA)",
    "hero.highlight3": "Academic Excellence | A+ Grade Humanoid Robotics Graduation Capstone",
    "hero.highlight4": "Certified Industrial Professional | OGS / NAIT HSE Safety Diploma (ID: 513888)",`;

const oldAboutMeAr = `"hero.aboutMe":
      "كثيراً ما يسألني الناس عما إذا كنت أكاديمياً أم مهندساً ميدانياً. الحقيقة هي أنني لا أرى فرقاً. بفضل حصولي على درجة الماجستير من جامعة كرانفيلد، وتدريبي التقني المتقدم في مرسيدس بنز، وخبرتي في تدريب الروبوتات، فإن عملي يسد الفجوة الدقيقة بين النظريات الأكاديمية العليا والتنفيذ الفني عالي المستوى في الورش. بدءاً من تصميم مناهج التعلم القائم على حل المشكلات (PBL) ونمذجة أنظمة نقل الحركة للسيارات الكهربائية، ووصولاً إلى تحليل شبكات CAN/LIN-bus وتشخيصات الأعطال المتقدمة، أنا لا أدرس مستقبل النقل فحسب، بل أقوم ببنائه. وكأستاذ، فإن مهمتي هي تزويد الجيل القادم بالدقة التحليلية والمهارات العملية لاستكشاف الأعطال وإصلاحها والتي يحتاجونها لقيادة صناعة السيارات. نحن نحل التحديات الميكانيكية المعقدة بدءاً من قاعات الدراسة وصولاً إلى ورش العمل. إذا كنت مستعداً لبناء المستقبل، فقد بدأت الحصة.",`;

const newAboutMeAr = `"hero.aboutMe":
      "مهندس أنظمة ذو كفاءة عالية يسد الفجوة بين الآلات الصناعية الثقيلة ومنصات الروبوتات المستقلة المتقدمة. معترف بي كمدرب روبوتات دولي وبطل وطني، ولدي خبرة واسعة تشمل تنفيذ البرامج الثابتة المدمجة (C/C++)، والتحليل الهيكلي للعناصر المحدودة (ANSYS)، وتصميم الأجهزة المخصصة (Altium). معتمد رسمياً في عمليات السلامة الصناعية داخل قطاع البترول المصري.",
    "hero.location": "القاهرة، مصر",
    "hero.highlightsTitle": "أبرز المحطات المهنية",
    "hero.highlight1": "المركز الأول كبطل وطني وضمن أفضل 16 عالمياً | الأولمبياد العالمي للروبوت (WRO)",
    "hero.highlight2": "المدير الفني للمنتخب الوطني | مسابقات روبوجيمز الدولية (كاليفورنيا، الولايات المتحدة)",
    "hero.highlight3": "التميز الأكاديمي | تقدير امتياز (A+) في مشروع التخرج لبرمجة روبوت بشري",
    "hero.highlight4": "محترف صناعي معتمد | دبلوم السلامة والصحة المهنية من OGS / NAIT (رقم الاعتماد: 513888)",`;

if (langContent.includes(oldAboutMeEn)) {
  langContent = langContent.replace(oldAboutMeEn, newAboutMeEn);
}
if (langContent.includes(oldAboutMeAr)) {
  langContent = langContent.replace(oldAboutMeAr, newAboutMeAr);
}

fs.writeFileSync('src/LanguageContext.tsx', langContent, 'utf8');
console.log("Updated LanguageContext.tsx");
