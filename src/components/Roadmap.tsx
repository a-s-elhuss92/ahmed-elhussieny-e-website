import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useContent } from '../ContentContext';
import { Briefcase, ChevronRight, MapPin, Calendar, CheckCircle2, X, Award, Wrench, GraduationCap, BookOpen } from 'lucide-react';
import { CVExperience } from '../types';

export default function Roadmap() {
  const { data: portfolioData } = useContent();
  const [selectedMilestone, setSelectedMilestone] = useState<CVExperience | null>(null);
  
  // Reverse experiences to show chronological or keep as is (most recent first)
  // Let's do oldest to newest for a roadmap journey
  const milestones = [...portfolioData.experiences].reverse();

  const getIcon = (track: string) => {
    switch (track) {
      case 'academic': return <BookOpen className="h-5 w-5" />;
      case 'automotive': return <Wrench className="h-5 w-5" />;
      case 'hybrid': return <GraduationCap className="h-5 w-5" />;
      default: return <Briefcase className="h-5 w-5" />;
    }
  };

  const getTrackColor = (track: string) => {
    switch (track) {
      case 'academic': return 'border-blue-500 text-blue-500 bg-blue-500/10';
      case 'automotive': return 'border-orange-500 text-orange-500 bg-orange-500/10';
      case 'hybrid': return 'border-emerald-500 text-emerald-500 bg-emerald-500/10';
      default: return 'border-slate-500 text-slate-500 bg-slate-500/10';
    }
  };

  return (
    <section id="roadmap" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            Professional Journey
          </h2>
          <p className="text-slate-400 font-sans max-w-2xl mx-auto">
            An interactive roadmap of my milestones and career progression. Click on any milestone to explore my roles and achievements.
          </p>
        </div>

        <div className="relative mt-20 pb-20">
          {/* Main timeline path line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-800 -translate-y-1/2 hidden md:block"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-4 overflow-x-auto pb-12 pt-12 custom-scrollbar">
            {milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={milestone.id} className="relative flex flex-col items-center flex-shrink-0 w-64 group cursor-pointer" onClick={() => setSelectedMilestone(milestone)}>
                  
                  {/* Content Box (Desktop layout alternates top/bottom, mobile stacks) */}
                  <div className={`
                    absolute transition-all duration-300 w-full p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md group-hover:border-slate-500 group-hover:bg-slate-800
                    md:group-hover:-translate-y-2
                    ${isEven ? 'md:bottom-full md:mb-8' : 'md:top-full md:mt-8'}
                    hidden md:block
                  `}>
                    <span className="text-[10px] font-mono text-slate-400 mb-1 block">{milestone.period}</span>
                    <h3 className="font-bold text-sm text-white line-clamp-1">{milestone.role}</h3>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-1">{milestone.organization}</p>
                  </div>

                  {/* Tooltip / Key Achievement */}
                  <div className={`
                    absolute left-1/2 -translate-x-1/2 w-64 p-3 rounded-lg border border-slate-700 bg-slate-900/95 backdrop-blur-sm shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 pointer-events-none
                    ${isEven ? 'md:top-full md:mt-8' : 'md:bottom-full md:mb-8'}
                    hidden md:block
                  `}>
                    {/* Tooltip Arrow */}
                    <div className={`
                      absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 border-slate-700 rotate-45
                      ${isEven ? '-top-1.5 border-t border-l' : '-bottom-1.5 border-b border-r'}
                    `}></div>
                    <div className="flex items-start gap-2 relative z-10">
                      <Award className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                        {milestone.responsibilities[0]}
                      </p>
                    </div>
                  </div>

                  {/* Node */}
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className={`relative z-10 w-16 h-16 rounded-full border-4 flex items-center justify-center transition-colors shadow-xl ${getTrackColor(milestone.track)} group-hover:bg-slate-800`}
                  >
                    {getIcon(milestone.track)}
                  </motion.div>

                  {/* Mobile content block */}
                  <div className="mt-4 text-center md:hidden w-full">
                    <span className="text-[10px] font-mono text-slate-400 block">{milestone.period}</span>
                    <h3 className="font-bold text-sm text-white">{milestone.role}</h3>
                    <p className="text-xs text-slate-400">{milestone.organization}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedMilestone && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" onClick={() => setSelectedMilestone(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl custom-scrollbar"
            >
              <div className="sticky top-0 bg-slate-900/90 backdrop-blur-md p-6 border-b border-slate-800 flex justify-between items-start z-10">
                <div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{selectedMilestone.role}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1 font-semibold text-slate-300">
                      <Briefcase className="h-4 w-4" /> {selectedMilestone.organization}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" /> {selectedMilestone.location}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs bg-slate-800 px-2 py-1 rounded">
                      <Calendar className="h-3 w-3" /> {selectedMilestone.period}
                    </span>
                  </div>
                </div>
                <button onClick={() => setSelectedMilestone(null)} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Key Responsibilities</h4>
                <ul className="space-y-4 mb-8">
                  {selectedMilestone.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Skills & Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedMilestone.skillsGained.map((skill, idx) => (
                    <span key={idx} className="text-xs font-mono font-medium text-slate-300 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
