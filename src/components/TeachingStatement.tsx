/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useContent } from '../ContentContext';
import { AcademicCourse, PotentialCourseCategory, PhilosophyPillar } from '../types';
import { 
  BookOpen, Users, Compass, BookOpenCheck, ChevronRight, 
  Search, Grid, List, Sparkles, Award, Settings, Layers, Cpu, Code, Clock
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function TeachingStatement() {
  const { data: portfolioData } = useContent();
  const { language, t, isRtl } = useLanguage();
  const coursesDelivered = portfolioData.academicCourses;
  const potentialCourses = portfolioData.potentialCourses;

  const [activePhilosophyTab, setActivePhilosophyTab] = useState(0);
  const [courseSearch, setCourseSearch] = useState('');

  // Localized philosophy pillars based on the LanguageContext
  const philosophy: PhilosophyPillar[] = [
    {
      title: t('pillar.active.title'),
      description: t('pillar.active.desc'),
      bullets: [
        t('pillar.active.b1'),
        t('pillar.active.b2'),
        t('pillar.active.b3'),
        t('pillar.active.b4'),
      ],
    },
    {
      title: t('pillar.engage.title'),
      description: t('pillar.engage.desc'),
      bullets: [
        t('pillar.engage.b1'),
        t('pillar.engage.b2'),
        t('pillar.engage.b3'),
        t('pillar.engage.b4'),
      ],
    },
    {
      title: t('pillar.community.title'),
      description: t('pillar.community.desc'),
      bullets: [
        t('pillar.community.b1'),
        t('pillar.community.b2'),
        t('pillar.community.b3'),
        t('pillar.community.b4'),
      ],
    },
  ];

  // Helper for localized courses
  const getLocalizedCourse = (code: string, originalName: string, originalDesc: string) => {
    if (language !== 'ar') return { name: originalName, description: originalDesc };
    
    const arCourses: Record<string, { name: string, description: string }> = {
      "EE238": {
        name: "أسس الهندسة الكهربائية",
        description: "مقدمة في التحكم بالتغذية الراجعة. مواصفات ومعايرة أجهزة القياس. تعمق في أجهزة قياس الضغط ودرجة الحرارة ومستوى السوائل والتدفق واللزوجة. يغطي قياسات الإزاحة والسرعة ونقل إشارات تحليل البيانات."
      },
      "ME252": {
        name: "الرسم الهندسي الميكانيكي",
        description: "تدريس مبادئ التصميم الفني باستخدام AutoCAD، بما في ذلك تصميم الأجزاء، العمليات، التجميع، والأنظمة المرتبطة بالتخصصات الهندسية المختلفة. يغطي تصنيف محركات الاحتراق الداخلي والمضخات والتوربينات والضاغطات ومفاهيم تصميمها وتصنيعها وتشغيلها وخصائصها."
      },
      "ME274": {
        name: "تحليل الإجهادات",
        description: "تطوير القدرة على حساب القوى العمودية وقوى القص وعزوم الانحناء في العناصر المعرضة لأنواع مختلفة من الأحمال. يُمكّن الطلاب من تحديد أنواع الإجهادات المختلفة في العناصر الميكانيكية وحساب ترخيم وانبعاج الكمرات والأعمدة."
      },
      "EE218": {
        name: "الأجهزة والقياسات",
        description: "تقديم وتوضيح المفاهيم الأساسية لهندسة التحكم، ومفاهيم التحكم المختلفة، والمستشعرات، والمقارنات، ومحولات العمليات، ومضخمات الإشارات من خلال التجارب المعملية والمحاضرات النظرية."
      },
      "EE218-MP": {
        name: "عمليات التصنيع ١",
        description: "تحليل عمليات تشغيل المعادن وتكوين الرايش، وأدوات القطع، ومثبتات المشغولات. يغطي ميكانيكا تشكيل الرايش، الدراسة التحليلية لعمليات التشغيل، تأكل الأدوات، دقة العمليات، تشطيب الأسطح، القياسات الدقيقة، القياس والمترولوجيا، والتشغيل غير التقليدي."
      },
      "ME111": {
        name: "الرسم الهندسي",
        description: "إدارة الجلسات العملية في الرسم الهندسي، وتوجيه طلاب البكالوريوس في أساسيات الصياغة الفنية والتصميم اليدوي. ضمان التنفيذ الفعال للتجارب المعملية وعروض التصميم بمساعدة الكمبيوتر (CAD)."
      },
      "ELE 171": {
        name: "برمجة الكمبيوتر",
        description: "تدريس مقرر تمهيدي لبرمجة C++، ويغطي بناء الجملة الأساسي، وهياكل التحكم، والدوال، والمصفوفات، ومبادئ البرمجة كائنية التوجه. اكتسب الطلاب خبرة عملية في كتابة وتصحيح وتحسين البرامج البسيطة."
      },
      "BSC 114": {
        name: "الديناميكا",
        description: "التركيز على المبادئ الأساسية للحركة والقوة والطاقة. يغطي موضوعات هامة مثل الكينماتيكا وقوانين نيوتن ونظرية الشغل والطاقة وديناميكا الأنظمة. يطور مهارات حل المشكلات التحليلية في السياقات الهندسية."
      },
      "BSC 112": {
        name: "الرياضيات ٢",
        description: "التركيز على مبادئ التكامل، وأنواعه، والتقنيات التحليلية لحساب المساحات والحجوم. يطور مهارات قوية في حل المشكلات الرياضية من خلال تطبيقات عملية في الهندسة."
      },
      "BSC 215": {
        name: "الرياضيات ٣",
        description: "التركيز على مبادئ المعادلات التفاضلية العادية والجزئية وتحويلات لابلاس والتقنيات التحليلية. يطور الطلاب مهارات متقدمة لنمذجة الأنظمة الفيزيائية المعقدة."
      },
      "ME223": {
        name: "الديناميكا الحرارية",
        description: "يقدم قوانين الديناميكا الحرارية الأساسية، وخصائص المواد النقية، وتطبيقاتها الهندسية. يكتسب الطلاب معرفة تأسيسية بأنظمة الطاقة وانتقال الحرارة مع تطوير مهارات حل المشكلات الهندسية."
      },
      "ELE273": {
        name: "البوابات المنطقية",
        description: "تعريف الطلاب بالمبادئ التأسيسية للتصميم المنطقي الرقمي، مع التركيز على سلوك وتطبيقات البوابات المنطقية في الأنظمة الحاسوبية. يطور مهارات التحليل والتصميم الأساسية لفهم الدوائر الرقمية ومعمارياتها."
      }
    };
    
    return arCourses[code] || { name: originalName, description: originalDesc };
  };

  // Localized potential categories map
  const getLocalizedCategory = (category: string) => {
    if (language !== 'ar') return category;
    const catMap: Record<string, string> = {
      "Fundamental Courses": "المقررات التأسيسية",
      "Automotive Engineering": "هندسة السيارات",
      "Mechanical Engineering": "الهندسة الميكانيكية",
      "CAD Courses": "مقررات التصميم CAD",
      "Mechatronics Engineering": "هندسة الميكاترونكس"
    };
    return catMap[category] || category;
  };

  // Localized potential courses map
  const getLocalizedPotentialCourse = (courseName: string) => {
    if (language !== 'ar') return courseName;
    const coursesMap: Record<string, string> = {
      "Engineering Mechanics": "ميكانيكا هندسية",
      "Linear Algebra": "الجبر الخطي",
      "Calculus": "التفاضل والتكامل",
      "Introduction to Electric Circuits": "مقدمة في الدوائر الكهربائية",
      "Internal Combustion Engines": "محركات الاحتراق الداخلي",
      "Automotive Powertrains": "مجموعات نقل الحركة للسيارات",
      "Automotive Chassis Systems": "أنظمة شاسيه السيارات",
      "Automotive Electric & Electronic Systems": "الأنظمة الكهربائية والإلكترونية للسيارات",
      "Vehicle Design & Repair Courses": "مساقات تصميم وإصلاح المركبات",
      "Fluid Dynamics": "ديناميكا السوائل",
      "Heat Transfer": "انتقال الحرارة",
      "Introduction to Thermodynamics": "مقدمة في الديناميكا الحرارية",
      "Stress Analysis": "تحليل الإجهادات م٢",
      "Machine Design": "تصميم الآلات",
      "Manufacturing Technology & Process": "تكنولوجيا وعمليات التصنيع",
      "Mechanical Vibration": "الاهتزازات الميكانيكية",
      "AutoCAD": "أوتوكاد AutoCAD",
      "SolidWorks": "سوليدوركس SolidWorks",
      "CATIA": "كاتيا CATIA",
      "Solid Edge Drawing Courses": "مساقات رسم Solid Edge",
      "Mechatronics Systems": "أنظمة الميكاترونكس",
      "MATLAB & Simulink Simulation": "محاكاة MATLAB & Simulink",
      "FEA (ANSYS Workbench) Based Courses": "تحليل العناصر المحدودة ANSYS",
      "PLC (Siemens S-7) Systems": "أنظمة التحكم PLC سيمنز",
      "Microcontroller Courses": "مساقات الميكروكنترولر والآردوينو"
    };
    return coursesMap[courseName] || courseName;
  };

  // Word count and reading time helpers
  const getWordCount = (text: string) => {
    return text.trim().split(/\s+/).filter(Boolean).length;
  };

  // 200 words per minute for overall philosophy reading estimation
  const totalPhilosophyText = philosophy.map(p => `${p.title} ${p.description} ${p.bullets.join(' ')}`).join(' ');
  const totalPhilosophyWords = getWordCount(totalPhilosophyText);
  const totalPhilosophyReadTimeMin = Math.max(1, Math.ceil(totalPhilosophyWords / 200));

  // 3.33 words per second for precise selected pillar estimation
  const activePillar = philosophy[activePhilosophyTab];
  const activePillarText = `${activePillar.title} ${activePillar.description} ${activePillar.bullets.join(' ')}`;
  const activePillarWords = getWordCount(activePillarText);
  const activePillarReadTimeSec = Math.ceil(activePillarWords / 3.33);

  // Calculate full section read time
  const fullSectionText = [
    t('teaching.title'),
    t('teaching.intro'),
    totalPhilosophyText,
    coursesDelivered.map(c => {
      const loc = getLocalizedCourse(c.code, c.name, c.description);
      return `${c.code} ${loc.name} ${loc.description}`;
    }).join(' '),
    potentialCourses.map(p => p.category + " " + p.courses.join(' ')).join(' ')
  ].join(' ');
  const fullSectionReadTimeMin = Math.max(1, Math.ceil(getWordCount(fullSectionText) / 200));

  // Filter courses based on search
  const filteredCourses = coursesDelivered.filter(course => {
    const localized = getLocalizedCourse(course.code, course.name, course.description);
    return (
      localized.name.toLowerCase().includes(courseSearch.toLowerCase()) ||
      course.code.toLowerCase().includes(courseSearch.toLowerCase()) ||
      localized.description.toLowerCase().includes(courseSearch.toLowerCase())
    );
  });

  // Helper icons for the philosophy pillars
  const getPhilosophyIcon = (title: string) => {
    // Check either Arabic or English titles
    if (title.includes("Active") || title.includes("التعلم") || title.includes("نشط")) {
      return <Compass className="h-5 w-5 text-emerald-400" />;
    }
    if (title.includes("Engage") || title.includes("المشاركة") || title.includes("تفاعل")) {
      return <Sparkles className="h-5 w-5 text-orange-400" />;
    }
    if (title.includes("Community") || title.includes("المجتمع") || title.includes("تواصل")) {
      return <Users className="h-5 w-5 text-blue-400" />;
    }
    return <BookOpen className="h-5 w-5 text-purple-400" />;
  };

  // Helper icon for potential categories
  const getCategoryIcon = (category: string) => {
    if (category.includes("Fundamental") || category.includes("التأسيسية")) return <Layers className="h-4 w-4 text-emerald-400" />;
    if (category.includes("Automotive") || category.includes("السيارات")) return <Settings className="h-4 w-4 text-orange-400" />;
    if (category.includes("Mechanical") || category.includes("الميكانيكية") || category.includes("الهندسة")) return <Cpu className="h-4 w-4 text-blue-400" />;
    if (category.includes("CAD") || category.includes("التصميم")) return <Award className="h-4 w-4 text-purple-400" />;
    return <Code className="h-4 w-4 text-teal-400" />;
  };

  return (
    <section id="teaching" className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 scroll-mt-12 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 px-3.5 py-1.5 rounded-full text-xs font-mono">
              <BookOpenCheck className="h-4 w-4 text-emerald-400" />
              <span>{t('teaching.badge')}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 bg-slate-900/60 text-slate-400 border border-slate-800/60 px-3.5 py-1.5 rounded-full text-xs font-mono" title="Estimated reading time for the entire Teaching section">
              <Clock className="h-3.5 w-3.5 text-emerald-400" />
              <span>~{fullSectionReadTimeMin} {language === 'ar' ? 'دقائق قراءة متوقعة' : 'min estimated reading time'}</span>
            </div>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl leading-tight">
            {t('teaching.title')}
          </h2>
          <p className="font-sans text-base text-slate-400 leading-relaxed">
            {t('teaching.intro')}
          </p>
        </div>

        {/* University Impact Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: isRtl ? 'سنوات الخبرة الأكاديمية' : 'Years Academic Exp.', value: '8+', icon: BookOpen },
            { label: isRtl ? 'المقررات التي تم تدريسها' : 'Courses Delivered', value: '12', icon: Layers },
            { label: isRtl ? 'تقييم الطلاب المتوقع' : 'Student Satisfaction', value: '4.9/5', icon: Sparkles },
            { label: isRtl ? 'مشاريع التخرج المدعومة' : 'Capstone Projects', value: '15+', icon: Award },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col items-center text-center bento-glow"
            >
              <stat.icon className="h-5 w-5 text-emerald-400 mb-2" />
              <span className="font-display text-2xl font-bold text-white mb-1">{stat.value}</span>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Bento Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Philosophy Pillars (Tabbed layout) - 5 Cols */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 bg-slate-900/40 rounded-2xl border border-slate-800 p-6 flex flex-col h-full justify-between bento-glow relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-2 gap-2">
                <h3 className="font-display text-xl font-bold text-white">
                  {t('teaching.beliefs')}
                </h3>
                <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-900 shrink-0" title="Estimated total reading time for the Teaching Philosophy section">
                  <Clock className="h-3 w-3 text-emerald-400" />
                  <span>~{totalPhilosophyReadTimeMin} {language === 'ar' ? 'دقائق قراءة' : 'min read'}</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-mono mb-6 uppercase tracking-wider">
                {t('teaching.clickPillar')}
              </p>

              {/* Pillar Selector Tabs */}
              <div className="space-y-3 mb-6">
                {philosophy.map((pillar, idx) => (
                  <button
                    key={pillar.title}
                    onClick={() => setActivePhilosophyTab(idx)}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border text-left cursor-pointer transition-all ${
                      activePhilosophyTab === idx 
                        ? 'bg-slate-950 border-emerald-500/30 text-white shadow-lg shadow-emerald-500/5' 
                        : 'bg-slate-950/20 border-slate-900 hover:bg-slate-950/40 hover:border-slate-800 text-slate-400 hover:text-slate-300'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      activePhilosophyTab === idx ? 'bg-slate-900 border border-slate-800' : 'bg-slate-950'
                    }`}>
                      {getPhilosophyIcon(pillar.title)}
                    </div>
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                      <span className="font-display font-bold text-sm block">
                        {pillar.title}
                      </span>
                      <span className="text-[10px] text-slate-500 font-sans block truncate max-w-[220px]">
                        {pillar.description}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Pillar Details Box with Framer Motion Switch */}
              <div className="p-5 rounded-xl bg-slate-950/60 border border-slate-900/80 min-h-[220px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhilosophyTab + '-' + language}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between w-full border-b border-slate-900 pb-2 gap-2">
                      <div className="flex items-center gap-2">
                        {getPhilosophyIcon(philosophy[activePhilosophyTab].title)}
                        <h4 className="font-display font-bold text-base text-white">
                          {philosophy[activePhilosophyTab].title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-1 text-[9px] font-mono text-slate-500 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-900 shrink-0">
                        <Clock className="h-2.5 w-2.5 text-emerald-500/80" />
                        <span>~{activePillarReadTimeSec} {language === 'ar' ? 'ثانية قراءة' : 's read'}</span>
                      </div>
                    </div>
                    <p className="font-sans text-slate-300 text-sm leading-relaxed italic">
                      "{philosophy[activePhilosophyTab].description}"
                    </p>
                    <ul className="space-y-2 pt-2">
                      {philosophy[activePhilosophyTab].bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start text-xs font-sans text-slate-400 leading-relaxed">
                          <ChevronRight className={`h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5 ${isRtl ? 'ml-1 rotate-180' : 'mr-1'}`} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            
            <div className="border-t border-slate-900 mt-6 pt-4 text-[11px] font-mono text-slate-500 flex items-center justify-between gap-2">
              <span>{t('teaching.blueprint')}</span>
              <span>{t('teaching.institutions')}</span>
            </div>
          </motion.div>

          {/* Column 2: Courses Delivered & Future Potential - 7 Cols */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Courses Grid / Search */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="bg-slate-900/40 rounded-2xl border border-slate-800 p-6 bento-glow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {t('teaching.deliveredTitle')}
                  </h3>
                  <p className="text-xs text-slate-400 font-sans mt-0.5">
                    {t('teaching.deliveredSubtitle')}
                  </p>
                </div>

                {/* Search Box */}
                <div className="relative">
                  <Search className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-2.5 h-4 w-4 text-slate-500`} />
                  <input
                    type="text"
                    placeholder={t('teaching.searchPlaceholder')}
                    value={courseSearch}
                    onChange={(e) => setCourseSearch(e.target.value)}
                    className={`py-2 bg-slate-950 border border-slate-900 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors w-full sm:w-[200px] ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'}`}
                  />
                </div>
              </div>

              {/* Scrollable Course Container */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[360px] overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence>
                  {filteredCourses.map((course, index) => {
                    const localized = getLocalizedCourse(course.code, course.name, course.description);
                    return (
                      <motion.div
                        key={course.code}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: (index % 2) * 0.05 }}
                        className="p-4 rounded-xl bg-slate-950/60 border border-slate-900 hover:border-slate-800 transition-colors flex flex-col justify-between"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="inline-block bg-slate-900 text-emerald-400 border border-emerald-950 font-mono text-[10px] px-2 py-0.5 rounded font-bold">
                              {course.code}
                            </span>
                          </div>
                          <h4 className="font-display font-bold text-sm text-white">
                            {localized.name}
                          </h4>
                          <p className="font-sans text-xs text-slate-400 leading-relaxed line-clamp-3">
                            {localized.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {filteredCourses.length === 0 && (
                  <div className="col-span-2 text-center py-12">
                    <BookOpen className="h-8 w-8 text-slate-700 mx-auto mb-2" />
                    <span className="font-sans text-xs text-slate-500 block">
                      {t('teaching.noCourses')}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Future Potential Courses */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
              className="bg-slate-900/40 rounded-2xl border border-slate-800 p-6 bento-glow"
            >
              <div className="mb-4">
                <h3 className="font-display text-lg font-bold text-white">
                  {t('teaching.potentialTitle')}
                </h3>
                <p className="text-xs text-slate-400 font-sans mt-0.5">
                  {t('teaching.potentialSubtitle')}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                {potentialCourses.map((cat, index) => (
                  <div 
                    key={cat.category}
                    className="p-4 rounded-xl bg-slate-950/60 border border-slate-900 hover:border-emerald-500/10 transition-colors flex flex-col space-y-3"
                  >
                    <div className="flex items-center gap-1.5 pb-2 border-b border-slate-900">
                      {getCategoryIcon(cat.category)}
                      <h4 className="font-display font-bold text-[11px] text-white leading-tight truncate">
                        {getLocalizedCategory(cat.category)}
                      </h4>
                    </div>
                    <ul className="space-y-1.5 flex-1">
                      {cat.courses.map((courseName) => (
                        <li key={courseName} className="text-[10px] font-sans text-slate-400 leading-tight flex items-start">
                          <span className={`inline-block h-1 w-1 rounded-full bg-slate-700 mt-1.5 shrink-0 ${isRtl ? 'ml-1.5' : 'mr-1.5'}`} />
                          <span>{getLocalizedPotentialCourse(courseName)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
