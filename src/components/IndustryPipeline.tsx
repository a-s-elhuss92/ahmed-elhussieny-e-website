import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Award, 
  RefreshCw,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Target,
  Lightbulb,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const caseStudies = [
  {
    id: 1,
    industryTrend: "Shift to Electric Vehicles (EVs)",
    workplaceChange: "Dealerships report a 40% increase in high-voltage system diagnostics.",
    curriculumUpdate: "Introduced 'EV Thermal Management' & High-Voltage Safety protocols into core thermodynamics and automotive modules.",
    impact: "Students graduate with Tier-1 EV safety awareness.",
    industryTrendAr: "التحول إلى السيارات الكهربائية",
    workplaceChangeAr: "الوكالات تبلغ عن زيادة بنسبة 40% في تشخيص أنظمة الجهد العالي.",
    curriculumUpdateAr: "تم تقديم 'الإدارة الحرارية للمركبات الكهربائية' وبروتوكولات سلامة الجهد العالي ضمن الوحدات الأساسية.",
    impactAr: "يتخرج الطلاب مع وعي عالي بسلامة السيارات الكهربائية من المستوى الأول."
  },
  {
    id: 2,
    industryTrend: "Industry 4.0 & Automation",
    workplaceChange: "Factories transitioning to IoT-monitored pneumatic/hydraulic systems.",
    curriculumUpdate: "Integrated real-time sensor data analysis into the fluid power lab using industry-standard PLCs.",
    impact: "15% increase in immediate post-grad placement in smart manufacturing.",
    industryTrendAr: "الثورة الصناعية الرابعة والأتمتة",
    workplaceChangeAr: "المصانع تنتقل إلى الأنظمة المراقبة بإنترنت الأشياء.",
    curriculumUpdateAr: "دمج تحليل بيانات المستشعرات في الوقت الفعلي في مختبر طاقة الموائع باستخدام أجهزة التحكم المنطقية القابلة للبرمجة.",
    impactAr: "زيادة بنسبة 15% في التوظيف الفوري بعد التخرج في التصنيع الذكي."
  }
];

const badges = [
  { name: "EV Safety Level 2", nameAr: "مستوى الأمان 2 للسيارات الكهربائية", issuer: "Automotive Institute", icon: ShieldCheck, color: "emerald", delay: 0.1 },
  { name: "CAD Certified Professional", nameAr: "محترف معتمد في التصميم", issuer: "Autodesk", icon: Award, color: "blue", delay: 0.2 },
  { name: "Data-Driven Diagnostics", nameAr: "التشخيص المبني على البيانات", issuer: "Mercedes-Benz", icon: Target, color: "orange", delay: 0.3 },
  { name: "Agile Project Management", nameAr: "إدارة المشاريع الرشيقة", issuer: "PMI", icon: Lightbulb, color: "purple", delay: 0.4 }
];

const alumniLocations = [
  { company: "Mercedes-Benz Group", location: "Stuttgart, Germany", locationAr: "شتوتغارت، ألمانيا", count: 12, role: "Diagnostic Engineers", roleAr: "مهندسو تشخيص" },
  { company: "BMW Group", location: "Munich, Germany", locationAr: "ميونخ، ألمانيا", count: 8, role: "EV Powertrain Specialists", roleAr: "أخصائيو مجموعة نقل الحركة" },
  { company: "Tesla", location: "Berlin, Germany", locationAr: "برلين، ألمانيا", count: 5, role: "Manufacturing Engineers", roleAr: "مهندسو تصنيع" },
  { company: "Bosch", location: "Global", locationAr: "عالمي", count: 15, role: "Systems Analysts", roleAr: "محللو أنظمة" },
  { company: "Local Dealerships", location: "MENA Region", locationAr: "منطقة الشرق الأوسط", count: 40, role: "Service Managers", roleAr: "مديرو خدمات" },
];

export default function IndustryPipeline() {
  const { isRtl } = useLanguage();
  const [activeCase, setActiveCase] = useState(0);

  return (
    <section id="industry-pipeline" className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-orange-950/40 text-orange-400 border border-orange-900/40 px-3.5 py-1.5 rounded-full text-xs font-mono">
            <Building2 className="h-4 w-4 text-orange-400" />
            <span>{isRtl ? "الجسر بين الصناعة وقاعة الدراسة" : "Industry-to-Classroom Bridge"}</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl leading-tight">
            {isRtl ? "التعليم القائم على المهارات ومسار الخريجين" : "Skills-Based Education & Alumni Pipeline"}
          </h2>
          <p className="font-sans text-base text-slate-400 leading-relaxed">
            {isRtl 
              ? "مواءمة المناهج مع تحديات العمل الفعلية، والحصول على شهادات مصغرة، وتتبع مسار الخريجين الناجحين في الشركات العالمية."
              : "Aligning coursework with real-time workplace changes, earning microcredentials, and tracking alumni success globally."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* 1. The Industry-to-Classroom Bridge (Large) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-12 lg:col-span-7 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                <RefreshCw className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-xl">
                  {isRtl ? "تحديث المناهج بناءً على الصناعة" : "Curriculum Adaptation"}
                </h3>
                <p className="text-xs text-slate-400">{isRtl ? "تطبيقات وحالات دراسية حقيقية" : "Real-time updates based on corporate challenges"}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              {caseStudies.map((study, idx) => (
                <button 
                  key={study.id}
                  onClick={() => setActiveCase(idx)}
                  className={`flex-1 p-3 rounded-xl border text-left transition-all ${
                    activeCase === idx 
                      ? 'bg-blue-500/10 border-blue-500/50 text-white' 
                      : 'bg-slate-950/50 border-slate-800/60 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-mono mb-1">{isRtl ? "دراسة حالة" : "Case Study"} 0{study.id}</div>
                  <div className="font-semibold text-sm">{isRtl ? study.industryTrendAr : study.industryTrend}</div>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-slate-950/60 rounded-2xl border border-slate-800/50 p-6 flex-1 flex flex-col"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">{isRtl ? "متطلبات العمل" : "Workplace Reality"}</div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {isRtl ? caseStudies[activeCase].workplaceChangeAr : caseStudies[activeCase].workplaceChange}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-mono text-emerald-500 uppercase tracking-wider mb-1">{isRtl ? "استجابة المنهج الدراسي" : "Syllabus Pivot"}</div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {isRtl ? caseStudies[activeCase].curriculumUpdateAr : caseStudies[activeCase].curriculumUpdate}
                      </p>
                    </div>
                  </div>
                  <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-xl p-5 flex flex-col justify-center">
                    <div className="text-emerald-400 mb-2">
                      <GraduationCap className="h-8 w-8" />
                    </div>
                    <div className="text-xs font-mono text-emerald-500/80 uppercase tracking-wider mb-1">{isRtl ? "المخرجات" : "Outcome"}</div>
                    <p className="text-sm font-semibold text-emerald-100 leading-relaxed">
                      {isRtl ? caseStudies[activeCase].impactAr : caseStudies[activeCase].impact}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* 2. Microcredential Badging (Medium) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-12 lg:col-span-5 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Award className="h-48 w-48" />
            </div>
            
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-xl">
                  {isRtl ? "الشهادات المصغرة والشارات" : "Microcredentials"}
                </h3>
                <p className="text-xs text-slate-400">{isRtl ? "التعليم القائم على المهارات" : "Skills-based digital badging"}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 relative z-10 flex-1">
              {badges.map((badge, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: badge.delay }}
                  className="bg-slate-950/50 border border-slate-800/60 rounded-xl p-4 flex flex-col items-center justify-center text-center group hover:bg-slate-800/40 hover:border-slate-700 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-full mb-3 flex items-center justify-center bg-${badge.color}-500/10 text-${badge.color}-400 group-hover:scale-110 transition-transform`}>
                    <badge.icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-[11px] font-bold text-slate-200 mb-1 leading-tight">
                    {isRtl ? badge.nameAr : badge.name}
                  </h4>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{badge.issuer}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 3. Alumni Workplace Map (Full Width) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-12 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 md:p-8 bento-glow relative flex flex-col md:flex-row gap-8 items-center overflow-hidden"
          >
            {/* Abstract Map Background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
               <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                 <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                   <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                 </pattern>
                 <rect width="100%" height="100%" fill="url(#grid-pattern)" />
               </svg>
            </div>

            <div className="w-full md:w-1/3 space-y-4 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white">
                  {isRtl ? "خريطة الخريجين" : "Alumni Network"}
                </h3>
              </div>
              <p className="text-slate-400 font-sans text-sm leading-relaxed">
                {isRtl 
                  ? "تتبع مباشر لمسار نجاح طلابنا، حيث يساهم خريجونا في دفع عجلة الابتكار في أبرز الشركات الهندسية والسيارات على مستوى العالم."
                  : "A direct pipeline to industry success. Our former students are driving innovation at top automotive and engineering firms globally."}
              </p>
              
              <div className="flex items-center gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <div className="text-2xl font-bold font-display text-white">80+</div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase leading-tight">{isRtl ? "خريج في\nشركات رائدة" : "Alumni in\nTop Tier"}</div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-2/3 relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {alumniLocations.map((loc, idx) => (
                <div key={idx} className="bg-slate-950/60 border border-slate-800/60 rounded-xl p-4 flex items-start gap-4 hover:border-emerald-500/30 transition-colors group">
                  <div className="h-10 w-10 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform text-slate-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-200 group-hover:text-emerald-400 transition-colors">
                      {loc.company}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-400">{isRtl ? loc.roleAr : loc.role}</span>
                      <span className="text-[10px] text-slate-600">•</span>
                      <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {isRtl ? loc.locationAr : loc.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
