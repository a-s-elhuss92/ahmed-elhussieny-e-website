import React from "react";
import { motion } from "motion/react";
import { useLanguage } from "../LanguageContext";
import { Youtube, Linkedin, ExternalLink, Users, Briefcase, Award } from "lucide-react";
import { useContent } from "../ContentContext";

export default function SocialFeeds() {
  const { data: portfolioData } = useContent();
  const { language, isRtl } = useLanguage();
  const { personalInfo } = portfolioData;

  return (
    <section
      id="social"
      className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 scroll-mt-12 transition-colors duration-500"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {isRtl ? "تواصل معي" : "Connect & Engage"}
          </h2>
          <p className="mt-4 font-sans text-lg text-slate-400">
            {isRtl
              ? "تابع أحدث الشروحات الهندسية والمقالات المهنية عبر قنواتي الرسمية."
              : "Follow my latest engineering tutorials and professional updates on my official channels."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* YouTube Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.5 }}
            className="bg-slate-900/45 rounded-2xl p-6 border border-slate-800/80 bento-glow flex flex-col h-[500px] hover:border-red-500/30 transition-all duration-300"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3 shrink-0">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                    <Youtube className="h-5 w-5 text-red-500" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg">
                    Engineering Insights
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    @engineeringinsights635
                  </p>
                </div>
              </div>
              <a
                href="https://www.youtube.com/@engineeringinsights635?sub_confirmation=1"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg shadow-red-500/20 items-center gap-2"
              >
                <Youtube className="h-4 w-4" />
                {isRtl ? "اشترك الآن" : "Subscribe"}
              </a>
            </div>

            <div className="flex-1 w-full rounded-xl overflow-hidden border border-slate-700/50 relative bg-slate-800/30 group flex flex-col transition-all duration-500 hover:shadow-red-500/10 hover:border-red-500/40">
              {/* Cover Photo Area */}
              <div className="h-24 bg-gradient-to-r from-red-900/40 to-slate-800 w-full relative">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
              </div>
              
              {/* Profile Content */}
              <div className="px-6 pb-6 flex-1 flex flex-col">
                <div className="flex justify-between items-end -mt-10 mb-3">
                  <div className="h-20 w-20 rounded-full bg-slate-900 border-4 border-slate-900 overflow-hidden relative shadow-lg">
                    <div className="absolute inset-0 bg-red-600/20 flex items-center justify-center">
                      <Youtube className="h-8 w-8 text-red-500" />
                    </div>
                  </div>
                  <a href="https://www.youtube.com/@engineeringinsights635" target="_blank" rel="noreferrer" className="mb-2 p-2 bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white rounded-full transition-colors z-10 relative">
                     <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                
                <h3 className="font-display font-bold text-xl text-white">
                  Engineering Insights
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Automotive Engineering, EV Tech, and Diagnostic Masterclasses
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  @engineeringinsights635
                </p>
                
                <div className="mt-auto space-y-3 pt-4 border-t border-slate-700/50">
                   <div className="flex items-center text-sm text-slate-400 gap-2">
                     <Users className="h-4 w-4 text-red-400" />
                     <span>{isRtl ? 'مجتمع هندسي متنامي' : 'Growing Technical Community'}</span>
                   </div>
                   <div className="flex items-center text-sm text-slate-400 gap-2">
                     <Youtube className="h-4 w-4 text-red-400" />
                     <span>{isRtl ? 'دروس مرئية عالية الدقة' : 'High-Quality Video Tutorials'}</span>
                   </div>
                   <div className="flex items-center text-sm text-slate-400 gap-2">
                     <Award className="h-4 w-4 text-orange-400" />
                     <span>{isRtl ? 'شروحات عملية وميدانية' : 'Practical & Field Explanations'}</span>
                   </div>
                </div>
                
                <a
                  href="https://www.youtube.com/@engineeringinsights635"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 w-full py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 relative z-10"
                >
                  <Youtube className="h-4 w-4" />
                  {isRtl ? 'فتح القناة على يوتيوب' : 'View YouTube Channel'}
                </a>
              </div>
            </div>
          </motion.div>

          {/* LinkedIn Static Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-slate-900/45 rounded-2xl p-6 border border-slate-800/80 bento-glow flex flex-col h-[500px] hover:border-blue-500/30 transition-all duration-300"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3 shrink-0">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-blue-600/10 flex items-center justify-center border border-blue-600/20">
                    <Linkedin className="h-5 w-5 text-blue-500" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg">
                    {personalInfo.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    {isRtl ? 'مهندس سيارات' : 'Automotive Engineer'}
                  </p>
                </div>
              </div>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg shadow-blue-500/20 items-center gap-2"
              >
                <Linkedin className="h-4 w-4" />
                {isRtl ? "تواصل معي" : "Connect"}
              </a>
            </div>

            <div className="flex-1 w-full rounded-xl overflow-hidden border border-slate-700/50 relative bg-slate-800/30 group flex flex-col transition-all duration-500 hover:shadow-blue-500/10 hover:border-blue-500/40">
              {/* Cover Photo Area */}
              <div className="h-24 bg-gradient-to-r from-blue-900/40 to-slate-800 w-full relative">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
              </div>
              
              {/* Profile Image & Content */}
              <div className="px-6 pb-6 flex-1 flex flex-col">
                <div className="flex justify-between items-end -mt-10 mb-3">
                  <div className="h-20 w-20 rounded-full bg-slate-900 border-4 border-slate-900 overflow-hidden relative shadow-lg">
                    <img 
                      src="/profile.jpg" 
                      alt={personalInfo.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.nextElementSibling) {
                          (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                        }
                      }}
                    />
                    <div className="hidden h-full w-full bg-blue-600/20 items-center justify-center">
                      <span className="text-2xl font-display font-bold text-blue-300">AE</span>
                    </div>
                  </div>
                  <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="mb-2 p-2 bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white rounded-full transition-colors">
                     <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                
                <h3 className="font-display font-bold text-xl text-white">
                  {personalInfo.name}
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  MSc. Automotive Engineer | Higher Education Teaching Professional | Automotive Technical Trainer
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Cranfield University
                </p>
                
                <div className="mt-auto space-y-3 pt-4 border-t border-slate-700/50">
                   <div className="flex items-center text-sm text-slate-400 gap-2">
                     <Users className="h-4 w-4 text-blue-400" />
                     <span>{isRtl ? '+500 زميل' : '500+ connections'}</span>
                   </div>
                   <div className="flex items-center text-sm text-slate-400 gap-2">
                     <Briefcase className="h-4 w-4 text-emerald-400" />
                     <span>{isRtl ? 'متاح لفرص العمل' : 'Open to work'}</span>
                   </div>
                   <div className="flex items-center text-sm text-slate-400 gap-2">
                     <Award className="h-4 w-4 text-purple-400" />
                     <span>{isRtl ? 'محاضر معتمد' : 'Certified Instructor'}</span>
                   </div>
                </div>
                
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Linkedin className="h-4 w-4" />
                  {isRtl ? 'عرض الملف الشخصي الكامل' : 'View Full Profile'}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
