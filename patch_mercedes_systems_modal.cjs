const fs = require('fs');
let content = fs.readFileSync('src/components/MercedesSystems.tsx', 'utf8');

// 1. Add X, Info to lucide-react imports
content = content.replace(
  '  Volume2,\n} from "lucide-react";',
  '  Volume2,\n  X,\n  Info,\n} from "lucide-react";'
);

// 2. Add techSpecs to SYSTEMS
content = content.replace(
  'simulateComponentId: "maf",\n  },',
  'simulateComponentId: "maf",\n    techSpecs: "• ECU: Bosch ME-SFI v2.8\\n• Injectors: Solenoid-valve, max 200 bar\\n• Ignition: Multi-spark\\n• VVT: 40° crank angle adjustment",\n    techSpecsAr: "• وحدة التحكم: Bosch ME-SFI v2.8\\n• الحاقنات: صمام لولبي، 200 بار بحد أقصى\\n• الإشعال: متعدد الشرارات\\n• الصمامات المتغيرة: تعديل زاوية الكرنك بمقدار 40 درجة",\n  },'
);

content = content.replace(
  'simulateComponentId: "fuse_1",\n  },',
  'simulateComponentId: "fuse_1",\n    techSpecs: "• Thermostat: Map-controlled (95°C - 105°C)\\n• Fan: PWM 400W-850W module\\n• Coolant Flow: 250 L/min max\\n• Intercooler: Air-to-water closed loop",\n    techSpecsAr: "• الثرموستات: يتم التحكم فيه بالخريطة (95-105 درجة مئوية)\\n• المروحة: وحدة PWM 400 واط - 850 واط\\n• تدفق سائل التبريد: 250 لتر/دقيقة كحد أقصى\\n• المبرد البيني: حلقة مغلقة (هواء-ماء)",\n  },'
);

content = content.replace(
  'simulateComponentId: "relay_main",\n  },',
  'simulateComponentId: "relay_main",\n    techSpecs: "• Pump Type: Vane pump (regulated)\\n• Low Pressure Stage: 1.5 - 2.0 bar\\n• High Pressure Stage: 3.5 - 4.5 bar\\n• Control: PWM Solenoid Valve",\n    techSpecsAr: "• نوع المضخة: مضخة ريشية (منظمة)\\n• مرحلة الضغط المنخفض: 1.5 - 2.0 بار\\n• مرحلة الضغط العالي: 3.5 - 4.5 بار\\n• التحكم: صمام لولبي PWM",\n  },'
);

content = content.replace(
  'simulateComponentId: "relay_fuel",\n  },',
  'simulateComponentId: "relay_fuel",\n    techSpecs: "• Struts: Air springs with ADS (Adaptive Damping System)\\n• Compressor: 15-18 bar max\\n• Valve Block: 5-way solenoid distribution\\n• Sensors: 4x height, 3x acceleration",\n    techSpecsAr: "• الدعامات: نوابض هوائية مع نظام (ADS)\\n• الضاغط: 15-18 بار بحد أقصى\\n• كتلة الصمامات: توزيع لولبي خماسي الاتجاهات\\n• المستشعرات: 4 للارتفاع، 3 للتسارع",\n  },'
);

content = content.replace(
  'simulateComponentId: "battery",\n  },',
  'simulateComponentId: "battery",\n    techSpecs: "• Torque Split: 45:55 (Front:Rear default)\\n• Transfer Case: Integrated multi-disc clutch\\n• Traction: 4ETS individual wheel braking\\n• Actuation: Electro-hydraulic",\n    techSpecsAr: "• توزيع العزم: 45:55 (الافتراضي للأمام:الخلف)\\n• علبة النقل: قابض متعدد الأقراص مدمج\\n• السحب: كبح العجلات الفردي 4ETS\\n• التشغيل: كهروهيدروليكي",\n  },'
);

content = content.replace(
  'simulateComponentId: "fuse_2",\n  }',
  'simulateComponentId: "fuse_2",\n    techSpecs: "• Network: MOST150 (Media Oriented Systems Transport)\\n• Bandwidth: 150 Mbit/s\\n• Topology: Ring network (Fiber Optic)\\n• Primary Node: Head unit (HU)",\n    techSpecsAr: "• الشبكة: MOST150 (نقل وسائط الأنظمة)\\n• عرض النطاق الترددي: 150 ميجابت/ثانية\\n• الهيكل: شبكة حلقية (ألياف بصرية)\\n• العقدة الأساسية: الوحدة الرئيسية (HU)",\n  }'
);

// 3. Add state for modal
content = content.replace(
  '  const { language, t, isRtl } = useLanguage();\n  const [activeSystem, setActiveSystem] = useState(SYSTEMS[0]);',
  '  const { language, t, isRtl } = useLanguage();\n  const [activeSystem, setActiveSystem] = useState(SYSTEMS[0]);\n  const [isModalOpen, setIsModalOpen] = useState(false);'
);

// 4. Update the placeholder to add a button and render the modal
const newPlaceholder = `                  {/* Schematic / Diagram Placeholder */}
                  <div className="mt-8 border border-slate-800 rounded-xl overflow-hidden bg-slate-950 aspect-video relative group/diagram">
                    <EditableImage
                      uniqueId={\`mercedes-system-\${activeSystem.id}\`}
                      src={
                        activeSystem.image ||
                        "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=2000&auto=format&fit=crop"
                      }
                      className="w-full h-full object-cover opacity-60 transition-opacity duration-300 group-hover/diagram:opacity-40"
                      alt={activeSystem.title}
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover/diagram:opacity-100 transition-opacity duration-300">
                      <button 
                        onClick={() => setIsModalOpen(true)}
                        className="pointer-events-auto flex items-center gap-2 bg-bento-accent text-slate-950 px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-bento-accent/20 hover:scale-105 transition-transform"
                      >
                        <Info className="w-5 h-5" />
                        {isRtl ? "المواصفات الفنية" : "Tech Specs"}
                      </button>
                    </div>
                    <div className="absolute top-4 left-4 pointer-events-none">
                      <span className="bg-slate-900/80 backdrop-blur text-white px-3 py-1.5 rounded-lg font-mono text-xs border border-slate-700">
                        {isRtl ? "مخطط النظام التفاعلي" : "System Interactive Diagram"}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Tech Specs Modal */}
            <AnimatePresence>
              {isModalOpen && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
                  onClick={() => setIsModalOpen(false)}
                >
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl relative"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full p-2 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center gap-3 mb-6">
                      <div className={\`h-10 w-10 rounded-lg flex items-center justify-center \${activeSystem.bg} \${activeSystem.border}\`}>
                        <activeSystem.icon className={\`w-5 h-5 \${activeSystem.color}\`} />
                      </div>
                      <h3 className="text-xl font-bold text-white font-display">
                        {isRtl ? activeSystem.titleAr : activeSystem.title}
                      </h3>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-emerald-400 uppercase tracking-widest">
                        {isRtl ? "المواصفات الفنية التفصيلية" : "Detailed Technical Specifications"}
                      </h4>
                      <div className="bg-slate-950 rounded-xl p-5 border border-slate-800">
                        <ul className="text-slate-300 font-mono text-sm leading-relaxed space-y-2 whitespace-pre-line">
                          {isRtl ? (activeSystem as any).techSpecsAr : (activeSystem as any).techSpecs}
                        </ul>
                      </div>
                      <p className="text-slate-500 text-xs mt-4">
                        {isRtl 
                          ? "ملاحظة: المواصفات مبنية على مكونات مختارة من مرسيدس-بنز. قد تختلف المعلمات التشغيلية حسب الشاسيه والطراز." 
                          : "Note: Specifications are based on selected Mercedes-Benz components. Operational parameters may vary by chassis and model."}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>`;

content = content.replace(
  `                  {/* Schematic / Diagram Placeholder */}
                  <div className="mt-8 border border-slate-800 rounded-xl overflow-hidden bg-slate-950 aspect-video relative">
                    <EditableImage
                      uniqueId={\`mercedes-system-\${activeSystem.id}\`}
                      src={
                        activeSystem.image ||
                        "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=2000&auto=format&fit=crop"
                      }
                      className="w-full h-full object-cover opacity-60"
                      alt={activeSystem.title}
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="bg-slate-900/80 backdrop-blur text-white px-4 py-2 rounded-lg font-mono text-xs border border-slate-700">
                        System Interactive Diagram
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>`,
  newPlaceholder
);

fs.writeFileSync('src/components/MercedesSystems.tsx', content);
