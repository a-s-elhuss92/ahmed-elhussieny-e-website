/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Track, Project } from "../types";
import { portfolioData } from "../data";
import {
  Flame,
  Wrench,
  Cpu,
  ShieldAlert,
  BookOpen,
  ChevronRight,
  ArrowUpRight,
  CheckCircle,
  X,
  Layers,
  GraduationCap,
  Clock,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";

interface ProjectsProps {
  currentTrack: Track;
  searchQuery?: string;
}

export default function Projects({ currentTrack, searchQuery = '' }: ProjectsProps) {
  const { language, t, isRtl } = useLanguage();
  const projects = portfolioData.projects;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [uploadedPdfs, setUploadedPdfs] = useState<Record<string, string>>({});

  // Word count helper for estimated reading times
  const getWordCount = (text: string) => {
    return text.trim().split(/\s+/).filter(Boolean).length;
  };

  // Reset category filter when track changes to prevent showing empty states unexpectedly
  useEffect(() => {
    setActiveCategory("all");
  }, [currentTrack]);

  // Helper mapping projects to secondary interest categories requested: Teaching, Mechanical, Simulation
  const getProjectInterestCategories = (proj: Project): string[] => {
    const categories: string[] = [];
    if (proj.id === "proj1") {
      categories.push("simulation", "mechanical");
    } else if (proj.id === "proj2") {
      categories.push("teaching", "mechanical");
    } else if (proj.id === "proj3") {
      categories.push("simulation", "mechanical");
    } else if (proj.id === "proj4") {
      categories.push("teaching");
    }

    const lowerTags = proj.tags.map((t) => t.toLowerCase());
    if (
      lowerTags.some(
        (t) =>
          t.includes("sim") ||
          t.includes("bench") ||
          t.includes("board") ||
          t.includes("software"),
      )
    ) {
      if (!categories.includes("simulation")) categories.push("simulation");
    }
    if (
      lowerTags.some(
        (t) =>
          t.includes("teach") ||
          t.includes("curriculum") ||
          t.includes("manual") ||
          t.includes("pedagogy") ||
          t.includes("guide") ||
          t.includes("course") ||
          t.includes("instruction"),
      )
    ) {
      if (!categories.includes("teaching")) categories.push("teaching");
    }
    if (
      lowerTags.some(
        (t) =>
          t.includes("thermo") ||
          t.includes("mechanic") ||
          t.includes("fuel") ||
          t.includes("engine") ||
          t.includes("electrical") ||
          t.includes("diagnostic") ||
          t.includes("multimeter"),
      )
    ) {
      if (!categories.includes("mechanical")) categories.push("mechanical");
    }
    return categories;
  };

  const interestCategories = [
    { id: "all", label: isRtl ? "جميع المجالات" : "All Areas", icon: Layers },
    {
      id: "teaching",
      label: isRtl ? "التدريس والتعليم" : "Teaching & Pedagogy",
      icon: GraduationCap,
    },
    {
      id: "mechanical",
      label: isRtl ? "الأنظمة الميكانيكية" : "Mechanical Systems",
      icon: Wrench,
    },
    {
      id: "simulation",
      label: isRtl ? "المحاكيات ومنصات التدريب" : "Simulators & Benches",
      icon: Cpu,
    },
  ] as const;

  // Step 1: Filter based on active track
  const trackFilteredProjects = projects.filter((proj) => {
    if (currentTrack === "all") return true;
    if (currentTrack === "academic")
      return proj.category === "educational" || proj.category === "hybrid";
    if (currentTrack === "automotive")
      return proj.category === "automotive" || proj.category === "hybrid";
    return true;
  });

  // Step 2: Apply secondary interest category filter and search query
  const filteredProjects = trackFilteredProjects.filter((proj) => {
    let categoryMatch = true;
    if (activeCategory !== "all") {
      categoryMatch = getProjectInterestCategories(proj).includes(activeCategory);
    }
    
    let searchMatch = true;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const searchableText = `${proj.title} ${proj.description} ${proj.tags.join(' ')}`.toLowerCase();
      searchMatch = searchableText.includes(q);
    }
    
    return categoryMatch && searchMatch;
  });

  // Localized projects dictionary
  const getLocalizedProject = (proj: Project): Project => {
    if (language !== "ar") return proj;

    const arProjects: Record<string, Partial<Project>> = {
      proj1: {
        title: "برنامج محاكاة دورات الديناميكا الحرارية",
        description:
          "برنامج حاسوبي تفاعلي متخصص في الديناميكا الحرارية مصمم لمحاكاة وتحليل دورات محركات ديزل وأوتو والاحتراق المزدوج مع رسم بياني فوري فائق الدقة لعلاقات P-V و T-S.",
        longDescription:
          "تطبيق مكتبي هندسي فريد من نوعه مخصص لتسهيل استيعاب مفاهيم الديناميكا الحرارية المعقدة لطلاب البكالوريوس. يقوم البرنامج بحساب المتغيرات الميكانيكية بدقة متناهية بالاعتماد على قيم الإدخال المباشرة لنسب الانضغاط وكمية الحرارة المضافة ونوع الغاز، مما يتيح تجارب عملية حية ورسوماً دقيقة تمنح الطلبة استيعاباً فورياً للنظريات الهندسية.",
        outcomes: [
          "تصميم واجهة مستخدم رسومية تفاعلية تمكّن طلاب الهندسة الميكانيكية من اختبار تأثير نسب الضغط وسعة تبريد الأسطوانة بصرياً.",
          "أتمتة حلول معادلات الحالة والغازات وبناء خوارزميات حساب الكفاءة الحرارية الفورية وإخراج التقارير بصيغة رقمية.",
          "دمج المحاكي رسمياً في مناهج الديناميكا الحرارية، مما وفر بديلاً تفاعلياً وموثوقاً لمخططات الإحداثيات الورقية اليدوية التقليدية.",
        ],
        tags: [
          "محاكاة الديناميكا الحرارية",
          "لغة MATLAB",
          "محركات ديزل وأوتو",
          "تعليم الهندسة",
          "أدوات التصميم CAD",
        ],
      },
      proj2: {
        title: "منصة فحص واختبار شمعات الاحتراق التعليمية",
        description:
          "منصة تدريب ميكانيكية متكاملة مخصصة لعرض وفحص شرارة شمعات الاحتراق تحت ضغط متغير لتوضيح مفاهيم جهد الانهيار العازل وتأثير الفجوة.",
        longDescription:
          "منصة تدريب وهيكل ميكانيكي مجهز بغرفة ضغط محكمة صممت خصيصاً لتتيح للطلاب مراقبة واختبار أداء شرارة الإشعال بشكل حي وآمن تحت ضغوط مختلفة تصل إلى ٥ بار (تضاهي ضغوط غرف الاحتراق في المحركات الحقيقية). تهدف المنصة إلى ربط النظرية بالتطبيق وتوضيح طبيعة الأعطال وتأثير تآكل الأقطاب.",
        outcomes: [
          "هندسة وتصميم غطاء أمان ميكانيكي محكم وغرفة ضغط مدمجة تضمن اختبار وفحص شمعات الاحتراق بأمان تام تحت ضغط ٥ بار.",
          "دمج نقاط قياس رقمية تتيح للطلاب قياس مقاومة أسلاك الإشعال ومراقبة نبضات الجهد المرتفع باستخدام الملتيميتر وراسم الإشارات.",
          "تأليف دليل معملي أكاديمي متكامل من ١٢ صفحة يشرح تشخيص أعطال نظام الإشعال وتحليل معدلات تآكل أقطاب شمعات الاحتراق.",
        ],
        tags: [
          "صيانة محركات السيارات",
          "غرف الضغط الآمنة",
          "أدلة المعامل الفنية",
          "تصنيع الهياكل المعدنية",
          "منظومة الإشعال",
        ],
      },
      proj3: {
        title: "منصة تدريب وبرمجة السيارات ECU المدمجة",
        description:
          "لوحة محاكاة متكاملة للمكونات الإلكترونية والكهربائية للسيارات مزودة بمشغلات حقيقية ومستشعرات وشبكة اتصالات OBD-II مفتوحة.",
        longDescription:
          "منصة تعليمية متطورة مصممة لمساعدة الطلبة على فهم الاتصالات الإلكترونية وأنظمة الحساسات في المركبات الحديثة. تتكون اللوحة من كمبيوتر سيارة (ECU) متكامل متصل بمستشعرات ونظام تشخيص حقيقي يتيح إجراء اختبارات الأعطال البرمجية والكهربائية المباشرة وفحص البيانات الحية.",
        outcomes: [
          "ابتكار تمارين معملية آمنة لتدريب الطلاب على استكشاف أخطاء وتوصيلات شبكة CAN-bus وإيجاد دوائر القصر والقطع الكهربائي.",
          "تطوير واجهات برمجة مدمجة مخصصة لمحاكاة قراءات المستشعرات (مثل مستشعر الضغط والحرارة وموقع الخانق) لتسهيل الفحص والتحليل التشخيصي.",
          "تدريب أكثر من ٨٥ طالباً سنوياً على استخدام أجهزة تشخيص مرسيدس-بنز (Mercedes Xentry) وأدوات الفحص والبرمجة القياسية OBD-II.",
        ],
        tags: [
          "إلكترونيات السيارات",
          "محاكاة CAN-bus",
          "أجهزة تشخيص مرسيدس",
          "استكشاف الأعطال",
          "برمجة الأنظمة المدمجة",
        ],
      },
      proj4: {
        title: "كتيب معايير السلامة المهنية بالورش الهندسية",
        description:
          "مخطط سلامة شامل ودليل تعليمي فني تم تأليفه لتنظيم العمل والعمليات داخل ورش الآلات، غرف المحركات، ورافعات المركبات الثقيلة.",
        longDescription:
          "دليل إرشادي فني متكامل يهدف إلى حماية سلامة الطلاب والفنيين والمهندسين والحد من المخاطر التشغيلية داخل المعامل والورش الفنية. يغطي الكتيب إرشادات الاستخدام الآمن للأجهزة ذات الجهد العالي والرافعات الميكانيكية وتدابير الطوارئ بكفاءة تامة وتوافق مع المعايير الدولية.",
        outcomes: [
          "توحيد وتطبيق بروتوكولات استخدام معدات الوقاية الشخصية (PPE)، مما ساهم بشكل ملموس في خفض نسبة الحوادث والأخطاء التشغيلية بمقدار ٤٥٪.",
          "تأليف أدلة خطوة بخطوة لتشغيل رافعات السيارات الثقيلة وإعداد قوائم التحقق السريع لحالات الطوارئ والإغلاق الفوري للآلات الميكانيكية.",
          "رسم خرائط وإجراءات السلامة من الحرائق المتوافقة مع معايير OSHA وتوزيع لوحات الإرشادات لجميع المواد والزيوت التشغيلية.",
        ],
        tags: [
          "السلامة المهنية OSHA",
          "إدارة المخاطر بالورش",
          "معايير رافعات المركبات",
          "أدلة وإرشادات التدريب",
          "إدارة الطوارئ والحرائق",
        ],
      },
    };

    const target = arProjects[proj.id];
    return target ? { ...proj, ...target } : proj;
  };

  // Calculate live counts of projects per interest area in current track
  const getCategoryCount = (categoryId: string) => {
    if (categoryId === "all") return trackFilteredProjects.length;
    return trackFilteredProjects.filter((proj) =>
      getProjectInterestCategories(proj).includes(categoryId),
    ).length;
  };

  // Icon switcher helper
  const renderProjectIcon = (iconName: string, colorClass: string) => {
    const props = { className: `h-6 w-6 ${colorClass}` };
    switch (iconName) {
      case "Flame":
        return <Flame {...props} />;
      case "Wrench":
        return <Wrench {...props} />;
      case "Cpu":
        return <Cpu {...props} />;
      case "ShieldAlert":
        return <ShieldAlert {...props} />;
      default:
        return <BookOpen {...props} />;
    }
  };

  const getCategoryTheme = (category: string) => {
    if (category === "educational") {
      return {
        badge: "bg-blue-950/60 text-blue-400 border-blue-900/40",
        accent: "text-blue-400",
        bg: "hover:border-blue-900/50",
      };
    }
    if (category === "automotive") {
      return {
        badge: "bg-orange-950/60 text-orange-400 border-orange-900/40",
        accent: "text-orange-400",
        bg: "hover:border-orange-900/50",
      };
    }
    return {
      badge: "bg-emerald-950/60 text-emerald-400 border-emerald-900/40",
      accent: "text-emerald-400",
      bg: "hover:border-emerald-900/50",
    };
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 transition-colors duration-500"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {isRtl
              ? "مشاريع المناهج والهندسة التطبيقية"
              : "Syllabus & Applied Engineering Projects"}
          </h2>
          <p className="mt-4 font-sans text-lg text-slate-400">
            {isRtl
              ? "عرض شامل لمنصات التدريب المخصصة، وأدلة السلامة، ومحاكيات الديناميكا الحرارية المطورة لتعزيز الفهم والتدريب العملي."
              : "A comprehensive look at custom training boards, safety manuals, and thermodynamic simulators authored to enhance student comprehension."}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-col items-center justify-center mb-10 space-y-3">
          <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-xl bg-slate-950 border border-bento-border/40 max-w-full">
            {interestCategories.map((cat) => {
              const CatIcon = cat.icon;
              const isActive = activeCategory === cat.id;
              const count = getCategoryCount(cat.id);

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold font-display transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-bento-accent/10 border border-bento-accent text-bento-accent font-bold shadow-md shadow-bento-accent/5"
                      : "bg-transparent border border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40"
                  }`}
                >
                  <CatIcon
                    className={`h-3.5 w-3.5 transition-colors duration-300 ${isActive ? "text-bento-accent" : "text-slate-500 group-hover:text-slate-300"}`}
                  />
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-medium ${
                      isActive
                        ? "bg-bento-accent/20 text-bento-accent"
                        : "bg-slate-900 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] font-sans text-slate-500 text-center">
            {currentTrack === "all" ? (
              isRtl ? (
                <span>
                  استعراض التخصصات الدقيقة وتوزيعها عبر جميع المشاريع الـ{" "}
                  {trackFilteredProjects.length}
                </span>
              ) : (
                <span>
                  Drilling down into specific specialties across all{" "}
                  {trackFilteredProjects.length} projects
                </span>
              )
            ) : isRtl ? (
              <span>
                تصفية المشاريع الـ {trackFilteredProjects.length} النشطة لمسار{" "}
                {currentTrack === "academic" ? "الأكاديمي" : "السيارات والورش"}{" "}
                حسب التخصص
              </span>
            ) : (
              <span>
                Filtering the {trackFilteredProjects.length} active{" "}
                {currentTrack} track projects by area
              </span>
            )}
          </p>
        </div>

        {/* Projects Grid / Empty State */}
        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 px-4 border border-dashed border-bento-border/50 rounded-2xl bg-slate-900/20 max-w-md mx-auto text-center"
          >
            <div className="h-12 w-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 mb-4 border border-bento-border/40">
              <X className="h-6 w-6 text-slate-500" />
            </div>
            <h3 className="font-display font-bold text-base text-white">
              {isRtl ? "لم يتم العثور على أي مشاريع" : "No projects found"}
            </h3>
            <p className="text-xs text-slate-400 mt-1.5 max-w-xs">
              {isRtl
                ? "لا توجد مشاريع تطابق تخصص الاهتمام النشط ضمن المسار المهني المختار."
                : "There are no projects matching the active area of interest within the selected path."}
            </p>
            <button
              onClick={() => setActiveCategory("all")}
              className="mt-5 rounded-lg border border-bento-border bg-slate-900/60 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            >
              {isRtl ? "إعادة ضبط مرشح المجالات" : "Reset Area Filter"}
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((rawProj, index) => {
              const proj = getLocalizedProject(rawProj);
              const theme = getCategoryTheme(proj.category);
              const cardWords = getWordCount(
                `${proj.title} ${proj.description}`,
              );
              const cardReadTimeSec = Math.ceil(cardWords / 3.33);

              return (
                <motion.div
                  key={proj.id + "-" + language}
                  layoutId={`proj-card-${proj.id}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 2) * 0.1,
                    ease: "easeOut",
                  }}
                  onClick={() => setSelectedProject(rawProj)} // We keep original in state to translate in modal
                  className={`group cursor-pointer rounded-2xl border border-slate-800/80 bg-slate-900/45 p-6 transition-all duration-300 hover:bg-slate-900 hover:shadow-2xl hover:shadow-emerald-500/5 bento-glow ${theme.bg} ${isRtl ? "text-right" : "text-left"}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    {/* Icon Block */}
                    <div className="rounded-xl bg-slate-950 border border-slate-800/80 p-3 shadow-sm group-hover:scale-110 transition-transform duration-300">
                      {renderProjectIcon(proj.iconName, theme.accent)}
                    </div>

                    {/* Category & Read Time Badges */}
                    <div
                      className={`flex flex-col ${isRtl ? "items-start" : "items-end"} space-y-1.5 shrink-0`}
                    >
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${theme.badge}`}
                      >
                        {proj.category === "educational"
                          ? isRtl
                            ? "منهج أكاديمي"
                            : "Academic / Syllabus"
                          : proj.category === "automotive"
                            ? isRtl
                              ? "هندسة سيارات"
                              : "Automotive Industry"
                            : isRtl
                              ? "مشترك / مدمج"
                              : "Dual/Hybrid"}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 text-[9px] font-mono text-slate-500 bg-slate-950/60 px-1.5 py-0.5 rounded border border-slate-900"
                        title="Estimated reading time"
                      >
                        <Clock className="h-2.5 w-2.5 text-slate-400" />
                        <span>
                          ~{cardReadTimeSec}
                          {language === "ar" ? " ثانية قراءة" : "s read"}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2">
                    <h3 className="font-display font-bold text-xl text-white flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <span>{proj.title}</span>
                        <ArrowUpRight
                          className={`h-4 w-4 opacity-0 group-hover:opacity-100 transition-all text-slate-500 ${isRtl ? "-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"}`}
                        />
                      </span>
                    </h3>

                    <p className="font-sans text-sm text-slate-400 leading-relaxed line-clamp-3">
                      {proj.description}
                    </p>
                  </div>

                  {/* Tag badges */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {proj.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono text-slate-400 bg-slate-950 border border-slate-850 rounded px-2 py-0.5"
                      >
                        #{tag}
                      </span>
                    ))}
                    {proj.tags.length > 3 && (
                      <span className="text-[10px] font-mono text-slate-500 bg-slate-950 border border-slate-850 rounded px-2 py-0.5">
                        +{proj.tags.length - 3} {isRtl ? "المزيد" : "more"}
                      </span>
                    )}
                  </div>

                  {/* Footer action trigger */}
                  <div className="mt-6 pt-4 border-t border-slate-850 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">
                    <span>
                      {isRtl
                        ? "استكشف المخرجات والمواصفات الفنية"
                        : "Explore Outcomes & Specifications"}
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 text-slate-500 transition-transform ${isRtl ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Modal Popup with Detailed Specs */}
        <AnimatePresence>
          {selectedProject &&
            (() => {
              const proj = getLocalizedProject(selectedProject);
              const theme = getCategoryTheme(proj.category);
              const modalWords = getWordCount(
                `${proj.title} ${proj.longDescription || proj.description} ${proj.outcomes.join(" ")}`,
              );
              const modalReadTimeMin = Math.max(1, Math.ceil(modalWords / 200));

              return (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  {/* Blur backdrop overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedProject(null)}
                    className="absolute inset-0 bg-[#020617]/80 backdrop-blur-md"
                  />

                  {/* Modal Container */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 15 }}
                    className={`relative w-full max-w-2xl overflow-hidden rounded-2xl bg-slate-900 border border-slate-800/85 shadow-2xl p-6 md:p-8 z-10 text-slate-300 ${isRtl ? "text-right" : "text-left"}`}
                  >
                    {/* Close Button */}
                    <button
                      onClick={() => setSelectedProject(null)}
                      className={`absolute ${isRtl ? "left-4" : "right-4"} top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white focus-ring cursor-pointer`}
                    >
                      <X className="h-5 w-5" />
                    </button>

                    {/* Modal Header */}
                    <div
                      className={`flex items-start gap-4 ${isRtl ? "pl-6" : "pr-6"}`}
                    >
                      <div className="rounded-xl border border-slate-800/80 bg-slate-950 p-3 shrink-0">
                        {renderProjectIcon(proj.iconName, theme.accent)}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-mono font-bold uppercase border ${theme.badge}`}
                          >
                            {proj.category === "educational"
                              ? isRtl
                                ? "أكاديمي"
                                : "Academic"
                              : proj.category === "automotive"
                                ? isRtl
                                  ? "سيارات"
                                  : "Automotive"
                                : isRtl
                                  ? "مدمج"
                                  : "Hybrid"}{" "}
                            {isRtl ? "مشروع" : "Project"}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800/80">
                            <Clock className="h-3 w-3 text-emerald-400" />
                            <span>
                              ~{modalReadTimeMin}{" "}
                              {language === "ar" ? "دقائق قراءة" : "min read"}
                            </span>
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-2xl text-white mt-1.5 leading-tight">
                          {proj.title}
                        </h3>
                      </div>
                    </div>

                    {/* Long description text */}
                    <div className="mt-6 space-y-4">
                      <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider block border-b border-slate-850 pb-1">
                        {isRtl
                          ? "نظرة عامة على المشروع والهدف منه"
                          : "Project Overview & Purpose"}
                      </h4>
                      <p className="font-sans text-sm text-slate-300 leading-relaxed">
                        {proj.longDescription || proj.description}
                      </p>
                    </div>

                    {/* Specific concrete outcomes achieved */}
                    <div className="mt-6 space-y-3">
                      <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider block border-b border-slate-850 pb-1">
                        {isRtl
                          ? "مخرجات تقنية وتعليمية قابلة للقياس"
                          : "Measurable Pedagogical & Technical Outcomes"}
                      </h4>
                      <div className="space-y-2">
                        {proj.outcomes.map((outcome, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 text-xs text-slate-300 font-sans leading-relaxed"
                          >
                            <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{outcome}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* PDF Upload & Preview Section */}
                    <div className="mt-6 space-y-3">
                      <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider block border-b border-slate-850 pb-1 flex justify-between items-center">
                        <span>
                          {isRtl ? "مستند المشروع" : "Project Document"}
                        </span>
                        <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded text-[10px] font-sans font-bold transition-colors">
                          {isRtl ? "رفع ملف PDF" : "Upload PDF"}
                          <input
                            type="file"
                            accept="application/pdf"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file && file.type === "application/pdf") {
                                const url = URL.createObjectURL(file);
                                // Store object URL globally or in a state
                                setUploadedPdfs((prev) => ({
                                  ...prev,
                                  [proj.id]: url,
                                }));
                              }
                            }}
                          />
                        </label>
                      </h4>
                      {uploadedPdfs[proj.id] ? (
                        <div className="border border-slate-700 rounded overflow-hidden bg-slate-950/50">
                          <iframe
                            src={uploadedPdfs[proj.id]}
                            className="w-full h-64 md:h-80"
                            title="PDF Preview"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center justify-center h-24 border border-dashed border-slate-700 rounded text-slate-500 text-xs font-mono bg-slate-900/30">
                          {isRtl
                            ? "لا يوجد مستند مرفق."
                            : "No document attached."}
                        </div>
                      )}
                    </div>

                    {/* Extended skill badges */}
                    <div className="mt-8 pt-6 border-t border-slate-850 flex flex-wrap gap-1.5">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-semibold font-mono text-slate-300 bg-slate-950 border border-slate-850 rounded px-2.5 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              );
            })()}
        </AnimatePresence>
      </div>
    </section>
  );
}
