import React from 'react';
import { motion } from 'motion/react';
import { Settings, Wrench, ShieldCheck, Zap, Briefcase, FileSearch, ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function IndustrialServices() {
  const { t, isRtl } = useLanguage();

  const services = [
    {
      id: 'diagnostic',
      icon: FileSearch,
      title: isRtl ? 'تشخيص أعطال المركبات المتقدم' : 'Advanced Diagnostic Consulting',
      desc: isRtl 
        ? 'تشخيص متقدم لأعطال المحركات والأنظمة الكهربائية والشبكات (CAN/LIN) للمركبات الحديثة وخاصة مرسيدس-بنز باستخدام أجهزة Xentry.' 
        : 'Deep-level troubleshooting for engine, electrical, and CAN/LIN network faults in modern vehicles, specializing in Mercedes-Benz Xentry systems.',
    },
    {
      id: 'training',
      icon: Briefcase,
      title: isRtl ? 'تدريب فني للشركات والورش' : 'Corporate Technical Training',
      desc: isRtl
        ? 'تصميم وتنفيذ برامج تدريبية لرفع كفاءة المهندسين والفنيين في الورش ومراكز الصيانة المعتمدة.'
        : 'Designing and delivering custom technical training programs to elevate the competency of engineers and technicians in certified workshops.',
    },
    {
      id: 'ev',
      icon: Zap,
      title: isRtl ? 'استشارات المركبات الكهربائية والهجينة' : 'EV & Hybrid Systems Advisory',
      desc: isRtl
        ? 'تقديم حلول واستشارات حول أنظمة البطاريات، المحركات الكهربائية، وبروتوكولات الأمان للجهد العالي (HV Safety).'
        : 'Providing expert advice on battery architectures, traction motors, thermal management, and High Voltage (HV) safety protocols.',
    },
    {
      id: 'safety',
      icon: ShieldCheck,
      title: isRtl ? 'إدارة ورش العمل والسلامة الصناعية' : 'Workshop Management & OSHA Safety',
      desc: isRtl
        ? 'تخطيط وتجهيز الورش، وتنفيذ إجراءات السلامة المهنية (OSHA/LOTO) لتقليل الإصابات وزيادة الإنتاجية.'
        : 'Workshop layout planning, operational efficiency audits, and strict implementation of OSHA/LOTO safety procedures to minimize hazards.',
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 scroll-mt-12 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-orange-950/40 text-orange-400 border border-orange-900/40 px-3.5 py-1.5 rounded-full text-xs font-mono">
            <Wrench className="h-4 w-4 text-orange-400" />
            <span>{isRtl ? 'الخدمات الصناعية والاستشارات' : 'Industrial Expertise & Services'}</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl leading-tight">
            {isRtl ? 'حلول صناعية وتدريب ميداني' : 'Consulting & Technical Solutions'}
          </h2>
          <p className="font-sans text-base text-slate-400 leading-relaxed">
            {isRtl 
              ? 'أقدم خدمات استشارية متخصصة وتدريباً فنياً للشركات وورش صيانة السيارات المتقدمة، مع التركيز على دقة التشخيص والسلامة.'
              : 'I offer specialized consulting and corporate training for modern automotive facilities, focusing on diagnostic accuracy, EV safety, and operational excellence.'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon || Settings;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-slate-900/40 rounded-2xl border border-slate-800 p-6 flex flex-col h-full hover:border-orange-500/50 hover:bg-slate-900/80 transition-all bento-glow group"
              >
                <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-orange-400" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-3 leading-tight">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-slate-400 leading-relaxed flex-1">
                  {service.desc}
                </p>
                
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:text-orange-300 transition-colors">
                    {isRtl ? 'طلب استشارة' : 'Request Consultation'}
                    <ArrowRight className={`h-3 w-3 ${isRtl ? 'rotate-180' : ''}`} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
