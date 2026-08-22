import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Map, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Mic, 
  Video, 
  BookOpen,
  Volume2,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import bgImage from '../assets/images/academic_auto_desk_1785850950778.jpg';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

// Mock Data for Charts
const evaluationData = [
  { semester: 'Fall 2021', score: 3.9 },
  { semester: 'Spring 2022', score: 4.2 },
  { semester: 'Fall 2022', score: 4.4 },
  { semester: 'Spring 2023', score: 4.6 },
  { semester: 'Fall 2023', score: 4.7 },
  { semester: 'Spring 2024', score: 4.8 },
  { semester: 'Fall 2024', score: 4.8 },
  { semester: 'Spring 2025', score: 4.9 },
  { semester: 'Fall 2025', score: 4.9 },
  { semester: 'Spring 2026', score: 5.0 },
];

const syllabusMap = [
  { week: 'Week 1-3', topic: 'DA6100: Fundamentals of Automotive Technology', status: 'completed' },
  { week: 'Week 4-7', topic: 'MDA6109: Hybrid & EV Technology I', status: 'completed' },
  { week: 'Week 8-11', topic: 'DA6107: Powertrain & Chassis Systems II & PBL', status: 'current' },
  { week: 'Week 12-14', topic: 'Advanced Diagnostic Simulator & Assessment', status: 'upcoming' },
];

const pivotLog = [
  {
    id: 1,
    title: "Heavy Theoretical Automotive Lectures",
    failed: "Students struggled to connect complex hybrid powertrain theory to actual vehicle components, leading to low engagement during 2-hour lectures.",
    pivot: "Problem-Based Learning (PBL) Implementation",
    success: "Introduced the structured '7-Step' PBL process with hands-on diagnostic loops, dramatically increasing technical readiness for modern workshops.",
  },
  {
    id: 2,
    title: "Standard Written Engineering Exams",
    failed: "Traditional thermodynamics and mechanics exams failed to measure practical engineering skills and physical troubleshooting ability.",
    pivot: "Physical Prototyping & Formula Student",
    success: "Replaced standard assessments with physical prototype builds, design reports, and established the university's first Formula Student team for real-world application.",
  }
];

export default function TeachingInnovations() {
  const { language, isRtl } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePivot, setActivePivot] = useState(0);

  const nextPivot = () => setActivePivot((p) => (p + 1) % pivotLog.length);
  const prevPivot = () => setActivePivot((p) => (p - 1 + pivotLog.length) % pivotLog.length);

  return (
    <section id="innovations" className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 px-3.5 py-1.5 rounded-full text-xs font-mono">
            <SparklesIcon className="h-4 w-4 text-emerald-400" />
            <span>{isRtl ? "ابتكارات التدريس" : "Pedagogy Innovations"}</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl leading-tight">
            {isRtl ? "مستقبل التعلم التفاعلي" : "Interactive & Adaptive Learning"}
          </h2>
          <p className="font-sans text-base text-slate-400 leading-relaxed">
            {isRtl 
              ? "استكشاف أدوات التدريس الحديثة، ولوحات البيانات، والرؤى المباشرة خلف الكواليس لتجربة تعليمية متطورة."
              : "Exploring modern teaching tools, data-driven insights, and behind-the-scenes methodology for an evolved learning experience."}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* 1. Philosophy Video (Large) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 bg-slate-900/45 border border-slate-800/80 rounded-3xl overflow-hidden relative group bento-glow min-h-[300px] sm:min-h-[400px] flex flex-col"
          >
            <div className="absolute inset-0 bg-slate-950/20 z-0">
               {/* Placeholder background representing a video */}
               <img 
                 src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
                 alt="Philosophy Video Background" 
                 className="w-full h-full object-cover opacity-30 grayscale mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
            </div>
            
            </motion.div>

          {/* 5. Failure & Pivot Log (Full Width) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-12 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 md:p-8 bento-glow relative"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">
                  {isRtl ? "سجل الإخفاق والتطوير" : "Failure & Pivot Log"}
                </h3>
                <p className="text-slate-400 font-sans text-sm">
                  {isRtl 
                    ? "الشفافية في التدريس: عرض الطرق التي لم تنجح وكيف تم تعديلها بنجاح."
                    : "Transparency in teaching: showcasing methods that fell short and how they were adapted."}
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={prevPivot} className="p-2 bg-slate-800 text-slate-300 rounded-full hover:bg-slate-700 transition-colors">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button onClick={nextPivot} className="p-2 bg-slate-800 text-slate-300 rounded-full hover:bg-slate-700 transition-colors">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden min-h-[160px]">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activePivot}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {/* Failed Method */}
                  <div className="bg-red-950/20 border border-red-900/30 rounded-2xl p-6 relative">
                    <div className="absolute top-4 right-4 text-red-500/20">
                      <AlertTriangle className="h-16 w-16" />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 text-red-400 font-semibold mb-3">
                        <AlertTriangle className="h-4 w-4" />
                        <span className="text-xs font-mono uppercase tracking-wider">Initial Method</span>
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">{pivotLog[activePivot].title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{pivotLog[activePivot].failed}</p>
                    </div>
                  </div>

                  {/* Successful Pivot */}
                  <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-2xl p-6 relative">
                    <div className="absolute top-4 right-4 text-emerald-500/20">
                      <CheckCircle2 className="h-16 w-16" />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-3">
                        <CheckCircle2 className="h-4 w-4" />
                        <span className="text-xs font-mono uppercase tracking-wider">Successful Pivot</span>
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">{pivotLog[activePivot].pivot}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{pivotLog[activePivot].success}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SparklesIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
      <path d="M4 17v2" />
      <path d="M5 18H3" />
    </svg>
  )
}
