import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, GraduationCap, ChevronDown, Award } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const UNIVERSITIES = [
  {
    id: "polytechnic",
    name: {
      en: "Polytechnic Bahrain University",
      ar: "جامعة بوليتكنك البحرين"
    },
    location: {
      en: "ISA Town",
      ar: "مدينة عيسى"
    },
    courses: [
      {
        code: "DA6100",
        title: {
          en: "Fundamentals of Automotive Technology",
          ar: "أساسيات تكنولوجيا السيارات"
        },
        description: {
          en: "Introduction to housekeeping, health and safety procedures, fire extinguishers, safe working practices, tools and equipment. IC engines systems; petrol and diesel fuel supply systems, starting and charging systems, Ignition systems, cooling and lubrication. Power train and chassis systems; vehicle body and chassis types, manual, automatic transmission and transaxle; clutch system, drive shafts/propeller shaft, differential, axle, suspension, steering, and brake systems. Routine maintenance. Repair/service manual",
          ar: "مقدمة عن إجراءات الصحة والسلامة وممارسات العمل الآمنة والمحركات وأنظمة نقل الحركة والهيكل والصيانة الدورية."
        }
      },
      {
        code: "MDA6109",
        title: {
          en: "Hybrid and Electrical Vehicle Technology I",
          ar: "تكنولوجيا السيارات الهجينة والكهربائية 1"
        },
        description: {
          en: "Teaching principles of 1. Personal hazards and environmental considerations related to hybrid and electric vehicles, types of batteries, charging and discharging, cell balancing. 2. High voltage battery state of charge and state of health, cell balancing, cooling and heating system 3. Drive configurations, transmission system, braking system used in hybrid and electric vehicles.",
          ar: "تدريس مبادئ المخاطر البيئية، البطاريات، أنظمة التبريد، وتكوينات القيادة في السيارات الهجينة والكهربائية."
        }
      },
      {
        code: "DA6107",
        title: {
          en: "Powertrain & Chassis Systems II",
          ar: "أنظمة نقل الحركة والهيكل 2"
        },
        description: {
          en: "To develop ability to provide the learners with knowledge about automotive powertrain and chassis systems which compose of manual transaxle, self-adjusting clutch, final drive, steering geometry and wheel alignment, front and rear types of suspension system, electronic parking brake and anti-lock braking system. Furthermore, this course enables the learners to carry out routine service, maintenance and fault finding on various components of powertrain and chassis systems.",
          ar: "تطوير المعرفة بأنظمة نقل الحركة والهيكل وإجراء الصيانة واكتشاف الأعطال."
        }
      }
    ]
  },
  {
    id: "al-ryada",
    name: {
      en: "Al-Ryada University for Science & Technology",
      ar: "جامعة الريادة للعلوم والتكنولوجيا"
    },
    location: {
      en: "Sadat City",
      ar: "مدينة السادات"
    },
    courses: [
      {
        code: "ME111",
        title: {
          en: "Engineering Drawing",
          ar: "الرسم الهندسي"
        },
        description: {
          en: "Conducted practical sessions in Engineering Drawing, guiding undergraduate students through the fundamentals of technical drawing and design. Ensured effective execution of laboratory experiments and demonstrations, reinforcing theoretical concepts through hands-on practice.",
          ar: "جلسات عملية في الرسم الهندسي والتصميم الفني والتطبيقات المعملية."
        }
      },
      {
        code: "ELE 171",
        title: {
          en: "Computer Programming",
          ar: "برمجة الحاسوب"
        },
        description: {
          en: "Taught an introductory course on C++, covering basic syntax, control structures, functions, and object-oriented principles. Students gained hands-on experience in writing, debugging, and optimizing simple programs.",
          ar: "تدريس مقدمة في C++، وتغطية الأساسيات وبناء البرامج البسيطة وتحسينها."
        }
      },
      {
        code: "BSC 114",
        title: {
          en: "Dynamics",
          ar: "الديناميكا"
        },
        description: {
          en: "Focusing on the principles of motion, force, and energy. Covered topics such as kinematics, Newton's laws, work-energy theorem, and system dynamics. Students developed problem-solving skills through practical applications in engineering contexts.",
          ar: "مبادئ الحركة، القوة، والطاقة وتطبيقاتها الهندسية وحل المشكلات."
        }
      },
      {
        code: "BSC 112",
        title: {
          en: "Math II",
          ar: "الرياضيات 2"
        },
        description: {
          en: "Focusing on the principles of integration, types, and techniques. Students developed problem-solving skills through practical applications in engineering contexts.",
          ar: "مبادئ وتقنيات التكامل وتطبيقاتها الهندسية."
        }
      },
      {
        code: "BSC 215",
        title: {
          en: "Math III",
          ar: "الرياضيات 3"
        },
        description: {
          en: "Focusing on the principles of differential equations & Laplace transformation, types, and techniques. Students developed problem-solving skills through practical applications in engineering contexts.",
          ar: "مبادئ المعادلات التفاضلية وتحويلات لابلاس."
        }
      },
      {
        code: "ME223",
        title: {
          en: "Thermodynamics",
          ar: "الديناميكا الحرارية"
        },
        description: {
          en: "Introduces core thermodynamic laws and their engineering applications. Students gain foundational knowledge of energy systems and heat transfer and develop problem-solving skills through practical case studies.",
          ar: "مقدمة لقوانين الديناميكا الحرارية وتطبيقاتها الهندسية وانتقال الحرارة."
        }
      },
      {
        code: "ELE273",
        title: {
          en: "Logic gates",
          ar: "البوابات المنطقية"
        },
        description: {
          en: "To introduce students to the foundational principles of digital logic design, focusing on the behaviour and application of logic gates in computing systems. The course develops analytical and design skills essential for understanding digital circuits and prepares students for advanced topics in computer architecture and embedded systems.",
          ar: "مبادئ تصميم المنطق الرقمي وتطبيقات البوابات المنطقية في الحواسيب."
        }
      }
    ]
  },
  {
    id: "arab-academy",
    name: {
      en: "Arab Academy for Science & Technology",
      ar: "الأكاديمية العربية للعلوم والتكنولوجيا"
    },
    location: {
      en: "Port said",
      ar: "بورسعيد"
    },
    courses: [
      {
        code: "EE238",
        title: {
          en: "Electrical Engineering fundamentals",
          ar: "أساسيات الهندسة الكهربائية"
        },
        description: {
          en: "Introduction to feedback control - Specification of measurement instruments - Pressure measuring instruments - Temperature instruments - Liquid level instruments - Liquid flow instruments – Viscosity - Displacement & velocity measurements - Data Analysis signal transmission.",
          ar: "مقدمة للتحكم وآلات القياس والحرارة وتحليل البيانات."
        }
      },
      {
        code: "ME252",
        title: {
          en: "Mechanical Engineering Drawing",
          ar: "الرسم الهندسي الميكانيكي"
        },
        description: {
          en: "Teaching principles of design in AutoCAD including elements design, process, assembly and/or a system related to specific disciplines, Internal combustion, pumps, turbines and compressors, classification, construction design concepts, Operation, and characteristics.",
          ar: "مبادئ التصميم باستخدام أوتوكاد والمحركات والمضخات ومفاهيم التصميم."
        }
      },
      {
        code: "ME274",
        title: {
          en: "Stress Analysis",
          ar: "تحليل الإجهاد"
        },
        description: {
          en: "To develop ability to calculate normal forces, shearing forces and bending moments in members subjected to various types of loadings. The course enables the students to determine different types of stresses in different members and to calculate the deflection and buckling of beams and columns.",
          ar: "حساب القوى والإجهاد والانحناءات في العناصر تحت أحمال مختلفة."
        }
      },
      {
        code: "EE218",
        title: {
          en: "Instrumentation & Measurements",
          ar: "أجهزة القياس"
        },
        description: {
          en: "To deliver and illustrate the basic concepts of control engineering the different control concepts, sensors, comparators, transducers and amplifiers throughout practical labs and theoretical tutorials.",
          ar: "مفاهيم التحكم وأجهزة الاستشعار والمحولات والمكبرات من خلال المختبرات العملية."
        }
      },
      {
        code: "EE218-MP1",
        title: {
          en: "Manufacturing Process 1",
          ar: "عمليات التصنيع 1"
        },
        description: {
          en: "Chip type machining processes, cutting tools, work holding devices, mechanics of chip formation, and analytical study of machining processes, tool wear, and process accuracy and produced surface finish, precision measurements and metrology, and an overview of non-conventional machining processes throughout practical labs and theoretical tutorials.",
          ar: "عمليات التشغيل الميكانيكي وأدوات القطع والمقاييس وعمليات التصنيع غير التقليدية."
        }
      }
    ]
  }
];

export default function TaughtCourses() {
  const { isRtl } = useLanguage();
  const [expandedUniversity, setExpandedUniversity] = useState<string | null>(UNIVERSITIES[0].id);

  return (
    <section id="taught-courses" className="py-24 relative bg-slate-900 border-b border-bento-border/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`flex items-center gap-4 mb-12 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <div className="w-12 h-12 rounded-xl bg-bento-accent/10 border border-bento-accent/20 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-bento-accent" />
          </div>
          <div>
            <h2 className={`text-3xl sm:text-4xl font-display font-bold text-white ${isRtl ? 'text-right' : 'text-left'}`}>
              {isRtl ? "المقررات التي تم تدريسها" : "Taught Courses"}
            </h2>
            <p className={`text-slate-400 mt-2 ${isRtl ? 'text-right' : 'text-left'}`}>
              {isRtl 
                ? "قائمة بالدورات الأكاديمية التي تم تدريسها في جامعات مختلفة" 
                : "A comprehensive list of academic courses taught across various universities"}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {UNIVERSITIES.map((uni) => (
            <div key={uni.id} className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 hover:border-slate-700">
              <button 
                onClick={() => setExpandedUniversity(expandedUniversity === uni.id ? null : uni.id)}
                className={`w-full p-6 flex items-center justify-between ${isRtl ? 'flex-row-reverse' : ''}`}
              >
                <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
                    <Award className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className={isRtl ? 'text-right' : 'text-left'}>
                    <h3 className="text-xl font-bold text-white font-display">{uni.name[isRtl ? 'ar' : 'en']}</h3>
                    <p className="text-sm text-slate-400">{uni.location[isRtl ? 'ar' : 'en']}</p>
                  </div>
                </div>
                <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <span className="text-sm font-medium text-slate-500 bg-slate-900 px-3 py-1 rounded-full">
                    {uni.courses.length} {isRtl ? 'مقررات' : 'Courses'}
                  </span>
                  <motion.div
                    animate={{ rotate: expandedUniversity === uni.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-slate-500" />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {expandedUniversity === uni.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-slate-800/50">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {uni.courses.map((course, idx) => (
                          <div key={idx} className="bg-slate-900/50 rounded-xl p-5 border border-slate-800/80 hover:border-emerald-500/30 transition-colors group">
                            <div className={`flex items-start gap-3 mb-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                              <div className="p-2 rounded-lg bg-emerald-900/20 text-emerald-400 border border-emerald-500/20 shrink-0">
                                <BookOpen className="w-4 h-4" />
                              </div>
                              <div className={isRtl ? 'text-right' : 'text-left'}>
                                <div className="text-xs font-mono text-emerald-500/80 mb-1">{course.code}</div>
                                <h4 className="text-base font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors">
                                  {course.title[isRtl ? 'ar' : 'en']}
                                </h4>
                              </div>
                            </div>
                            <p className={`text-sm text-slate-400 leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}>
                              {course.description[isRtl ? 'ar' : 'en']}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
