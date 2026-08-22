/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Track } from "../types";
import { useContent } from "../ContentContext";
import {
  Sparkles,
  Check,
  Cpu,
  BarChart,
  Activity,
  PieChart as PieChartIcon,
  Plus,
  X,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";
import { useAuth } from "../AuthContext";
import skillsIllustration from "../assets/images/skills_illustration_1785856717081.jpg";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-xl max-w-xs z-50">
        <p className="text-slate-200 font-semibold text-xs mb-1">
          {data.name || data.name}
        </p>
        {data.description && (
          <p className="text-slate-400 text-xs leading-relaxed">
            {data.description}
          </p>
        )}
        <p className="text-bento-accent font-mono text-xs mt-2 text-right">
          {data.level || data.value}%
        </p>
      </div>
    );
  }
  return null;
};

interface SkillsProps {
  currentTrack: Track;
}

export default function Skills({ currentTrack }: SkillsProps) {
  const { data: portfolioData } = useContent();
  const { language, t, isRtl } = useLanguage();
  const { editMode } = useAuth();
  const skillGroups = portfolioData.skillGroups;
  const [viewType, setViewType] = useState<"bars" | "radar" | "pie">("bars");
  const [filterCategory, setFilterCategory] = useState<string>("All");

  const [isSuggestModalOpen, setIsSuggestModalOpen] = useState(false);
  const [suggestForm, setSuggestForm] = useState({
    name: "",
    description: "",
    category: "All",
  });
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "success"
  >("idle");

  const handleSuggestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("submitting");
    setTimeout(() => {
      setSubmitStatus("success");
      setTimeout(() => {
        setIsSuggestModalOpen(false);
        setSubmitStatus("idle");
        setSuggestForm({ name: "", description: "", category: "All" });
      }, 2000);
    }, 1500);
  };

  // Localized dictionaries for Skills UI
  const getLocalizedGroup = (group: (typeof skillGroups)[0]) => {
    if (language !== "ar") return group;

    const groupTranslations: Record<string, string> = {
      "Academic & Pedagogical Skills": "المهارات الأكاديمية والتربوية",
      "Automotive Systems & EV Technology":
        "أنظمة السيارات وتكنولوجيا المركبات الكهربائية",
      "Advanced Systems Diagnostics": "التشخيص المتقدم للأنظمة",
    };

    const skillTranslations: Record<
      string,
      { name: string; description: string }
    > = {
      "Problem-Based Learning (7-Step PBL)": {
        name: "التعلم القائم على حل المشكلات (PBL ذو الـ ٧ خطوات)",
        description:
          "تسهيل الأبحاث الموجهة للطلاب وتحليل المشكلات الهندسية المعقدة تفاعلياً.",
      },
      "Syllabus & Lab Manual Design": {
        name: "تصميم المناهج وكتيبات التجارب المعملية",
        description:
          "إعداد كتيبات المعامل والمختبرات (مثل الديناميكا والكهرباء) مع أدوات ومؤشرات تقييم الأداء.",
      },
      "Formula Student Coaching": {
        name: "توجيه وإعداد فرق فورمولا الطلابية (Formula Student)",
        description:
          "توجيه وتدريب وقيادة فرق هندسية طلابية بمسابقات فورمولا ستيودنت العالمية بمراحل التصميم.",
      },
      "STEM & Robotics Instruction": {
        name: "تعليم العلوم والتربية الهندسية (STEM) والروبوتات",
        description:
          "شرح مبادئ الدوائر الكهربائية والمتحكمات الدقيقة وبرمجة منطق الروبوتات للطلاب.",
      },
      "EV Powertrain & Battery Modeling": {
        name: "نمذجة بطاريات ومحركات السيارات الكهربائية (EV)",
        description:
          "محاكاة البنى الكهربائية للبطاريات الهجينة، وتحديد أبعاد محركات BLDC، وأنظمة توزيع الطاقة.",
      },
      "Hydrogen Fuel Cell Technology": {
        name: "تكنولوجيا خلايا وقود الهيدروجين",
        description:
          "تحليل أنظمة خلايا وقود PEM، وإدارة حرارة المياه والهواء، والبطاريات الفائقة كمشغلات مساعدة.",
      },
      "Vehicle Dynamics & Chassis Design": {
        name: "ديناميكيات المركبات وتصميم الشاسيه والهياكل",
        description:
          "تحليل حركية التعليق النشط، هندسة نظام التوجيه، وتحسين مركز تمايل السيارة.",
      },
      "CAD, CFD & Additive Manufacturing": {
        name: "التصميم والتحليل الهندسي (CAD/CFD) والتصنيع الإضافي",
        description:
          "تصميم النماذج ثلاثية الأبعاد، محاكاة ديناميكا الموائع الحسابية، وأبحاث اللحام القوسي WAAM.",
      },
      "Mercedes Xentry/Tab OBD-II Scan": {
        name: "أجهزة فحص مرسيدس Xentry وقراءات OBD-II",
        description:
          "تحليل وتفسير أكواد الأعطال، وقراءة بيانات الحساسات الحية ومطابقتها بمخططات التوصيل الفنية.",
      },
      "CAN-bus & Network Analysis": {
        name: "تحليل شبكات المركبات وبروتوكولات CAN-bus",
        description:
          "تحليل تدفق البيانات، وبروتوكولات الاتصال المتعددة، وعزل أعطال دوائر القصر الكهربائية.",
      },
      "Pneumatics & HVAC Diagnostics": {
        name: "تشخيص أنظمة التعليق الهوائي والتكييف الحديث",
        description:
          "استكشاف أخطاء وسائد التعليق الهوائي AIRMATIC، ضغوط بلوك الصمامات، ودوائر الفريون ومبردات التكييف.",
      },
      "Industrial & Safety Engineering": {
        name: "الهندسة الصناعية وإجراءات السلامة المهنية",
        description:
          "تطبيق معايير السلامة المهنية OSHA/LOTO، وقواعد الوقاية الشخصية للجهد العالي بالورش.",
      },
    };

    return {
      ...group,
      category: groupTranslations[group.category] || group.category,
      skills: group.skills.map((s) => {
        const trans = skillTranslations[s.name];
        return trans
          ? { ...s, name: trans.name, description: trans.description }
          : s;
      }),
    };
  };

  // Render helpers
  const getProgressColor = (track: string) => {
    if (track === "academic") return "bg-blue-500";
    if (track === "automotive") return "bg-orange-500";
    return "bg-emerald-500";
  };

  const getBorderColor = (track: string, active: boolean) => {
    if (!active) return "border-slate-950 opacity-40";
    if (track === "academic")
      return "border-blue-900 shadow-lg shadow-blue-500/5";
    if (track === "automotive")
      return "border-orange-900 shadow-lg shadow-orange-500/5";
    return "border-emerald-900 shadow-lg shadow-emerald-500/5";
  };

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 transition-colors duration-500"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title & Category Filter */}
        <div className="flex flex-col items-center max-w-3xl mx-auto mb-12">
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {isRtl
                ? "مصفوفة المهارات والقدرات الأساسية"
                : "Core Competencies & Skills Grid"}
            </h2>
            <p className="mt-4 font-sans text-lg text-slate-400">
              {isRtl
                ? "توزيع موثق يجمع بين كفاءات التدريس في التعليم العالي وخبرات تشخيص المركبات، الفحص بالكمبيوتر وصيانة المحركات."
                : "A verified layout of higher-education tutoring capabilities combined with technical diagnostics, scan tool telemetry, and engine repair."}
            </p>
          </div>

          {/* Illustration Banner */}
          <div className="w-full mt-10 mb-8 rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl relative">
            <div className="absolute inset-0 bg-slate-950/20 mix-blend-overlay pointer-events-none" />
            <img 
              src={skillsIllustration} 
              alt="Engineering & Educational Skills Illustration" 
              className="w-full h-64 md:h-96 object-cover object-center hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-xl p-4 max-w-lg shadow-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    {isRtl ? "كفاءة متعددة التخصصات" : "Cross-Disciplinary Expertise"}
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {isRtl 
                    ? "دمج الهندسة الصناعية والسيارات مع منهجيات التدريس المبتكرة (STEM)، باستخدام أحدث البرمجيات وأدوات التشخيص الفني."
                    : "Fusing automotive & industrial engineering with innovative STEM teaching methodologies, utilizing cutting-edge software and technical diagnostic tools."}
                </p>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { id: "All", label: isRtl ? "الكل" : "All" },
              {
                id: "Academic & Pedagogical Skills",
                label: isRtl ? "أكاديمي / تربوي" : "Pedagogy",
              },
              {
                id: "Automotive Systems & EV Technology",
                label: isRtl ? "أنظمة السيارات" : "Automotive",
              },
              {
                id: "Advanced Systems Diagnostics",
                label: isRtl ? "تشخيص الأنظمة" : "Diagnostics",
              },
            ].map((pill) => (
              <button
                key={pill.id}
                onClick={() => setFilterCategory(pill.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold font-sans transition-all duration-300 ${
                  filterCategory === pill.id
                    ? "bg-bento-accent/20 text-bento-accent border border-bento-accent/50 shadow-[0_0_15px_-3px_rgba(var(--color-bento-accent),0.3)]"
                    : "bg-slate-900/50 text-slate-400 border border-slate-800/60 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Suggest Skill Button */}
          {editMode && (
          <button
            onClick={() => setIsSuggestModalOpen(true)}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2 bg-slate-900/80 border border-slate-700/80 hover:border-slate-500/80 hover:bg-slate-800 text-slate-300 hover:text-white text-sm font-semibold rounded-lg transition-all duration-300 shadow-md"
          >
            <Plus className="h-4 w-4 text-bento-accent" />
            <span>{isRtl ? "اقتراح مهارة جديدة" : "Suggest a Skill"}</span>
          </button>
          )}
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center p-1 bg-slate-900 border border-slate-800 rounded-xl">
            <button
              onClick={() => setViewType("bars")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${viewType === "bars" ? "bg-slate-800 text-white shadow-lg border border-slate-700" : "text-slate-400 hover:text-slate-200 border border-transparent"}`}
            >
              <BarChart className="w-4 h-4" />
              {isRtl ? "أشرطة" : "Bars"}
            </button>
            <button
              onClick={() => setViewType("radar")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${viewType === "radar" ? "bg-slate-800 text-white shadow-lg border border-slate-700" : "text-slate-400 hover:text-slate-200 border border-transparent"}`}
            >
              <Activity className="w-4 h-4" />
              {isRtl ? "رادار" : "Radar"}
            </button>
            <button
              onClick={() => setViewType("pie")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${viewType === "pie" ? "bg-slate-800 text-white shadow-lg border border-slate-700" : "text-slate-400 hover:text-slate-200 border border-transparent"}`}
            >
              <PieChartIcon className="w-4 h-4" />
              {isRtl ? "دائري" : "Pie"}
            </button>
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((rawGroup, groupIdx) => {
            if (
              filterCategory !== "All" &&
              rawGroup.category !== filterCategory
            )
              return null;

            const group = getLocalizedGroup(rawGroup);
            const isGroupActive =
              currentTrack === "all" ||
              rawGroup.track === currentTrack ||
              rawGroup.track === "hybrid";

            const chartColor =
              rawGroup.track === "academic"
                ? "#3b82f6"
                : rawGroup.track === "automotive"
                  ? "#f97316"
                  : "#10b981";
            const pieColors = [
              "#3b82f6",
              "#8b5cf6",
              "#ec4899",
              "#f97316",
              "#eab308",
              "#10b981",
              "#14b8a6",
              "#06b6d4",
            ];

            return (
              <motion.div
                key={rawGroup.category + "-" + language}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.5,
                  delay: (groupIdx % 3) * 0.08,
                  ease: "easeOut",
                }}
                className={`bg-slate-900/45 rounded-2xl p-6 border transition-all duration-500 bento-glow flex flex-col ${isRtl ? "text-right" : "text-left"} ${getBorderColor(rawGroup.track, isGroupActive)}`}
              >
                {/* Category Header */}
                <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-800/80 gap-4 shrink-0">
                  <h3 className="font-display font-bold text-base text-white">
                    {group.category}
                  </h3>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border shrink-0 ${
                      rawGroup.track === "academic"
                        ? "bg-blue-950/60 text-blue-400 border-blue-900/40"
                        : rawGroup.track === "automotive"
                          ? "bg-orange-950/60 text-orange-400 border-orange-900/40"
                          : "bg-emerald-950/60 text-emerald-400 border-emerald-900/40"
                    }`}
                  >
                    {rawGroup.track === "academic"
                      ? isRtl
                        ? "أكاديمي"
                        : "academic"
                      : rawGroup.track === "automotive"
                        ? isRtl
                          ? "ورش وركائز"
                          : "automotive"
                        : isRtl
                          ? "مشترك هجين"
                          : "hybrid"}
                  </span>
                </div>

                {/* Content Area */}
                <div className="flex-1 relative min-h-[300px]">
                  <AnimatePresence mode="wait">
                    {viewType === "bars" && (
                      <motion.div
                        key="bars"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        {group.skills.map((skill, index) => (
                          <div key={skill.name} className="space-y-2 group">
                            <div className="flex justify-between items-end text-xs gap-4 mb-1 relative">
                              <div className="group/tooltip relative inline-block">
                                <span className="font-sans font-semibold text-slate-300 group-hover/tooltip:text-white transition-colors cursor-help border-b border-dotted border-slate-600 pb-0.5">
                                  {skill.name}
                                </span>
                                {skill.description && (
                                  <div className="absolute bottom-full left-0 mb-2 w-64 p-3 bg-slate-800 border border-slate-700 rounded-lg shadow-xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all z-20 pointer-events-none">
                                    <p className="text-slate-300 text-xs leading-relaxed whitespace-normal font-sans normal-case font-normal">
                                      {skill.description}
                                    </p>
                                    <div className="absolute -bottom-1 left-4 w-2 h-2 bg-slate-800 border-b border-r border-slate-700 transform rotate-45"></div>
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-[10px] uppercase tracking-wider font-bold ${
                                    skill.level >= 90
                                      ? "text-purple-400"
                                      : skill.level >= 75
                                        ? "text-emerald-400"
                                        : skill.level >= 50
                                          ? "text-blue-400"
                                          : "text-slate-400"
                                  }`}
                                >
                                  {skill.level >= 90
                                    ? "Expert"
                                    : skill.level >= 75
                                      ? "Proficient"
                                      : skill.level >= 50
                                        ? "Competent"
                                        : "Beginner"}
                                </span>
                                <span className="font-mono font-bold text-slate-400 shrink-0 group-hover:text-white transition-colors">
                                  {skill.level}%
                                </span>
                              </div>
                            </div>

                            {/* Visual Progress Bar */}
                            <div className="h-2.5 w-full rounded-full bg-slate-950/80 shadow-inner ring-1 ring-inset ring-slate-800/60 overflow-hidden relative">
                              <motion.div
                                initial={{ width: 0, opacity: 0 }}
                                whileInView={{
                                  width: isGroupActive
                                    ? `${skill.level}%`
                                    : "5%",
                                  opacity: 1,
                                }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{
                                  duration: 1.2,
                                  delay: index * 0.15,
                                  ease: "easeOut",
                                }}
                                className={`absolute top-0 left-0 h-full rounded-full transition-all duration-700 bg-gradient-to-r ${
                                  rawGroup.track === "academic"
                                    ? "from-blue-600 to-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                                    : rawGroup.track === "automotive"
                                      ? "from-orange-600 to-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.5)]"
                                      : "from-emerald-600 to-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                                }`}
                              >
                                <div className="absolute inset-0 bg-white/20 w-full animate-pulse mix-blend-overlay" />
                              </motion.div>
                            </div>

                            {/* Description */}
                            {skill.description && (
                              <p className="text-[11px] text-slate-400 font-sans leading-relaxed pt-1 group-hover:text-slate-300 transition-colors">
                                {skill.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {viewType === "radar" && (
                      <motion.div
                        key="radar"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 h-full w-full"
                      >
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart
                            cx="50%"
                            cy="50%"
                            outerRadius="70%"
                            data={group.skills}
                          >
                            <PolarGrid stroke="#334155" />
                            <PolarAngleAxis
                              dataKey="name"
                              tick={{
                                fill: "#94a3b8",
                                fontSize: 10,
                                fontWeight: 600,
                              }}
                            />
                            <PolarRadiusAxis
                              angle={30}
                              domain={[0, 100]}
                              tick={false}
                              axisLine={false}
                            />
                            <Radar
                              name={group.category}
                              dataKey="level"
                              stroke={chartColor}
                              fill={chartColor}
                              fillOpacity={0.4}
                            />
                            <Tooltip content={<CustomTooltip />} />
                          </RadarChart>
                        </ResponsiveContainer>
                      </motion.div>
                    )}

                    {viewType === "pie" && (
                      <motion.div
                        key="pie"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 h-full w-full"
                      >
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={group.skills}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={85}
                              paddingAngle={5}
                              dataKey="level"
                              stroke="none"
                            >
                              {group.skills.map((entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={pieColors[index % pieColors.length]}
                                  opacity={0.8}
                                />
                              ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Instructional Methods Box */}
        <div className="mt-12 bg-bento-card border border-bento-border/60 rounded-2xl p-6 md:p-8 bento-glow transition-all duration-500">
          <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center space-x-1 rounded bg-bento-accent/10 px-2.5 py-1 text-[10px] font-bold text-bento-accent font-mono border border-bento-accent/30 uppercase tracking-wider transition-colors duration-500">
                <Cpu className="h-3 w-3 mr-1" />{" "}
                {isRtl ? "منهج تعليمي متكامل" : "Integrated Pedagogy"}
              </span>
              <h3 className="font-display font-bold text-lg text-white">
                {isRtl
                  ? "الحلقة المغلقة بين الدراسة الأكاديمية والتطبيق العملي"
                  : "The Academic-Practical Loop"}
              </h3>
              <p className="font-sans text-xs text-slate-400 leading-relaxed">
                {isRtl
                  ? "بصفتي مهندساً للسيارات ومعيداً جامعياً، أقوم بتوجيه الطلاب لربط المعرفة النظرية بالتطبيق العملي، مثل حساب نسب التمدد الحراري أو نمذجة بطاريات المركبات الكهربائية (المنظور الأكاديمي)، ثم تطبيقها عبر محاكاة النظم وتحليل البيانات الفنية باستخدام أجهزة التشخيص المتقدمة."
                  : "As an Automotive Engineer and Lecturer's Assistant, I guide students to bridge theoretical knowledge with practical execution. Whether it is calculating thermal expansion ratios or modelling EV battery architectures (academic theory), we validate these models through system simulation and advanced diagnostic data analysis."}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 shrink-0 sm:min-w-[280px]">
              <div className="flex items-start space-x-2">
                <div className="h-5 w-5 rounded-full bg-blue-950 text-blue-400 flex items-center justify-center shrink-0 mt-0.5 border border-blue-900/30">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <span className="font-display font-bold text-xs text-slate-200 block">
                    {isRtl ? "محاضرات أكاديمية" : "Lectures"}
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    {isRtl
                      ? "النظريات العلمية والفيزيائية"
                      : "Scientific Theory"}
                  </span>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <div className="h-5 w-5 rounded-full bg-orange-950 text-orange-400 flex items-center justify-center shrink-0 mt-0.5 border border-orange-900/30">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <span className="font-display font-bold text-xs text-slate-200 block">
                    {isRtl ? "تجارب معملية تطبيقية" : "Applied Labs"}
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    {isRtl ? "تشخيص تشغيلي مباشر" : "Live Diagnosis"}
                  </span>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <div className="h-5 w-5 rounded-full bg-bento-accent/10 text-bento-accent flex items-center justify-center shrink-0 mt-0.5 border border-bento-accent/30 transition-colors duration-500">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <span className="font-display font-bold text-xs text-slate-200 block">
                    {isRtl ? "محاكاة واختبار الأعطال" : "Fault Testing"}
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    {isRtl ? "عزل وتتبع مسار المشاكل" : "Failure Isolation"}
                  </span>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <div className="h-5 w-5 rounded-full bg-slate-950 text-slate-400 flex items-center justify-center shrink-0 mt-0.5 border border-slate-850">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <span className="font-display font-bold text-xs text-slate-200 block">
                    {isRtl ? "نماذج تقييم الأداء" : "Rubrics"}
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    {isRtl ? "التقييم بالمخرجات الملموسة" : "Outcome Grading"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Suggest Skill Modal */}
      <AnimatePresence>
        {isSuggestModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl relative"
            >
              <button
                onClick={() => setIsSuggestModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="font-display text-2xl font-bold text-white mb-2">
                {isRtl ? "اقتراح مهارة جديدة" : "Suggest a New Skill"}
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                {isRtl
                  ? "هل تعتقد أن هناك مهارة يجب إضافتها إلى هذه المصفوفة؟ أرسل اقتراحك هنا."
                  : "Think there is a skill that should be added to this matrix? Submit your suggestion here."}
              </p>

              {submitStatus === "success" ? (
                <div className="py-8 flex flex-col items-center justify-center text-center">
                  <div className="h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-white text-lg">
                    {isRtl ? "تم إرسال الاقتراح!" : "Suggestion Submitted!"}
                  </h4>
                  <p className="text-slate-400 text-sm mt-2">
                    {isRtl ? "شكراً لمساهمتك." : "Thank you for your input."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSuggestSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {isRtl ? "اسم المهارة" : "Skill Name"}
                    </label>
                    <input
                      type="text"
                      required
                      value={suggestForm.name}
                      onChange={(e) =>
                        setSuggestForm({ ...suggestForm, name: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-bento-accent focus:ring-1 focus:ring-bento-accent transition-all"
                      placeholder={
                        isRtl ? "أدخل اسم المهارة" : "Enter skill name"
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {isRtl ? "التصنيف" : "Category"}
                    </label>
                    <select
                      value={suggestForm.category}
                      onChange={(e) =>
                        setSuggestForm({
                          ...suggestForm,
                          category: e.target.value,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-bento-accent focus:ring-1 focus:ring-bento-accent transition-all appearance-none"
                    >
                      <option value="All">
                        {isRtl ? "اختر تصنيف..." : "Select category..."}
                      </option>
                      <option value="Academic & Pedagogical Skills">
                        {isRtl ? "أكاديمي / تربوي" : "Pedagogy"}
                      </option>
                      <option value="Automotive Systems & EV Technology">
                        {isRtl ? "أنظمة السيارات" : "Automotive"}
                      </option>
                      <option value="Advanced Systems Diagnostics">
                        {isRtl ? "تشخيص الأنظمة" : "Diagnostics"}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {isRtl ? "وصف مختصر" : "Brief Description"}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={suggestForm.description}
                      onChange={(e) =>
                        setSuggestForm({
                          ...suggestForm,
                          description: e.target.value,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-bento-accent focus:ring-1 focus:ring-bento-accent transition-all resize-none"
                      placeholder={
                        isRtl
                          ? "اشرح أهمية المهارة..."
                          : "Explain the relevance of this skill..."
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitStatus === "submitting"}
                    className="w-full py-2.5 px-4 bg-bento-accent hover:bg-bento-accent/90 text-white font-semibold rounded-lg transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                  >
                    {submitStatus === "submitting" ? (
                      <span className="flex items-center gap-2">
                        <Activity className="h-4 w-4 animate-spin" />
                        {isRtl ? "جاري الإرسال..." : "Submitting..."}
                      </span>
                    ) : isRtl ? (
                      "إرسال الاقتراح"
                    ) : (
                      "Submit Suggestion"
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
