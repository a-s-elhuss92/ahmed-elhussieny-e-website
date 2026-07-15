import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Wrench,
  ShieldAlert,
  Cpu,
  Settings,
  Search,
  Car,
  Volume2,
  X,
  Info,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";
import EditableImage from "./EditableImage";

import imgPowertrain from "../assets/images/mb_powertrain_1783699651134.jpg";
import imgThermal from "../assets/images/mb_thermal_1783699666587.jpg";
import imgLubrication from "../assets/images/mb_lubrication_1783699681991.jpg";
import imgAirmatic from "../assets/images/mb_airmatic_1783699694619.jpg";
import img4Matic from "../assets/images/mb_4matic_1783699709301.jpg";
import imgComand from "../assets/images/mb_comand_1783699722302.jpg";


// Automotive sound effect
const playEngineSound = () => {
  const audio = new Audio("/engine.mp3");
  // fallback if no file exists: using web audio api just for a short beep or we can just ignore.
  // Actually we can generate a small synth sound, but standard <audio> is fine. Since we don't have the file, we can synthesize a low frequency engine rev.
  try {
    const AudioContext =
      window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContext) {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(60, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.5);
      osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 1.5);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.1);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.5);
    }
  } catch (e) {}
};

const SYSTEMS = [
  {
    id: "powertrain",
    title: "Powertrain & Engine Management",
    titleAr: "مجموعة نقل الحركة وإدارة المحرك",
    icon: Cpu,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    description:
      "Advanced engine management system integrating fuel injection, ignition, and variable valve timing for optimal performance and efficiency.",
    descriptionAr:
      "نظام إدارة محرك متقدم يدمج حقن الوقود والإشعال وتوقيت الصمامات المتغير لتحقيق الأداء والكفاءة الأمثل.",
    details:
      "Controlled by the ME-SFI (Motor Electronics Sequential Fuel Injection) control unit. Diagnostics include checking misfire counters, fuel trim adaptations, and verifying oxygen sensor responses via live data.",
    image: imgPowertrain,
    simulateComponentId: "maf",
    techSpecs: "• ECU: Bosch ME-SFI v2.8\n• Injectors: Solenoid-valve, max 200 bar\n• Ignition: Multi-spark\n• VVT: 40° crank angle adjustment",
    techSpecsAr: "• وحدة التحكم: Bosch ME-SFI v2.8\n• الحاقنات: صمام لولبي، 200 بار بحد أقصى\n• الإشعال: متعدد الشرارات\n• الصمامات المتغيرة: تعديل زاوية الكرنك بمقدار 40 درجة",
  },
  {
    id: "cooling",
    title: "Thermal Management System",
    titleAr: "نظام الإدارة الحرارية",
    icon: Settings,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    description:
      "Intelligent cooling system that regulates engine temperature, utilizing electronically controlled thermostats and multi-stage cooling fans.",
    descriptionAr:
      "نظام تبريد ذكي ينظم درجة حرارة المحرك، باستخدام ثرموستات يتم التحكم فيها إلكترونياً ومراوح تبريد متعددة المراحل.",
    details:
      "Features a map-controlled thermostat to optimize operating temperatures based on load. Common issues involve thermostat heater circuit malfunctions or fan module communication errors over the LIN bus.",
    image: imgThermal,
    simulateComponentId: "fuse_1",
    techSpecs: "• Thermostat: Map-controlled (95°C - 105°C)\n• Fan: PWM 400W-850W module\n• Coolant Flow: 250 L/min max\n• Intercooler: Air-to-water closed loop",
    techSpecsAr: "• الثرموستات: يتم التحكم فيه بالخريطة (95-105 درجة مئوية)\n• المروحة: وحدة PWM 400 واط - 850 واط\n• تدفق سائل التبريد: 250 لتر/دقيقة كحد أقصى\n• المبرد البيني: حلقة مغلقة (هواء-ماء)",
  },
  {
    id: "lubrication",
    title: "Advanced Lubrication System",
    titleAr: "نظام التزييت المتقدم",
    icon: Settings,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    description:
      "Regulated oil pump system that provides precise oil pressure according to engine speed and load, reducing parasitic losses.",
    descriptionAr:
      "نظام مضخة زيت منظم يوفر ضغط زيت دقيق وفقاً لسرعة المحرك وحمولته، مما يقلل من الخسائر الطفيلية.",
    details:
      "Utilizes a solenoid valve to switch between high and low pressure stages. Diagnostic checks often include verifying oil pressure via mechanical gauge against sensor readings and checking the control solenoid PWM signal.",
    image: imgLubrication,
    simulateComponentId: "relay_main",
    techSpecs: "• Pump Type: Vane pump (regulated)\n• Low Pressure Stage: 1.5 - 2.0 bar\n• High Pressure Stage: 3.5 - 4.5 bar\n• Control: PWM Solenoid Valve",
    techSpecsAr: "• نوع المضخة: مضخة ريشية (منظمة)\n• مرحلة الضغط المنخفض: 1.5 - 2.0 بار\n• مرحلة الضغط العالي: 3.5 - 4.5 بار\n• التحكم: صمام لولبي PWM",
  },
  {
    id: "airmatic",
    title: "AIRMATIC Suspension",
    titleAr: "نظام التعليق الهوائي AIRMATIC",
    icon: Settings,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    description:
      "An adaptive air suspension system that automatically adjusts damping and ride height based on road conditions, speed, and load.",
    descriptionAr:
      "نظام تعليق هوائي متكيف يقوم تلقائياً بضبط التخميد وارتفاع الركوب بناءً على ظروف الطريق والسرعة والحمولة.",
    details:
      "The system utilizes pneumatic bellows, an air compressor, and a central valve block controlled by the N51 module. It evaluates inputs from level sensors and acceleration sensors in real-time. Common diagnostic issues involve bellows leakage causing height drop or compressor burnout due to overworked relays.",
    image: imgAirmatic,
    simulateComponentId: "relay_fuel",
    techSpecs: "• Struts: Air springs with ADS (Adaptive Damping System)\n• Compressor: 15-18 bar max\n• Valve Block: 5-way solenoid distribution\n• Sensors: 4x height, 3x acceleration",
    techSpecsAr: "• الدعامات: نوابض هوائية مع نظام (ADS)\n• الضاغط: 15-18 بار بحد أقصى\n• كتلة الصمامات: توزيع لولبي خماسي الاتجاهات\n• المستشعرات: 4 للارتفاع، 3 للتسارع",
  },
  {
    id: "4matic",
    title: "4MATIC All-Wheel Drive",
    titleAr: "نظام الدفع الرباعي 4MATIC",
    icon: Car,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    description:
      "A fully variable all-wheel drive system that distributes torque between the front and rear axles to optimize traction and stability.",
    descriptionAr:
      "نظام دفع رباعي متغير بالكامل يوزع عزم الدوران بين المحاور الأمامية والخلفية لتحسين التماسك والاستقرار.",
    details:
      "Using a multi-disc clutch in the transfer case, 4MATIC works seamlessly with ESP and 4ETS. Diagnostics typically involve checking planetary gear wear, differential fluid degradation, and checking wheel speed sensor live data via Xentry to ensure accurate slip calculation.",
    image: img4Matic,
    simulateComponentId: "battery",
    techSpecs: "• Torque Split: 45:55 (Front:Rear default)\n• Transfer Case: Integrated multi-disc clutch\n• Traction: 4ETS individual wheel braking\n• Actuation: Electro-hydraulic",
    techSpecsAr: "• توزيع العزم: 45:55 (الافتراضي للأمام:الخلف)\n• علبة النقل: قابض متعدد الأقراص مدمج\n• السحب: كبح العجلات الفردي 4ETS\n• التشغيل: كهروهيدروليكي",
  },
  {
    id: "comand",
    title: "COMAND Online System",
    titleAr: "نظام المعلومات والترفيه COMAND",
    icon: Cpu,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    description:
      "The central nervous system for telematics, navigation, audio, and vehicle settings management.",
    descriptionAr:
      "الجهاز العصبي المركزي لإدارة الاتصالات والملاحة والصوت وإعدادات المركبة.",
    details:
      "Communicates via MOST (Media Oriented Systems Transport) optical fiber network. Troubleshooting requires inspecting the optical loop integrity. A break in the fiber optic ring causes a complete system blackout. Diagnostic tools are used to perform a ring break diagnosis to pinpoint the faulty node.",
    image: imgComand,
    simulateComponentId: "relay_main",
  },
  {
    id: "distronic",
    title: "DISTRONIC PLUS",
    titleAr: "نظام DISTRONIC PLUS",
    icon: Search,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    description:
      "Adaptive cruise control using short and long-range radar sensors to maintain a safe distance from leading vehicles.",
    descriptionAr:
      "نظام تثبيت سرعة متكيف يستخدم رادارات قصيرة وطويلة المدى للحفاظ على مسافة آمنة من المركبات الأمامية.",
    details:
      "Radar units behind the front grille and bumper cover interact with the steering, braking, and engine management systems. Calibration requires specialized target boards and precise laser alignment. Diagnostics often involve resolving blind spot sensor dirt accumulation or CAN bus latency issues.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/7/71/Mercedes-Benz_Distronic_Plus_screen.jpg",
    simulateComponentId: "injector_1",
  },
];

export default function MercedesSystems() {
  const { isRtl } = useLanguage();
  const [activeSystem, setActiveSystem] = useState(SYSTEMS[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="mercedes-systems"
      className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 scroll-mt-12 transition-colors duration-500"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl flex items-center gap-3">
              <Wrench className="h-8 w-8 text-bento-accent" />
              {isRtl ? "أنظمة مرسيدس-بنز المتطورة" : "Mercedes-Benz Deep Dive"}
            </h2>
          </div>
          <p className="font-sans text-lg text-slate-400 leading-relaxed">
            {isRtl
              ? "نظرة متعمقة على الأنظمة التقنية المتقدمة داخل مركبات مرسيدس-بنز، مما يبرز مهاراتي في تقديم شروحات هندسية دقيقة وتشخيص الأعطال."
              : "An in-depth look into the advanced technical systems within Mercedes-Benz vehicles, demonstrating my capability to deliver precise engineering explanations and diagnostic strategies."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar / List */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {SYSTEMS.map((system) => {
              const Icon = system.icon;
              const isActive = activeSystem.id === system.id;

              return (
                <button
                  key={system.id}
                  onClick={() => {
                    setActiveSystem(system);
                    playEngineSound();
                  }}
                  className={`flex items-start text-left gap-4 p-4 rounded-xl border transition-all duration-300 ${
                    isActive
                      ? "bg-slate-900 border-bento-accent/50 shadow-lg shadow-bento-accent/10"
                      : "bg-slate-900/30 border-slate-800 hover:bg-slate-900/50 hover:border-slate-700"
                  }`}
                >
                  <div
                    className={`mt-1 h-10 w-10 shrink-0 rounded-lg border flex items-center justify-center ${isActive ? system.bg + " " + system.border : "bg-slate-950 border-slate-800"}`}
                  >
                    <Icon
                      className={`h-5 w-5 ${isActive ? system.color : "text-slate-500"}`}
                    />
                  </div>
                  <div>
                    <h3
                      className={`font-display font-semibold ${isActive ? "text-white" : "text-slate-300"}`}
                    >
                      {isRtl ? system.titleAr : system.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {isRtl ? system.descriptionAr : system.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details Pane */}
          <div className="lg:col-span-8 bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Car className="w-64 h-64" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSystem.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`h-12 w-12 rounded-xl border flex items-center justify-center ${activeSystem.bg} ${activeSystem.border}`}
                    >
                      <activeSystem.icon
                        className={`h-6 w-6 ${activeSystem.color}`}
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {isRtl ? activeSystem.titleAr : activeSystem.title}
                      </h3>
                      <span className="text-xs font-mono text-bento-accent uppercase tracking-widest">
                        System Overview & Diagnostics
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={playEngineSound}
                    className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                    title="Play Engine Rev Sound"
                  >
                    <Volume2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      {isRtl ? "نظرة عامة" : "General Function"}
                    </h4>
                    <p className="text-slate-400 leading-relaxed">
                      {isRtl
                        ? activeSystem.descriptionAr
                        : activeSystem.description}
                    </p>
                  </div>

                  <div className="bg-slate-950/50 border border-slate-800 p-5 rounded-xl">
                    <h4 className="text-sm font-semibold text-emerald-400 flex items-center gap-2 mb-3">
                      <ShieldAlert className="h-4 w-4" />
                      {isRtl
                        ? "تحليل متعمق وتشخيص"
                        : "In-Depth Analysis & Diagnostic Strategy"}
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed font-mono mb-4">
                      {activeSystem.details}
                    </p>
                    <button
                      onClick={() => {
                        window.dispatchEvent(
                          new CustomEvent("simulate-fault", {
                            detail: { componentId: (activeSystem as any).simulateComponentId },
                          })
                        );
                        document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 hover:border-emerald-500/40 rounded-lg text-sm font-semibold transition-all duration-300"
                    >
                      <Wrench className="w-4 h-4" />
                      {isRtl ? "محاكاة عطل" : "Simulate Fault"}
                    </button>
                  </div>

                  {/* Schematic / Diagram Placeholder */}
                  <div className="mt-8 border border-slate-800 rounded-xl overflow-hidden bg-slate-950 aspect-video relative group/diagram">
                    <EditableImage
                      uniqueId={`mercedes-system-${activeSystem.id}`}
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
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${activeSystem.bg} ${activeSystem.border}`}>
                        <activeSystem.icon className={`w-5 h-5 ${activeSystem.color}`} />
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
          </div>
        </div>
      </div>
    </section>
  );
}
