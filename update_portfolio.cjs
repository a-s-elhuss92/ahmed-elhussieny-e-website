const fs = require('fs');

let dataContent = fs.readFileSync('src/data.ts', 'utf8');

const oldExp1 = `      id: "exp1",
      role: "Instructor / Lecturer Assistant",
      organization: "Polytechnic Bahrain University",
      location: "Isa Town, Bahrain",
      period: "April 2026 - Present",
      track: "academic",
      responsibilities: [
        "Deliver professional lecture and laboratory instruction across the Mechanical (Automotive) Engineering curricula.",
        "Integrate the Problem-Based Learning (PBL) methodology utilising the structured '7-Step' PBL process to help students solve complex, real-world engineering challenges.",
        "Deliver hands-on instruction for core modules: DA6100 (Fundamentals of Automotive Technology), MDA6109 (Hybrid & Electric Vehicle Technology I), and DA6107 (Powertrain & Chassis Systems II).",
        "Provide active academic mentoring, direct applied undergraduate projects, and manage administrative, invigilation, and grading assessments.",
      ],`;

const newExp1 = `      id: "exp1",
      role: "Instructor / Lecturer Assistant",
      organization: "Polytechnic Bahrain University",
      location: "Isa Town, Bahrain",
      period: "April 2026 - Present",
      track: "academic",
      responsibilities: [
        "Instructed 100+ undergraduate students across core Hybrid & EV Powertrain modules using hands-on diagnostic loops, resulting in elevated technical proficiency and readiness for modern automotive workshop environments.",
        "Architected and implemented a Problem-Based Learning (PBL) curriculum utilising the structured '7-Step' PBL process, bridging advanced classroom theory with complex, real-world engineering troubleshooting.",
        "Delivered critical, applied instruction for DA6100 (Fundamentals of Automotive Technology), MDA6109 (Hybrid & Electric Vehicle Technology I), and DA6107 (Powertrain & Chassis Systems II), successfully transitioning students from basic mechanical concepts to advanced electronic controls.",
        "Spearheaded active academic mentoring and directed applied undergraduate projects, effectively streamlining administrative processes and invigilation to maintain high academic and grading standards.",
      ],`;

if (dataContent.includes(oldExp1)) {
  dataContent = dataContent.replace(oldExp1, newExp1);
  fs.writeFileSync('src/data.ts', dataContent, 'utf8');
  console.log("Successfully updated src/data.ts");
} else {
  console.log("Could not find oldExp1 in src/data.ts. Content mismatch.");
}

let langContent = fs.readFileSync('src/LanguageContext.tsx', 'utf8');

const oldAboutMeEn = `"hero.aboutMe":
      "People always ask me if I am an academic or a field engineer. The truth is, I don't see a difference. With an MSC from Cranfield and industrial experience as an ex-Mercedes-Benz engineer, my work bridges the exact gap between advanced theory and elite track execution. From EV system modeling and hydrogen fuel cells to CAD, CFD, and advanced workshop diagnostics, I don't just study the future of mobility, I build it. And as an educator, my job is to equip the next generation with the exact analytical and physical troubleshooting skills they need to lead the aerospace and automotive industries. We are solving complex mechanical challenges from the classroom straight to the workshop. If you are ready to build the future, class is in session.",`;

const newAboutMeEn = `"hero.aboutMe":
      "People always ask me if I am an academic or a field engineer. The truth is, I don't see a difference. With an M.Sc. from Cranfield, extensive Mercedes-Benz technical training, and hands-on robotics coaching, my work bridges the exact gap between high-level academic theory and elite workshop execution. From Problem-Based Learning (PBL) curriculum design and EV powertrain modeling to CAN/LIN-bus analysis and advanced diagnostics, I don't just study the future of mobility, I build it. As an educator, my job is to equip the next generation with both the analytical rigor and physical troubleshooting skills required to lead the automotive industry. We are solving complex mechanical challenges from the classroom straight to the workshop. If you are ready to build the future, class is in session.",`;

if (langContent.includes(oldAboutMeEn)) {
  langContent = langContent.replace(oldAboutMeEn, newAboutMeEn);
  fs.writeFileSync('src/LanguageContext.tsx', langContent, 'utf8');
  console.log("Successfully updated hero.aboutMe EN in src/LanguageContext.tsx");
} else {
  console.log("Could not find oldAboutMeEn in src/LanguageContext.tsx");
}

const oldAboutMeAr = `"hero.aboutMe":
      "كثيراً ما يسألني الناس عما إذا كنت أكاديمياً أم مهندساً ميدانياً. الحقيقة هي أنني لا أرى فرقاً. بفضل حصولي على درجة الماجستير من جامعة كرانفيلد وخبرتي الصناعية كمهندس سابق في مرسيدس بنز، فإن عملي يسد الفجوة الدقيقة بين النظرية المتقدمة والتنفيذ الفني عالي المستوى. من نمذجة أنظمة المركبات الكهربائية وخلايا وقود الهيدروجين إلى التصميم بمساعدة الحاسوب (CAD) وديناميكيات الموائع الحسابية (CFD) وتشخيصات الورش المتقدمة، أنا لا أدرس مستقبل النقل فحسب، بل أقوم ببنائه. وكأستاذ، فإن مهمتي هي تزويد الجيل القادم بالمهارات التحليلية والعملية الدقيقة التي يحتاجونها لقيادة صناعات الطيران والسيارات. نحن نحل التحديات الميكانيكية المعقدة بدءاً من قاعات الدراسة وصولاً إلى ورش العمل. إذا كنت مستعداً لبناء المستقبل، فقد بدأت الحصة.",`;

const newAboutMeAr = `"hero.aboutMe":
      "كثيراً ما يسألني الناس عما إذا كنت أكاديمياً أم مهندساً ميدانياً. الحقيقة هي أنني لا أرى فرقاً. بفضل حصولي على درجة الماجستير من جامعة كرانفيلد، وتدريبي التقني المتقدم في مرسيدس بنز، وخبرتي في تدريب الروبوتات، فإن عملي يسد الفجوة الدقيقة بين النظريات الأكاديمية العليا والتنفيذ الفني عالي المستوى في الورش. بدءاً من تصميم مناهج التعلم القائم على حل المشكلات (PBL) ونمذجة أنظمة نقل الحركة للسيارات الكهربائية، ووصولاً إلى تحليل شبكات CAN/LIN-bus وتشخيصات الأعطال المتقدمة، أنا لا أدرس مستقبل النقل فحسب، بل أقوم ببنائه. وكأستاذ، فإن مهمتي هي تزويد الجيل القادم بالدقة التحليلية والمهارات العملية لاستكشاف الأعطال وإصلاحها والتي يحتاجونها لقيادة صناعة السيارات. نحن نحل التحديات الميكانيكية المعقدة بدءاً من قاعات الدراسة وصولاً إلى ورش العمل. إذا كنت مستعداً لبناء المستقبل، فقد بدأت الحصة.",`;

if (langContent.includes(oldAboutMeAr)) {
  langContent = langContent.replace(oldAboutMeAr, newAboutMeAr);
  fs.writeFileSync('src/LanguageContext.tsx', langContent, 'utf8');
  console.log("Successfully updated hero.aboutMe AR in src/LanguageContext.tsx");
} else {
  console.log("Could not find oldAboutMeAr in src/LanguageContext.tsx");
}

