import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  ArrowRight,
  Award,
  Github,
  Linkedin,
  ChevronDown,
  Wrench,
  MessageSquare,
  ExternalLink,
} from "lucide-react";
import { useContent } from "../ContentContext";
import { useLanguage } from "../LanguageContext";
import EditableImage from "./EditableImage";

export default function Competitions() {
  const { data: portfolioData } = useContent();
  const { isRtl } = useLanguage();
  const competitions = portfolioData.competitions;
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!competitions || competitions.length === 0) return null;

  return (
    <section
      id="competitions"
      className="py-24 bg-slate-950 relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-4 border border-emerald-500/20">
              <Trophy className="w-3.5 h-3.5" />
              {isRtl ? "المسابقات والإنجازات" : "Competitions & Achievements"}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {isRtl
                ? "الريادة في التحديات الهندسية"
                : "Leading Engineering Challenges"}
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              {isRtl
                ? "الإشراف والتوجيه في المسابقات الهندسية المحلية والدولية، وتطوير المهارات العملية والقيادية للطلاب."
                : "Mentoring and leading teams in national and international engineering competitions, fostering practical and leadership skills."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Wrench className="w-5 h-5 text-emerald-400" />
                {isRtl ? "الكفاءات الأساسية" : "Core Competencies"}
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                    {isRtl ? "منصات الأجهزة" : "Hardware Platforms"}
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />{" "}
                      AVR Microcontrollers
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />{" "}
                      VEX Robotics
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />{" "}
                      LEGO Mindstorms
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                    {isRtl ? "التصميم والمحاكاة" : "ECAD & Simulation"}
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />{" "}
                      Altium Designer (PCB Layout)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />{" "}
                      ANSYS (FEA/CFD Simulation)
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                    {isRtl ? "لغات البرمجة" : "Programming Languages"}
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />{" "}
                      C
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />{" "}
                      C++
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {competitions.map((comp, index) => {
              const isExpanded = expandedId === comp.id;
              return (
                <motion.div
                  key={comp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden bg-slate-800 group">
                    <EditableImage
                      uniqueId={`comp-img-${comp.id}`}
                      src={
                        comp.imagePath ||
                        "https://images.unsplash.com/photo-1563206767-5b18f218e8de?q=80&w=2000&auto=format&fit=crop"
                      }
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      alt={comp.name}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end pointer-events-none">
                      <h3 className="text-xl font-bold text-white drop-shadow-md">
                        {comp.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col">
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-sm text-slate-300 font-medium mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {comp.role}
                      </div>
                      <div className="text-sm text-slate-500">
                        {comp.organization}
                      </div>
                    </div>

                    <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                      {comp.description}
                    </p>

                    {comp.achievements && comp.achievements.length > 0 && (
                      <div className="space-y-2 mt-auto pt-4 border-t border-slate-800/50">
                        {comp.achievements.map((achievement, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-sm text-slate-300"
                          >
                            <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{achievement}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden mt-4 pt-4 border-t border-slate-800/50 space-y-4"
                        >
                          {comp.technicalChallenges &&
                            comp.technicalChallenges.length > 0 && (
                              <div>
                                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                                  <Wrench className="w-3.5 h-3.5 text-blue-400" />
                                  {isRtl
                                    ? "التحديات التقنية"
                                    : "Technical Challenges"}
                                </h4>
                                <ul className="space-y-1.5">
                                  {comp.technicalChallenges.map((tc, idx) => (
                                    <li
                                      key={idx}
                                      className="text-sm text-slate-400 flex items-start gap-2"
                                    >
                                      <span className="w-1 h-1 rounded-full bg-blue-500/50 shrink-0 mt-2" />
                                      <span>{tc}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                          {comp.feedback && (
                            <div>
                              <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                                {isRtl ? "الملاحظات والتقييم" : "Feedback"}
                              </h4>
                              <div className="bg-slate-900/80 border border-slate-800/80 rounded p-3 text-sm text-slate-400 italic">
                                "{comp.feedback}"
                              </div>
                            </div>
                          )}

                          {comp.awardCertificateUrl && (
                            <div className="pt-2">
                              <a
                                href={comp.awardCertificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                              >
                                <ExternalLink className="w-4 h-4" />
                                {isRtl
                                  ? "عرض شهادة التقدير"
                                  : "View Award Certificate"}
                              </a>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-800/50">
                      <div className="flex items-center gap-4">
                        {comp.github && (
                          <a
                            href={comp.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 text-sm font-medium"
                          >
                            <Github className="w-4 h-4" />
                            <span>Repo</span>
                          </a>
                        )}
                        {comp.linkedin && (
                          <a
                            href={comp.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-1.5 text-sm font-medium"
                          >
                            <Linkedin className="w-4 h-4" />
                            <span>Post</span>
                          </a>
                        )}
                      </div>

                      <button
                        onClick={() =>
                          setExpandedId(isExpanded ? null : comp.id)
                        }
                        className="text-xs font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-1 bg-slate-800/50 hover:bg-slate-800 px-3 py-1.5 rounded-full"
                      >
                        {isExpanded
                          ? isRtl
                            ? "إخفاء"
                            : "Less"
                          : isRtl
                            ? "تفاصيل"
                            : "Expand"}
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
