import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart as BarChartIcon, 
  PieChart as PieChartIcon, 
  Bot, 
  Map,
  Users
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const evalComparisonData = [
  { subject: 'Course Material', ahmed: 4.8, dept: 4.1 },
  { subject: 'Clarity', ahmed: 4.7, dept: 4.0 },
  { subject: 'Engagement', ahmed: 4.9, dept: 3.9 },
  { subject: 'Fairness', ahmed: 4.8, dept: 4.2 },
];

const gradeDistData = [
  { name: 'A', value: 25 },
  { name: 'B', value: 40 },
  { name: 'C', value: 25 },
  { name: 'D', value: 8 },
  { name: 'F', value: 2 },
];
const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#f97316', '#ef4444'];

export default function TeachingImpact() {
  const { isRtl } = useLanguage();

  return (
    <section id="teaching-impact" className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-950/40 text-blue-400 border border-blue-900/40 px-3.5 py-1.5 rounded-full text-xs font-mono">
            <BarChartIcon className="h-4 w-4 text-blue-400" />
            <span>{isRtl ? "تأثير التدريس والأرقام" : "Impact & Future-Proofing"}</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl leading-tight">
            {isRtl ? "مؤشرات الأداء ومهارات المستقبل" : "Evidence of Impact & Future Skills"}
          </h2>
          <p className="font-sans text-base text-slate-400 leading-relaxed">
            {isRtl 
              ? "استعراض لبيانات التقييم، وسياسات الذكاء الاصطناعي، ومواءمة المناهج مع سوق العمل، وجولات منصات التعليم الأونلاين."
              : "Showcasing evaluation metrics, retention rates, AI policies, industry-aligned curriculum mapping, and hybrid course delivery."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* 1. Evaluation Comparison (Medium) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                <BarChartIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white">
                  {isRtl ? "مقارنة التقييمات (المتوسطات)" : "Evaluation Comparison"}
                </h3>
                <p className="text-xs text-slate-400">{isRtl ? "تقييمي مقابل متوسط القسم" : "Personal scores vs. Department average"}</p>
              </div>
            </div>

            <div className="flex-1 w-full h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={evalComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="subject" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} domain={[0, 5]} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: '#e2e8f0' }}
                    cursor={{ fill: 'rgba(30, 41, 59, 0.4)' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
                  <Bar dataKey="ahmed" name={isRtl ? "تقييمي" : "My Score"} fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="dept" name={isRtl ? "القسم" : "Department"} fill="#334155" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* 2. Retention Metrics (Small) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-5 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white">
                  {isRtl ? "معدلات الاحتفاظ بالطلاب" : "Retention Metrics"}
                </h3>
                <p className="text-xs text-slate-400">{isRtl ? "معدل إكمال المقررات" : "Student completion rates"}</p>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-6">
              <div className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                <div>
                  <div className="text-3xl font-display font-bold text-white mb-1">96.8%</div>
                  <div className="text-xs font-mono text-slate-400">Course Completion Rate</div>
                </div>
                <div className="relative w-16 h-16">
                  <svg viewBox="0 0 36 36" className="w-full h-full circular-chart emerald" style={{ transform: 'rotate(-90deg)' }}>
                    <path className="circle-bg" stroke="#1e293b" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="circle" stroke="#10b981" strokeWidth="3" strokeDasharray="96.8, 100" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                <div>
                  <div className="text-3xl font-display font-bold text-white mb-1">94.2%</div>
                  <div className="text-xs font-mono text-slate-400">Lab Attendance</div>
                </div>
                <div className="relative w-16 h-16">
                  <svg viewBox="0 0 36 36" className="w-full h-full circular-chart blue" style={{ transform: 'rotate(-90deg)' }}>
                    <path className="circle-bg" stroke="#1e293b" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="circle" stroke="#3b82f6" strokeWidth="3" strokeDasharray="94.2, 100" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. Grade Distribution (Small) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                <PieChartIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white">
                  {isRtl ? "توزيع الدرجات" : "Grade Distribution"}
                </h3>
                <p className="text-xs text-slate-400">{isRtl ? "أنماط تقييم عادلة" : "Fair grading patterns"}</p>
              </div>
            </div>

            <div className="flex-1 w-full h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gradeDistData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {gradeDistData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} layout="horizontal" verticalAlign="bottom" align="center" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* 4. AI Integration Policy (Small-Medium) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-4 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                <Bot className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-white">
                {isRtl ? "سياسة دمج الذكاء الاصطناعي" : "AI Integration Policy"}
              </h3>
            </div>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              {isRtl 
                ? "مقتطف من خطة المقرر الدراسي يشرح كيفية استخدام الطلاب لأدوات الذكاء الاصطناعي التوليدي بشكل أخلاقي وفعّال في إنجاز المشاريع."
                : "Syllabus excerpt guiding students on ethical and effective use of Generative AI tools in engineering projects."}
            </p>
            <div className="mt-auto bg-slate-950/50 p-4 rounded-xl border border-slate-800/50 text-xs font-mono text-slate-300">
              <span className="text-emerald-400">{"> "}</span>
              {isRtl 
                ? "الاستخدام مسموح لـ: توليد الأفكار، مراجعة الأكواد، هيكلة التقارير." 
                : "Permitted for: Brainstorming, code review, report structuring."}
              <br/><br/>
              <span className="text-red-400">{"> "}</span>
              {isRtl 
                ? "الاستخدام ممنوع لـ: حلول الاختبارات المباشرة، التزييف الأكاديمي." 
                : "Not permitted for: Direct exam solutions, academic misrepresentation."}
            </div>
          </motion.div>

          {/* 5. Curriculum Mapping (Small-Medium) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-4 bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 flex flex-col bento-glow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400">
                  <Map className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white">
                    {isRtl ? "مواءمة المناهج" : "Curriculum Mapping"}
                  </h3>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              {isRtl 
                ? "ربط مخرجات التعلم مع متطلبات سوق العمل الفعلية في الصناعة."
                : "Aligning course learning outcomes with real industry job market demands."}
            </p>

            <div className="flex-1 bg-slate-950/40 rounded-2xl border border-slate-800/50 p-4 relative overflow-hidden flex items-center justify-center">
               <div className="flex flex-col w-full gap-2 relative z-10">
                 <div className="flex items-center justify-between w-full">
                   <div className="bg-slate-900 border border-slate-700 px-2 py-1.5 rounded text-[10px] text-slate-300 text-center w-[40%]">CAD Design</div>
                   <div className="h-px bg-slate-700 flex-1 mx-2 relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 border-t border-r border-slate-700" /></div>
                   <div className="bg-emerald-950/30 border border-emerald-900/50 px-2 py-1.5 rounded text-[10px] text-emerald-400 text-center w-[40%]">Rapid Prototyping</div>
                 </div>
                 <div className="flex items-center justify-between w-full">
                   <div className="bg-slate-900 border border-slate-700 px-2 py-1.5 rounded text-[10px] text-slate-300 text-center w-[40%]">Thermodynamics</div>
                   <div className="h-px bg-slate-700 flex-1 mx-2 relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 border-t border-r border-slate-700" /></div>
                   <div className="bg-emerald-950/30 border border-emerald-900/50 px-2 py-1.5 rounded text-[10px] text-emerald-400 text-center w-[40%]">EV Thermal Mgt</div>
                 </div>
                 <div className="flex items-center justify-between w-full">
                   <div className="bg-slate-900 border border-slate-700 px-2 py-1.5 rounded text-[10px] text-slate-300 text-center w-[40%]">Control Systems</div>
                   <div className="h-px bg-slate-700 flex-1 mx-2 relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 border-t border-r border-slate-700" /></div>
                   <div className="bg-emerald-950/30 border border-emerald-900/50 px-2 py-1.5 rounded text-[10px] text-emerald-400 text-center w-[40%]">Autonomous Bots</div>
                 </div>
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
