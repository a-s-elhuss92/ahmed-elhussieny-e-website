/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Track, CVExperience } from "../types";
import { portfolioData } from "../data";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  GraduationCap,
  Award,
  BookOpen,
  Wrench,
  Upload,
  FileText,
  ChevronRight,
  X,
  Linkedin,
  RefreshCw,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";

// --- 3D Tilt Card Component ---
const TiltCard = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      <div style={{ transform: "translateZ(30px)" }}>
        {children}
      </div>
    </motion.div>
  );
};

interface ExperienceProps {
  currentTrack: Track;
  searchQuery?: string;
}

export default function Experience({ currentTrack, searchQuery = '' }: ExperienceProps) {
  const { language, t, isRtl } = useLanguage();
  const experiences = portfolioData.experiences;
  
  // Calculate min and max year
  const allYears = React.useMemo(() => {
    return experiences.flatMap((exp) => {
      const matches = exp.period.match(/\d{4}/g);
      if (!matches) return [new Date().getFullYear()];
      return matches.map(Number);
    });
  }, [experiences]);
  const minYear = Math.min(...allYears, 2010);
  const maxYear = Math.max(...allYears, new Date().getFullYear());
  
  const [yearFilter, setYearFilter] = React.useState<[number, number]>([minYear, maxYear]);

  const [uploadedCerts, setUploadedCerts] = React.useState<any[]>([]);
  const [selectedPdf, setSelectedPdf] = React.useState<any>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      const url = URL.createObjectURL(file);
      setUploadedCerts((prev) => [
        ...prev,
        {
          name: file.name,
          url,
          isPdf: true,
          body: isRtl ? "مستند مرفوع" : "Uploaded Document",
          year: new Date().getFullYear().toString(),
        },
      ]);
    }
  };

  // Localized certifications background
  const getLocalizedCertification = React.useCallback(
    (cert: any, idx: number) => {
      if (language !== "ar") return cert;

      const arCert = [
        {
          name: "شهادة درجة ماجستير العلوم في هندسة السيارات",
          body: "جامعة كرانفيلد، المملكة المتحدة",
          year: "٢٠٢٠",
          desc: "شهادة ماجستير موثقة ومصدقة بتقدير عام جيد جداً بمعدل ٦٥٪. تظهر السجلات الرسمية الحصول على درجات متميزة بمرتبة الشرف في مشروع تصميم هندسة السيارات (٧٦٪)، وتصميم المحركات (٦٧٪)، والأطروحة البحثية (٦٧٪) حول نمذجة خلايا وقود الهيدروجين للمركبات الثقيلة.",
        },
        {
          name: "أساسيات أنظمة تكييف الهواء والدورة التبريدية للمركبات",
          body: "التدريب العالمي لشركة مرسيدس-بنز",
          year: "٢٠١٦",
          desc: "فهم عميق لدورات التبريد ذات الضغط العالي والمنخفض، وفيزياء الضاغط، وديناميكيات تدفق صمامات التمدد، واستخدام أجهزة تشخيص مكيفات الهواء الحديثة.",
        },
        {
          name: "أساسيات كهرباء السيارات - الجزء ١: المعرفة الأساسية بالكهرباء",
          body: "التدريب العالمي لشركة مرسيدس-بنز",
          year: "٢٠١٦",
          desc: "تغطية قانون أوم، الدوائر الكهربائية، التوصيل المتعدد multiplexed wiring، قياسات المقاومة بالملتيميتر، وتطبيق تشخيص وفحص الدوائر الكهربائية للسيارات.",
        },
      ];

      if (arCert[idx]) return { ...cert, ...arCert[idx] };

      return {
        ...cert,
        name: cert.name,
        body:
          language === "ar" ? "التدريب العالمي لشركة مرسيدس-بنز" : cert.body,
        desc: cert.desc,
      };
    },
    [language],
  );

  // Group certificates
  const groupedCerts = React.useMemo(() => {
    const groups: Record<string, any[]> = {
      "Academic Degrees": [],
      "Mercedes-Benz Training": [],
      "Professional Development": [],
      "Uploaded Documents": [],
    };

    if (isRtl) {
      groups["درجات أكاديمية"] = groups["Academic Degrees"];
      delete groups["Academic Degrees"];
      groups["تدريب مرسيدس-بنز"] = groups["Mercedes-Benz Training"];
      delete groups["Mercedes-Benz Training"];
      groups["التطوير المهني"] = groups["Professional Development"];
      delete groups["Professional Development"];
      groups["مستندات مرفوعة"] = groups["Uploaded Documents"];
      delete groups["Uploaded Documents"];
    }

    const academicKey = isRtl ? "درجات أكاديمية" : "Academic Degrees";
    const mercedesKey = isRtl ? "تدريب مرسيدس-بنز" : "Mercedes-Benz Training";
    const professionalKey = isRtl ? "التطوير المهني" : "Professional Development";
    const uploadedKey = isRtl ? "مستندات مرفوعة" : "Uploaded Documents";

    portfolioData.certifications.forEach((rawCert, idx) => {
      const cert = getLocalizedCertification(rawCert, idx);
      const isMercedes =
        cert.body &&
        cert.body.toLowerCase().includes(isRtl ? "مرسيدس" : "mercedes");
      const isDegree = 
        (cert.name && cert.name.toLowerCase().includes("degree")) || 
        (cert.body && cert.body.toLowerCase().includes("university")) ||
        (cert.name && cert.name.toLowerCase().includes("درجة")) ||
        (cert.body && cert.body.toLowerCase().includes("جامعة"));

      if (isMercedes) {
        groups[mercedesKey].push(cert);
      } else if (isDegree) {
        groups[academicKey].push(cert);
      } else {
        groups[professionalKey].push(cert);
      }
    });

    uploadedCerts.forEach((cert) => {
      groups[uploadedKey].push(cert);
    });

    return groups;
  }, [language, isRtl, uploadedCerts, getLocalizedCertification]);

  // Filter based on selected track and search query
  const filteredExperiences = experiences.filter((exp) => {
    // 1. Filter by track
    let trackMatch = false;
    if (currentTrack === "all") trackMatch = true;
    else if (currentTrack === "academic") trackMatch = exp.track === "academic" || exp.track === "hybrid";
    else if (currentTrack === "automotive") trackMatch = exp.track === "automotive" || exp.track === "hybrid";
    
    // 2. Filter by search query
    let searchMatch = true;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const searchableText = `${exp.role} ${exp.organization} ${exp.location} ${exp.responsibilities.join(' ')}`.toLowerCase();
      searchMatch = searchableText.includes(q);
    }

    // 3. Filter by year range
    let yearMatch = false;
    const matches = exp.period.match(/\d{4}/g);
    if (matches) {
      const startY = parseInt(matches[0], 10);
      const endY = matches.length > 1 ? parseInt(matches[1], 10) : new Date().getFullYear();
      // An experience matches if its duration overlaps with the selected year filter range
      // (startY <= maxFilterYear && endY >= minFilterYear)
      yearMatch = startY <= yearFilter[1] && endY >= yearFilter[0];
    } else {
      yearMatch = true; // Fallback if no year parsed
    }

    return trackMatch && searchMatch && yearMatch;
  });

  // Limit to 3 items unless expanded
  const [isExpanded, setIsExpanded] = React.useState(false);
  const displayedExperiences = isExpanded ? filteredExperiences : filteredExperiences.slice(0, 3);

  // Dynamic Academic and Professional certifications/education lists
  const educationItems = portfolioData.education;
  const certificationItems = portfolioData.certifications;

  // Localized experiences list
  const [syncStatus, setSyncStatus] = React.useState<"idle" | "syncing" | "success" | "error">("idle");
  const [syncError, setSyncError] = React.useState<string | null>(null);
  
  const handleLinkedinSync = async () => {
    try {
      setSyncStatus("syncing");
      setSyncError(null);
      
      // 1. Fetch the OAuth URL from server
      const response = await fetch('/api/auth/url');
      if (!response.ok) {
        throw new Error('Failed to get auth URL. Check API setup.');
      }
      const { url } = await response.json();

      // 2. Open popup
      const authWindow = window.open(
        url,
        'oauth_popup',
        'width=600,height=700'
      );

      if (!authWindow) {
        throw new Error('Please allow popups for this site to connect your account.');
      }
    } catch (err: any) {
      setSyncStatus("error");
      setSyncError(err.message || "Failed to initialize sync");
    }
  };

  React.useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
        return;
      }
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        try {
          // Fetch data from LinkedIn via our server
          const syncRes = await fetch('/api/linkedin/sync');
          const data = await syncRes.json();
          if (!syncRes.ok) throw new Error(data.error || "Failed to sync");
          
          setSyncStatus("success");
          setTimeout(() => setSyncStatus("idle"), 5000);
          
          // Data would be applied here, but typically enterprise API access is needed for experience data.
          console.log("LinkedIn Data:", data);
          if (data.note) {
             alert(`LinkedIn Connected! ${data.note}`);
          }
        } catch (err: any) {
          setSyncStatus("error");
          setSyncError(err.message || "Sync failed");
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const getLocalizedExperience = (exp: CVExperience) => {
    if (language !== "ar") return exp;

    const arExperiences: Record<string, Partial<CVExperience>> = {
      exp1: {
        role: "مدرس مساعد ومحاضر ميكانيكي",
        organization: "جامعة بوليتكنك البحرين",
        location: "مدينة عيسى، البحرين",
        period: "أبريل ٢٠٢٦ - الحالي",
        responsibilities: [
          "تقديم شرح أكاديمي وتدريب عملي احترافي في مناهج هندسة السيارات والميكانيكا.",
          "تطبيق منهجية التعلم القائم على حل المشكلات (PBL) باستخدام عملية PBL المكونة من 7 خطوات لمساعدة الطلاب على حل تحديات هندسية حقيقية.",
          "تقديم شرح تطبيقي للمقررات الأساسية: أساسيات تكنولوجيا السيارات (DA6100)، وتكنولوجيا السيارات الكهربائية والهجينة (MDA6109)، وأنظمة نقل الحركة والشاسيه (DA6107).",
          "توجيه المشاريع التطبيقية للطلاب، ومتابعة الأنشطة الأكاديمية والتقييمات والامتحانات والدرجات الإدارية.",
        ],
        skillsGained: [
          "تعليم بأسلوب PBL",
          "السيارات الكهربائية والهجينة",
          "أنظمة الشاسيه",
          "تطوير المناهج",
          "توجيه وإرشاد الطلاب",
        ],
      },
      exp2: {
        role: "مدرس مساعد",
        organization: "جامعة الريادة للعلوم والتكنولوجيا",
        location: "مدينة السادات، مصر",
        period: "سبتمبر ٢٠٢٤ - مارس ٢٠٢٦",
        responsibilities: [
          "إعداد وتقديم المواد التعليمية والمناهج والمذكرات والواجبات لبرنامج ميكاترونكس السيارات.",
          "تدريس المقررات الأكاديمية الشاملة: الرسم الهندسي (ME111)، برمجة الكمبيوتر بلغة C++ (ELE171)، الديناميكا (BSC114)، الرياضيات ٢ (BSC112)، الرياضيات ٣ (BSC215)، الديناميكا الحرارية (ME223)، والبوابات المنطقية (ELE273).",
          "إدارة الجلسات المعملية المادية، وتنظيم المعارض التقنية، وتقييم مشاريع النمذجة الميكانيكية لجميع المستويات.",
          "تأسيس وتدريب وتوجيه أول فريق طلابي لجامعة الريادة للمشاركة في مسابقة فورميلا الطلاب (Formula Student) العالمية.",
        ],
        skillsGained: [
          "تدريب فورميلا الطلاب",
          "ديناميكا حرارية",
          "برمجة C++",
          "تصميم البوابات المنطقية",
          "إدارة الأنظمة التعليمية LMS",
        ],
      },
      exp3: {
        role: "مدرس مساعد ومعيد",
        organization: "الأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري",
        location: "الإسكندرية، مصر",
        period: "أكتوبر ٢٠٢٠ - أغسطس ٢٠٢٤",
        responsibilities: [
          "تدريس مساقات الهندسة الميكانيكية والميكاترونكس لطلاب البكالوريوس مع الإشراف على المعامل الحركية والإلكترونية.",
          "تقديم المساعدة الشاملة في تدريس: أساسيات الهندسة الكهربائية (EE238)، الرسم الهندسي الميكانيكي (ME252)، تحليل الإجهادات (ME274)، الأجهزة والقياسات (EE218)، وعمليات التصنيع ١ (EE218-MP).",
          "الإشراف على إعداد المعامل، وتوفير المساعدة والتقييم لمشاريع تخرج الطلاب المتميزة الحاصلة على تقديرات ممتازة.",
          "تصميم عروض توضيحية لبرامج التصميم AutoCAD لضمان الفهم العملي العميق للمفاهيم الهندسية المعقدة.",
        ],
        skillsGained: [
          "التدريس الأكاديمي",
          "تحليل الإجهادات",
          "أجهزة القياس والاستشعار",
          "تطبيق محاكاة CAD",
          "إرشاد مشاريع التخرج",
        ],
      },
      exp4: {
        role: "مهندس نمذجة الأنظمة وديناميكا المركبات",
        organization: "فريق فورميلا الطلاب بجامعة كرانفيلد",
        location: "كرانفيلد، المملكة المتحدة",
        period: "أكتوبر ٢٠١٩ - سبتمبر ٢٠٢٠",
        responsibilities: [
          "نمذجة وتصميم خلايا وقود الهيدروجين PEM للمركبات التجارية الثقيلة للمسافات الطويلة باستخدام نظام MATLAB/Simulink المحاكي.",
          "تحليل واختيار المعلمات التقنية ونمذجة تدفق الحرارة والكهرباء والكتلة لضمان الكفاءة والأداء الأمثل للنظام المبتكر.",
          "تطوير استراتيجيات التحكم وإدارة الطاقة لمحاكاة سيناريوهات التشغيل الميداني الواقعية للسيارات الهجينة والكهربائية بالكامل.",
        ],
        skillsGained: [
          "نمذجة MATLAB / Simulink",
          "خلايا وقود الهيدروجين",
          "ديناميكا السيارات الهجينة",
          "إدارة استهلاك الطاقة",
          "العمل البحثي المتقدم",
        ],
      },
      exp5: {
        role: "مهندس أنظمة معتمد وكبير أخصائيي التشخيص",
        organization: "مرسيدس-بنز مصر (جي بي غبور أوتو)",
        location: "القاهرة، مصر",
        period: "ديسمبر ٢٠١٨ - أكتوبر ٢٠١٩",
        responsibilities: [
          "القيام بالتشخيصات الفنية المتقدمة واستكشاف الأعطال الصعبة للأنظمة الإلكترونية المعقدة وشبكات CAN-bus/LIN-bus في سيارات مرسيدس-بنز الحديثة.",
          "تحليل وقراءة إشارات الحساسات المختلفة باستخدام راسم الإشارات Oscilloscope ثنائي القنوات وتحديث وبرمجة وحدات التحكم الإلكترونية في السيارات.",
          "قيادة فريق الفنيين الورشة وتقديم المشورة الفنية وإجراء تقييمات شاملة لمستويات كفاءة الإصلاحات ورضا العملاء.",
        ],
        skillsGained: [
          "تشخيصات Mercedes Xentry",
          "تحليل شبكات CAN/LIN-bus",
          "برمجة وحدات التحكم ECU",
          "استكشاف الأعطال الفنية",
          "خدمة وإصلاح سيارات مرسيدس",
        ],
      },
      exp6: {
        role: "مهندس صيانة وضمان سلامة الورش",
        organization: "مرسيدس-بنز مصر (جي بي غبور أوتو)",
        location: "القاهرة، مصر",
        period: "ديسمبر ٢٠١٦ - ديسمبر ٢٠١٨",
        responsibilities: [
          "هندسة بروتوكولات التشخيص الموحدة لتحسين جودة الإصلاحات وتحسين مؤشرات أداء الورش الإقليمية (KPIs) بنسبة ٨٪.",
          "استخدام أجهزة Mercedes Xentry Scopes ومسجلات بيانات OBD لإجراء استكشاف عميق لأعطال الدوائر الكهربائية والأنظمة الهيدروليكية ذات الضغط العالي.",
          "الإشراف على وتوجيه عمليات العمرات الميكانيكية للمحركات (بما في ذلك محركات مرسيدس M274 و M272 و M273 و M276 و M278) وإصلاح نواقل الحركة المباشرة.",
          "تطبيق إجراءات سلامة ورش العمل والتدريب الصارم مما ساهم في انخفاض موثق بنسبة ٥٨٪ في إصابات العمل.",
        ],
        skillsGained: [
          "عمرات وتوضيب المحركات",
          "أجهزة Mercedes Xentry Scopes",
          "إصلاح ناقل الحركة",
          "إجراءات السلامة والـ OSHA",
          "إدارة جودة الصيانة",
        ],
      },
      exp7: {
        role: "شريك مؤسس ومدير مشاريع",
        organization: "مؤسسة حلول المشاريع المتكاملة",
        location: "الإسكندرية، مصر",
        period: "يناير ٢٠٢١ - مايو ٢٠٢١",
        responsibilities: [
          "إدارة وتصميم مشاريع المنازل الذكية والأتمتة السكنية والتجارية كمهندس شريك معتمد لنظام KNX العالمي.",
          "رسم وتحضير المخططات الكهربائية التفصيلية وتوزيع التوصيلات ومخططات كابلات الطاقة والأتمتة باستخدام AutoCAD.",
          "توجيه فرق الفنيين ميدانياً، وإجراء الفحوصات والتشغيل التجريبي، وتقديم تدريبات الأتمتة المعتمدة للعملاء.",
        ],
        skillsGained: [
          "أتمتة KNX الذكية",
          "إدارة المشاريع الهندسية",
          "رسومات AutoCAD الكهربائية",
          "العمليات الميدانية",
          "إدارة رضا العملاء",
        ],
      },
      exp8: {
        role: "مدرب روبوتات وتعليم STEM",
        organization: "أكاديمية قادة الغد للأطفال والشباب",
        location: "الإسكندرية، مصر",
        period: "يونيو ٢٠١٦ - يونيو ٢٠١٩",
        responsibilities: [
          "تدريس وتوجيه الأطفال والشباب (أعمار ٤ - ١٧ سنة) في مجالات تصميم وبرمجة الروبوتات باستخدام LEGO NXT و LEGO EV3 و VEX Robotics.",
          "تدريب وتأطير الفرق الطلابية المشاركة في أولمبياد الروبوتات والـ STEM المحلية والدولية، مما عزز العمل الجماعي والتفكير المنطقي.",
        ],
        skillsGained: [
          "منهجية STEM التعليمية",
          "تصميم وبرمجة الروبوتات",
          "لغات برمجة C-based",
          "روبوتات LEGO Mindstorms",
          "الخطابة والعرض",
        ],
      },
    };

    const target = arExperiences[exp.id];
    return target ? { ...exp, ...target } : exp;
  };

  // Localized education background
  const getLocalizedEducation = (edu: any, idx: number) => {
    if (language !== "ar") return edu;

    const arEdu = [
      {
        ...edu,
        degree: "دكتوراه في الهندسة الميكانيكية",
        institution:
          "الأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري، الإسكندرية",
        period: "مايو ٢٠٢٣ - الحالي",
        notes:
          "البحث في المركبات ذاتية القيادة وديناميكا السوائل الحركية. المساقات الدراسية: التصميم الأمثل العددي، تصميم أنظمة السيارات، ديناميكا السوائل الحسابية المتقدمة (CFD)، التحليل الإحصائي التجريبي، المركبات ذاتية القيادة.",
        skillsGained: ["المركبات ذاتية القيادة", "ديناميكا السوائل", "CFD متقدم", "التحليل الإحصائي", "تصميم الأنظمة"]
      },
      {
        ...edu,
        degree: "ماجستير العلوم في هندسة السيارات",
        institution: "جامعة كرانفيلد، المملكة المتحدة",
        period: "أكتوبر ٢٠١٩ - سبتمبر ٢٠٢٠",
        notes:
          "التركيز على تهجين المركبات الكهربائية، ديناميكا السيارات، مجموعات نقل الحركة، التحكم، والمحاكاة الرقمية. أطروحة الماجستير حول نمذجة خلايا وقود الهيدروجين PEM للمركبات التجارية الثقيلة. المشروع الجماعي: إعادة التصميم المبتكر لسيارات الإسعاف التابعة لهيئة الصحة الوطنية البريطانية NHS.",
        skillsGained: ["تهجين المركبات الكهربائية", "ديناميكا السيارات", "نمذجة MATLAB/Simulink", "خلايا وقود الهيدروجين", "التحكم في مجموعة نقل الحركة"]
      },
      {
        ...edu,
        degree: "بكالوريوس الهندسة الميكانيكية (ميكاترونكس)",
        institution:
          "الأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري، الإسكندرية",
        period: "أكتوبر ٢٠١١ - أغسطس ٢٠١٦",
        notes:
          "تخرج بتقدير عام ممتاز مع مرتبة الشرف، وحاصل على منحة تفوق كاملة من الأكاديمية العربية. مشروع التخرج (امتياز مرتفع A+): تصميم وبرمجة روبوت ميكاترونكس يعتمد على مفاصل ميكانيكية مدعوم بمحركات سيرفو ذكية وتطبيق تحكم بنظام الأندرويد متصل بالبلوتوث.",
        skillsGained: ["الميكاترونكس", "تصميم الروبوتات", "محركات السيرفو الذكية", "التحكم بالبلوتوث", "تطبيقات الأندرويد"]
      },
    ];

    return arEdu[idx] || edu;
  };

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 transition-colors duration-500"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {isRtl
                ? "الخبرة المهنية والسيرة الذاتية"
                : "Professional Experience & CV"}
            </h2>
            
            <button
              onClick={handleLinkedinSync}
              disabled={syncStatus === "syncing"}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-600/30 text-blue-400 text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {syncStatus === "syncing" ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Linkedin className="h-4 w-4" />
              )}
              {isRtl ? "مزامنة مع لينكد إن" : "Sync with LinkedIn"}
            </button>
          </div>
          
          {syncError && (
             <div className="mb-4 text-sm text-red-400 bg-red-400/10 border border-red-400/20 py-2 px-4 rounded-lg inline-block">
               {syncError}
             </div>
          )}
          {syncStatus === "success" && (
             <div className="mb-4 text-sm text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 py-2 px-4 rounded-lg inline-block">
               {isRtl ? "متصل! انظر التنبيه." : "Connected! Check alert."}
             </div>
          )}

          <p className="mt-4 font-sans text-lg text-slate-400">
            {isRtl
              ? "مسار مهني مزدوج يجمع بين التدريس الجامعي الفعال وإدارة الورش الفنية الحية المتقدمة لتدريب مهندسي وفنيي المستقبل."
              : "A dual-track professional path reflecting high-level university instruction and heavy-duty, hands-on workshop leadership."}
          </p>
          <div className="mt-3 flex justify-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-blue-950/40 px-2.5 py-1 text-[11px] font-medium text-blue-400 font-mono border border-blue-900/40">
              <BookOpen className="h-3 w-3" />{" "}
              {isRtl ? "التعليم الأكاديمي والـ PBL" : "Higher Ed Pedagogy"}
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-orange-950/40 px-2.5 py-1 text-[11px] font-medium text-orange-400 font-mono border border-orange-900/40">
              <Wrench className="h-3 w-3" />{" "}
              {isRtl ? "ميكانيكا وصيانة السيارات" : "Auto Mechanics"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT COLUMN: Timeline (8 cols in desktop) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-emerald-400" />
                <span>
                  {isRtl
                    ? "سجل الخبرات المهنية والتعليمية"
                    : "Teaching & Instruction Timeline"}
                </span>
              </h3>
              
              {/* Zoom/Pan Timeline Slider */}
              <div className="flex-1 max-w-sm w-full">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-mono text-slate-400 mb-2">
                  <span>{yearFilter[0]}</span>
                  <span className="text-slate-500">{isRtl ? "نطاق زمني" : "Timeline Zoom"}</span>
                  <span>{yearFilter[1]}</span>
                </div>
                <div className="relative w-full h-6 flex items-center">
                  <div className="absolute w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                     {/* Tick marks for years */}
                     <div className="absolute inset-0 flex justify-between px-1 opacity-20 pointer-events-none">
                       {allYears.filter((v, i, a) => a.indexOf(v) === i).sort((a,b) => a-b).map(y => (
                         <div key={y} className="w-[1px] h-full bg-slate-400" style={{ left: `${((y - minYear) / (maxYear - minYear)) * 100}%`, position: 'absolute' }} />
                       ))}
                     </div>
                  </div>
                  <div 
                    className="absolute h-1.5 bg-emerald-500/80 rounded-full" 
                    style={{ 
                      left: `${((yearFilter[0] - minYear) / (maxYear - minYear)) * 100}%`, 
                      right: `${100 - ((yearFilter[1] - minYear) / (maxYear - minYear)) * 100}%` 
                    }} 
                  />
                  <input 
                    type="range"
                    min={minYear}
                    max={maxYear}
                    value={yearFilter[0]}
                    onChange={(e) => setYearFilter([Math.min(Number(e.target.value), yearFilter[1]), yearFilter[1]])}
                    className="absolute w-full h-1.5 dual-range-slider"
                  />
                  <input 
                    type="range"
                    min={minYear}
                    max={maxYear}
                    value={yearFilter[1]}
                    onChange={(e) => setYearFilter([yearFilter[0], Math.max(Number(e.target.value), yearFilter[0])])}
                    className="absolute w-full h-1.5 dual-range-slider"
                  />
                </div>
              </div>
            </div>

            {filteredExperiences.length === 0 ? (
              <p className="text-slate-500 font-sans italic">
                {isRtl
                  ? "لم يتم العثور على خبرات تطابق هذا المسار النشط."
                  : "No experience found for this active track."}
              </p>
            ) : (
              <div
                className={`relative ${isRtl ? "pr-6 border-r border-slate-800" : "pl-6 border-l border-slate-800"} space-y-12`}
              >
                {displayedExperiences.map((rawExp, index) => {
                  const exp = getLocalizedExperience(rawExp);
                  const isAcademic = exp.track === "academic";
                  const isAuto = exp.track === "automotive";

                  return (
                    <motion.div
                      key={exp.id + "-" + language}
                      initial={{ opacity: 0, x: isRtl ? 15 : -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.4, delay: index * 0.08 }}
                      className="relative"
                    >
                      {/* Timeline dot */}
                      <span
                        className={`absolute ${isRtl ? "-right-[31px]" : "-left-[31px]"} top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-slate-950 ${
                          isAcademic
                            ? "border-blue-500"
                            : isAuto
                              ? "border-orange-500"
                              : "border-emerald-500"
                        }`}
                      />

                      {/* Card wrapper */}
                      <TiltCard className="bg-slate-900/45 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-6 transition-all duration-500 bento-glow backdrop-blur-sm hover:backdrop-blur-md hover:bg-slate-800/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/50">
                        {/* Header metadata row */}
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <div className={isRtl ? "text-right" : "text-left"}>
                            <h4 className="font-display font-bold text-lg text-white leading-snug">
                              {exp.role}
                            </h4>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-300 font-sans text-xs mt-1">
                              <span className="font-semibold">
                                {exp.organization}
                              </span>
                              <span className="flex items-center text-slate-500">
                                <MapPin
                                  className={`h-3 w-3 ${isRtl ? "ml-1" : "mr-1"}`}
                                />{" "}
                                {exp.location}
                              </span>
                            </div>
                          </div>

                          <div
                            className={`flex flex-col ${isRtl ? "items-start" : "items-end"} space-y-1`}
                          >
                            <span className="flex items-center text-[11px] font-mono font-medium text-slate-400 bg-slate-950/80 border border-slate-800 rounded px-2 py-0.5">
                              <Calendar
                                className={`h-3 w-3 ${isRtl ? "ml-1" : "mr-1"}`}
                              />{" "}
                              {exp.period}
                            </span>

                            {/* Visual Track Label */}
                            <span
                              className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider border ${
                                isAcademic
                                  ? "bg-blue-950/60 text-blue-400 border-blue-900/50"
                                  : isAuto
                                    ? "bg-orange-950/60 text-orange-400 border-orange-900/50"
                                    : "bg-emerald-950/60 text-emerald-400 border-emerald-900/50"
                              }`}
                            >
                              {exp.track === "hybrid"
                                ? isRtl
                                  ? "🎓 أكاديمي + 🔧 سيارات"
                                  : "🎓 Academic + 🔧 Auto"
                                : isAcademic
                                  ? isRtl
                                    ? "مسار أكاديمي"
                                    : "Academic Path"
                                  : isRtl
                                    ? "مسار سيارات وورش"
                                    : "Automotive Path"}
                            </span>
                          </div>
                        </div>

                        {/* Bulleted Duties */}
                        <ul className="space-y-2 mt-4">
                          {exp.responsibilities.map((resp, rIdx) => (
                            <li
                              key={rIdx}
                              className="flex items-start text-xs text-slate-400 leading-relaxed font-sans"
                            >
                              <CheckCircle2
                                className={`h-3.5 w-3.5 ${isRtl ? "ml-2" : "mr-2"} shrink-0 mt-0.5 ${
                                  isAcademic
                                    ? "text-blue-400"
                                    : isAuto
                                      ? "text-orange-400"
                                      : "text-emerald-400"
                                }`}
                              />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Badges of Skills Exercised */}
                        <div className="mt-4 pt-4 border-t border-slate-800/80">
                          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                            {isRtl
                              ? "المهارات والخبرات المطلوبة:"
                              : "Skills Demanded:"}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.skillsGained.map((skill) => (
                              <span
                                key={skill}
                                className="text-[10px] font-medium font-mono text-slate-300 bg-slate-950/60 border border-slate-800/80 rounded-md px-2 py-0.5"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  );
                })}

                {filteredExperiences.length > 3 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="pt-4 flex justify-center relative z-10"
                  >
                    <button
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 border border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800 text-sm font-semibold text-slate-300 hover:text-white transition-all bento-glow group"
                    >
                      {isExpanded 
                        ? (isRtl ? 'عرض خبرات أقل' : 'Show Less Experience')
                        : (isRtl ? `عرض ${filteredExperiences.length - 3} خبرات أخرى` : `View ${filteredExperiences.length - 3} More Roles`)}
                      <ChevronRight className={`h-4 w-4 transition-transform ${isExpanded ? '-rotate-90' : 'rotate-90'} ${isRtl && !isExpanded ? 'ml-1' : ''}`} />
                    </button>
                    {!isExpanded && (
                      <div className="absolute bottom-full left-0 right-0 h-24 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pointer-events-none -mb-8" />
                    )}
                  </motion.div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Education & Certifications (4 cols in desktop) */}
          <div className="lg:col-span-4 space-y-10">
            {/* Education Block */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="bg-slate-900/45 p-6 rounded-2xl border border-slate-800/80 bento-glow"
            >
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2 mb-6">
                <GraduationCap className="h-5 w-5 text-emerald-400" />
                <span>
                  {isRtl
                    ? "الخلفية الأكاديمية والشهادات"
                    : "Education Background"}
                </span>
              </h3>

              <div className="space-y-6">
                {educationItems.map((rawEdu, idx) => {
                  const edu = getLocalizedEducation(rawEdu, idx);
                  return (
                    <div
                      key={idx}
                      className={`relative ${isRtl ? "pr-4 border-r" : "pl-4 border-l"} border-emerald-900`}
                    >
                      <h4 className="font-display font-bold text-sm text-white leading-snug">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-semibold text-emerald-400 block mt-1">
                        {edu.institution}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500 block mt-0.5">
                        {edu.period}
                      </span>
                      <p className="font-sans text-xs text-slate-400 mt-1.5 leading-relaxed">
                        {edu.notes}
                      </p>
                      {edu.skillsGained && edu.skillsGained.length > 0 && (
                        <div className="mt-3">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-1.5">
                            {isRtl ? "المهارات والتقنيات الأساسية:" : "Key Technologies & Methods:"}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {edu.skillsGained.map((skill: string) => (
                              <span
                                key={skill}
                                className="text-[10px] font-medium font-mono text-slate-300 bg-slate-950/60 border border-slate-800/80 rounded-md px-2 py-0.5"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Credentials / Certifications Block (PDF Viewer/Uploader) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="bg-slate-900/45 p-6 rounded-2xl border border-slate-800/80 bento-glow"
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Award className="h-5 w-5 text-orange-400" />
                  <span>
                    {isRtl ? "وثائق الاعتمادات (Vault)" : "Credentials Vault"}
                  </span>
                </h3>
              </div>

              <div className="space-y-6">
                {/* Uploader */}
                <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-700/60 rounded-xl bg-slate-900/30 hover:bg-slate-900/60 transition-colors cursor-pointer group">
                  <Upload className="h-5 w-5 text-slate-500 group-hover:text-bento-accent mb-2 transition-colors" />
                  <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">
                    {isRtl
                      ? "انقر أو اسحب ملف PDF للرفع"
                      : "Click or drop PDF to upload"}
                  </span>
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={handleUpload}
                  />
                </label>

                {/* Grouped Lists */}
                {Object.entries(groupedCerts).map(([groupName, certsValue]) => {
                  const certs = certsValue as any[];
                  if (certs.length === 0) return null;
                  return (
                    <div key={groupName} className="space-y-3">
                      <h4 className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider border-b border-slate-800 pb-1">
                        {groupName}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                        {certs.map((cert: any, idx: number) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedPdf(cert)}
                            className="w-full flex flex-col items-start p-3 rounded-xl border border-slate-800/60 bg-slate-900/40 hover:bg-slate-800 hover:border-slate-700 transition-all hover:-translate-y-0.5 text-left group"
                          >
                            <div className="flex items-center justify-between w-full mb-2">
                              <div
                                className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${cert.isPdf ? "bg-red-500/10 text-red-400" : "bg-orange-500/10 text-orange-400"}`}
                              >
                                {cert.isPdf ? (
                                  <FileText className="h-4 w-4" />
                                ) : (
                                  <Award className="h-4 w-4" />
                                )}
                              </div>
                              <ChevronRight
                                className={`h-4 w-4 text-slate-600 group-hover:text-bento-accent shrink-0 ${isRtl ? "rotate-180" : ""} transition-colors`}
                              />
                            </div>
                            <div className="w-full">
                              <p className="text-xs font-semibold text-slate-200 group-hover:text-white line-clamp-2 transition-colors leading-tight mb-1" title={cert.name}>
                                {cert.name}
                              </p>
                              <p className="text-[10px] text-slate-500 truncate" title={cert.body || cert.year}>
                                {cert.body || cert.year}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* PDF / Image Viewer Modal */}
      {selectedPdf && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setSelectedPdf(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[85vh] bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center gap-3 overflow-hidden pr-4">
                <div
                  className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${selectedPdf.isPdf ? "bg-red-500/10 text-red-400" : "bg-orange-500/10 text-orange-400"}`}
                >
                  {selectedPdf.isPdf ? (
                    <FileText className="h-4 w-4" />
                  ) : (
                    <Award className="h-4 w-4" />
                  )}
                </div>
                <h3 className="font-display font-bold text-white truncate">
                  {selectedPdf.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPdf(null)}
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors shrink-0"
              >
                <X className="h-5 w-5 text-slate-300" />
              </button>
            </div>
            <div className="flex-1 bg-slate-950 relative">
              {selectedPdf.isPdf ? (
                <object
                  data={selectedPdf.url}
                  type="application/pdf"
                  className="w-full h-full"
                >
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                    <p className="mb-4">
                      {isRtl
                        ? "متصفحك لا يدعم عرض ملفات PDF."
                        : "Your browser does not support inline PDFs."}
                    </p>
                    <a
                      href={selectedPdf.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-bento-accent underline"
                    >
                      {isRtl ? "تحميل المستند" : "Download Document"}
                    </a>
                  </div>
                </object>
              ) : selectedPdf.imagePath ? (
                <img
                  src={selectedPdf.imagePath}
                  alt={selectedPdf.name}
                  className="w-full h-full object-contain p-4"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 p-6 text-center">
                  <Award className="h-16 w-16 mb-4 opacity-50 text-slate-600" />
                  <p>
                    {isRtl
                      ? "معاينة المستند غير متاحة."
                      : "Document preview not available."}
                  </p>
                  <p className="text-xs mt-2 text-slate-600 max-w-sm">
                    {selectedPdf.desc}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
