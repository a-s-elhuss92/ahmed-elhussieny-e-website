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
  { semester: 'Fall 2021', score: 3.8 },
  { semester: 'Spring 2022', score: 4.1 },
  { semester: 'Fall 2022', score: 4.3 },
  { semester: 'Spring 2023', score: 4.6 },
  { semester: 'Fall 2023', score: 4.8 },
  { semester: 'Spring 2024', score: 4.9 },
];

const syllabusMap = [
  { week: 'Week 1-3', topic: 'Fundamentals & Theory', status: 'completed' },
  { week: 'Week 4-7', topic: 'Hands-on Workshops', status: 'current' },
  { week: 'Week 8-11', topic: 'Project Based Learning', status: 'upcoming' },
  { week: 'Week 12-14', topic: 'Final Assessment', status: 'upcoming' },
];

const pivotLog = [
  {
    id: 1,
    title: "Heavy Lecture Format",
    failed: "Students lost focus during 2-hour theoretical lectures, resulting in lower retention rates and poor lab performance.",
    pivot: "Flipped Classroom Model",
    success: "Moved theory to short pre-recorded videos. Used class time for interactive problem-solving and immediate application.",
  },
  {
    id: 2,
    title: "Standard Written Exams",
    failed: "Exams failed to measure practical engineering skills, causing a disconnect between grades and actual workshop ability.",
    pivot: "Project-Based Assessments",
    success: "Replaced 50% of written exams with physical prototype builds and peer-reviewed design reports.",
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
            
            <div className="relative z-10 flex-1 flex flex-col justify-end p-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">
                    {isRtl ? "القيم الجوهرية للتدريس" : "Core Teaching Philosophy"}
                  </h3>
                  <p className="text-slate-400 font-sans text-sm max-w-lg">
                    {isRtl 
                      ? "فيديو تمهيدي يشرح الشغف والمنهجية خلف قاعات الدراسة."
                      : "A 2-minute introductory video explaining the passion and methodology behind the classroom."}
                  </p>
                </div>
                
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="h-16 w-16 bg-emerald-500/20 border border-emerald-500/50 rounded-full flex items-center justify-center text-emerald-400 hover:bg-emerald-500/40 hover:scale-110 transition-all backdrop-blur-md"
                >
                  {isPlaying ? <Pause className="h-6 w-6" /> : <Play className={`h-6 w-6 ${isRtl ? "-ml-1" : "ml-1"}`} />}
                </button>
              </div>

              {/* Fake timeline / progress */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-4">
                 <motion.div 
                   className="h-full bg-emerald-500 rounded-full"
                   initial={{ width: "0%" }}
                   animate={{ width: isPlaying ? "100%" : "35%" }}
                   transition={{ duration: isPlaying ? 120 : 0, ease: "linear" }}
                 />
              </div>
            </div>
          </motion.div>

          {/* 2. Behind the scenes (Small) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow relative overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400">
                <Mic className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-white">
                {isRtl ? "خلف الكواليس" : "Behind-the-Scenes"}
              </h3>
            </div>
            
            <p className="text-sm text-slate-400 mb-6 flex-1">
              {isRtl 
                ? "استمع إلى الملاحظات الصوتية التي تشرح منطق تصميم الواجبات المعقدة وكيفية بناء المشاريع."
                : "Listen to audio notes explaining the logic and preparation behind complex assignment designs."}
            </p>

            <div className="space-y-3">
               {[1, 2].map((i) => (
                 <div key={i} className="flex items-center gap-3 bg-slate-950/60 p-3 rounded-xl border border-slate-800/50 hover:border-orange-500/30 transition-colors cursor-pointer group">
                   <button className="h-8 w-8 bg-slate-800 rounded-full flex items-center justify-center text-slate-300 group-hover:text-orange-400 transition-colors">
                     <Play className="h-3 w-3 ml-0.5" />
                   </button>
                   <div className="flex-1">
                     <div className="h-1 bg-slate-800 rounded-full w-full overflow-hidden">
                       <div className="h-full bg-slate-700 w-1/3 group-hover:bg-orange-500/50 transition-colors" />
                     </div>
                   </div>
                   <span className="text-[10px] font-mono text-slate-500">1:24</span>
                 </div>
               ))}
            </div>
          </motion.div>

          {/* 3. Interactive Syllabus Map (Medium) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-5 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                <Map className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-white">
                {isRtl ? "الخريطة التفاعلية للمنهج" : "Interactive Syllabus Map"}
              </h3>
            </div>

            <div className="relative flex-1 pl-4 rtl:pl-0 rtl:pr-4">
              {/* Vertical line */}
              <div className={`absolute top-2 bottom-2 w-px bg-slate-800 ${isRtl ? "right-6" : "left-6"}`} />
              
              <div className="space-y-6 relative">
                {syllabusMap.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className={`
                      relative z-10 w-4 h-4 rounded-full mt-1 shrink-0
                      ${item.status === 'completed' ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 
                        item.status === 'current' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] border-2 border-emerald-950' : 
                        'bg-slate-800 border-2 border-slate-700'}
                    `} />
                    <div>
                      <div className="text-[10px] font-mono text-slate-500 font-semibold mb-1 uppercase tracking-wider">{item.week}</div>
                      <div className={`text-sm font-medium ${item.status === 'upcoming' ? 'text-slate-400' : 'text-slate-200'}`}>
                        {item.topic}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 4. Data Dashboard (Medium) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-7 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-white">
                  {isRtl ? "مؤشرات الأداء والتقييم" : "Evaluation Dashboards"}
                </h3>
              </div>
              <div className="text-[10px] bg-slate-950 border border-slate-800 text-slate-400 px-2 py-1 rounded font-mono">
                2021 - 2024
              </div>
            </div>

            <div className="flex-1 w-full h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={evaluationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="semester" 
                    stroke="#475569" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#475569" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    domain={[3.5, 5]} 
                    tickCount={4}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#a855f7" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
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
