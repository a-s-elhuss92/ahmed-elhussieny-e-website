/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useContent } from '../ContentContext';
import { DiagnosticScenario } from '../types';
import { 
  BookOpen, Wrench, ShieldAlert, Copy, Check, FileText, 
  Play, Lightbulb, Activity, Sparkles, GraduationCap 
} from 'lucide-react';

export default function InteractiveLab() {
  const { data: portfolioData } = useContent();
  const { diagnosticScenarios } = portfolioData;

  // State for OBD-II Simulator
  const [selectedDiag, setSelectedDiag] = useState<DiagnosticScenario>(diagnosticScenarios[0]);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [testRunStatus, setTestRunStatus] = useState<'idle' | 'testing' | 'completed'>('idle');

  // State for Lesson Plan Creator
  const [subject, setSubject] = useState<string>('Electrical Diagnostics');
  const [audience, setAudience] = useState<string>('Vocational Apprentice');
  const [format, setFormat] = useState<string>('Practical Workshop Lab');
  const [copied, setCopied] = useState<boolean>(false);
  const [savedPlans, setSavedPlans] = useState<string[]>([]);
  const [showBlueprintResult, setShowBlueprintResult] = useState<boolean>(true);

  // Trigger test cycle animation in OBD-II simulator
  const handleRunDiagnostic = () => {
    setTestRunStatus('testing');
    setShowExplanation(false);
    setTimeout(() => {
      setTestRunStatus('completed');
      setShowExplanation(true);
    }, 1500);
  };

  // Switch scenarios
  const handleSelectScenario = (diag: DiagnosticScenario) => {
    setSelectedDiag(diag);
    setShowExplanation(false);
    setTestRunStatus('idle');
  };

  // Copy-to-clipboard simulator for lesson plans
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Pre-compiled curriculum blueprint engine
  const generateLessonPlan = () => {
    const timeNow = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    
    let title = "";
    let equations = "";
    let materials = "";
    let academicObjective = "";
    let shopObjective = "";
    let timingBreakdown = "";
    let deliveryStrategy = "";
    let assignment = "";

    if (subject === 'Electrical Diagnostics') {
      title = "Circuit Fault Isolation via Strategic Voltage Drop testing";
      equations = "V = I * R (Ohm's Law), V_drop = V_source - V_load";
      materials = "Digital Multimeter (DMM), Automotive Relay boards, 12V Battery source, Fused jumper wire kit";
      academicObjective = "Analyze mathematical distribution of resistance inside a corroded copper connector and understand electrical pressure dividers.";
      shopObjective = "Execute a live circuit test on a cranking engine, diagnosing starter solenoid terminal corrosion with a maximum allowed 0.2V drop limit.";
      timingBreakdown = "15m theory lecture on Ohmic resistance, 15m physical multimeter calibration demo, 45m hands-on test board fault chasing, 15m review.";
      deliveryStrategy = "Stage a 2-Ohm resistor inside a hidden terminal shrink-wrap. Ask students to find why a bulb is dim. Show that checking continuity (resistance) with no current is a false indicator, proving the absolute primacy of live loaded voltage drop testing.";
      assignment = "Draft a diagnostic fault log stating: Measured supply voltage, loaded component voltage, computed drop, and proposed repair safety procedure.";
    } else if (subject === 'Internal Combustion Engines') {
      title = "Cylinder Pressure-Volume Diagrams and Misfire Analytics";
      equations = "W = ∫ P dV, Thermal Efficiency (η) = 1 - (1 / r^(k-1))";
      materials = "Digital Engine Oscilloscope, In-Cylinder Pressure Transducers, OBD Scan Tool with Mode $06 cylinder data";
      academicObjective = "Relate the Otto/Diesel mechanical thermodynamic cycle parameters to physical valve timing and compression strokes.";
      shopObjective = "Install an in-cylinder pressure transducer, capture dynamic compression waveforms at idle and 2500 RPM, and isolate restricted intake exhaust breathing.";
      timingBreakdown = "20m Otto cycle derivation on chalkboard, 20m oscilloscope hookup tutorial in bay, 40m live engine pressure sweep, 10m clean up and grading.";
      deliveryStrategy = "Deliberately shift the intake camshaft timing gear backwards by 1 tooth. Instruct students to run thermodynamic cycle measurements. Have them calculate the power loss, then observe oscilloscope exhaust valve opening points.";
      assignment = "Using the captured PV oscilloscope diagram, compute index parameters and identify the exact camshaft tooth timing shift.";
    } else if (subject === 'Hybrid Powertrains') {
      title = "High-Voltage NiMH Battery State-of-Health & Safety Isolation";
      equations = "Power (W) = V * I, State of Charge (SOC) Delta Limit < 1.2V Block Delta";
      materials = "Class 0 HV Insulating Gloves, Category III 1000V Multimeter, Hybrid Disconnect Plug, Isolation Mega-Ohmmeter";
      academicObjective = "Formulate chemical nickel-metal hydride ion movement calculations under rapid charge-discharge thermals.";
      shopObjective = "Perform an air-leak test on Class 0 safety gloves, disconnect the HV service plug, verify complete isolation threshold (0.0V), and evaluate parallel block voltages.";
      timingBreakdown = "30m absolute LOTO (Lock-Out/Tag-Out) safety instructions, 20m glove/multimeter rating verification, 30m physical service plug extraction, 10m assessment.";
      deliveryStrategy = "Model a high-voltage system that has failed insulation. Lead students through insulation testing. Demonstrate the 'One-Hand Rule' in electrical proximity, where one hand always stays in the pocket to avoid heart-crossing paths.";
      assignment = "Complete the HV Disconnection safety logsheet, verifying each step with co-signed teammate audits before any contact.";
    } else {
      title = "Practical Fluid Thermodynamics & Cooling System Efficiency";
      equations = "Q = m * c * ΔT (Heat Transfer Rate), P1 * V1 / T1 = P2 * V2 / T2";
      materials = "Engine Cooling Simulator rig, Infrared Thermometer gun, Hydrometer Coolant Tester, Vacuum Bleed kit";
      academicObjective = "Examine the relationship between cooling jacket surface area, glycol-water ratios, and atmospheric boiling points.";
      shopObjective = "Perform a cooling system pressure test at 15 PSI, inspect mechanical fan clutch drag, and vacuum-refill coolant to eliminate thermodynamic air-locks.";
      timingBreakdown = "15m coolant chemistry & boil-point lectures, 15m pressure rig safety instructions, 50m live radiator flushing & testing, 10m analysis.";
      deliveryStrategy = "Intentionally bleed air into a heater core system, creating an air pocket. Have students measure temperature differences before and after vacuum bleeding, demonstrating the heat block effect of gaseous state air.";
      assignment = "Calculate required heat dissipation rate for a 2.0L block under load, comparing water vs ethylene glycol mixtures.";
    }

    return `===================================================================
TECHNICAL CURRICULUM & LESSON PLAN BLUEPRINT
Compiled For: ${audience}
Format Style: ${format}
Date Authored: ${timeNow}
Author: Instructor Ahmed Samir Elhussieny
===================================================================

[1. LESSON UNIT TITLE]
"${title}"

[2. CORE INSTRUCTIONAL OBJECTIVES]
• Academic/Theoretical: ${academicObjective}
• Practical/Vocational: ${shopObjective}

[3. SAFETY & MATHEMATICAL FORMULATIONS]
• Key Formulas: ${equations}
• Safety Protocols: ALWAYS wear safety eyewear. In HV labs, inspect Class 0 gloves (1000V). Use fender covers and lock out keys.

[4. LAB MATERIALS & EQUIPMENT REQUIRED]
• ${materials}

[5. INSTRUCTOR CLASSROOM PEDAGOGY & DELIVERY DEMO]
"The Concept Hook": ${deliveryStrategy}

[6. LESSON TIMELINE BREAKDOWN (90 Minutes Total)]
• ${timingBreakdown}

[7. INDEPENDENT STUDENT LAB ASSESSMENT]
• Assignment task: ${assignment}

-------------------------------------------------------------------
This syllabus has been authorized and structured in adherence to 
vocational educational standards, merging theoretical engineering physics 
with practical, safety-compliant mechanical execution.
===================================================================`;
  };

  const currentLessonPlanText = generateLessonPlan();

  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    setDisplayedText('');
    const timer = setInterval(() => {
      if (index < currentLessonPlanText.length) {
        setDisplayedText((prev) => prev + currentLessonPlanText.charAt(index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 5);

    return () => clearInterval(timer);
  }, [currentLessonPlanText]);

  return (
    <section id="lab" className="py-16 sm:py-24 bg-transparent text-slate-300 border-b border-bento-border/40 scroll-mt-12 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Module Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center space-x-1.5 rounded-full bg-orange-950/60 border border-orange-900/40 px-3 py-1 text-xs font-semibold text-orange-400 uppercase tracking-widest font-mono mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Demo</span>
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The Interactive Student & Teacher Lab
          </h2>
          <p className="mt-4 font-sans text-base text-slate-400 leading-relaxed">
            Experience the dual nature of my teaching style. Interact with the OBD-II simulator to see how I teach troubleshooting, or architect a custom lesson syllabus with the Curriculum Builder.
          </p>
        </div>

        {/* SECTION 1: OBD-II INSTRUCTOR SIMULATOR */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          animate={showExplanation ? { scale: [1, 1.02, 1] } : { scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`relative overflow-hidden bg-slate-900/45 border-2 rounded-3xl p-6 md:p-8 mb-16 shadow-2xl bento-glow transition-all duration-700 ${
            testRunStatus === 'testing' 
              ? 'border-orange-500/50 shadow-[0_0_40px_-10px_rgba(249,115,22,0.3)]' 
              : showExplanation
              ? 'border-emerald-500/50 shadow-[0_0_40px_-10px_rgba(16,185,129,0.25)] bg-slate-900/60'
              : 'border-slate-800/80 hover:border-slate-700/80'
          }`}
        >
          {/* Subtle pulse background when testing */}
          {testRunStatus === 'testing' && (
            <div className="absolute inset-0 bg-orange-500/5 animate-pulse pointer-events-none" />
          )}
          {/* Subtle success pulse background when explanation is shown */}
          {showExplanation && (
             <div className="absolute inset-0 bg-emerald-500/5 pointer-events-none animate-[pulse_3s_ease-in-out_infinite]" />
          )}

          <div className="relative z-10 flex items-center space-x-3 mb-8 border-b border-slate-800/80 pb-4">
            <Activity className={`h-6 w-6 transition-colors duration-500 ${showExplanation ? 'text-emerald-400' : 'text-orange-400'}`} />
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Module A: OBD-II Computerized Diagnostics Simulator
              </h3>
              <p className="text-xs text-slate-400 font-sans">
                Select a diagnostic trouble code below to see the pedagogical classroom challenge and the mechanic's physical fix.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left side: Fault triggers & simulator HUD */}
            <div className="lg:col-span-5 space-y-6">
              
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                Trigger Engine Bay Fault:
              </span>

              {/* OBD Code Trigger List */}
              <div className="space-y-3">
                {diagnosticScenarios.map((diag) => {
                  const isActive = selectedDiag.id === diag.id;
                  return (
                    <button
                      key={diag.id}
                      onClick={() => handleSelectScenario(diag)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between ${
                        isActive
                          ? 'bg-slate-950 border-orange-500 shadow-lg shadow-orange-500/10 text-white font-bold'
                          : 'bg-slate-950/30 border-slate-800/80 text-slate-400 hover:bg-slate-900 hover:border-slate-750 hover:text-slate-200'
                      }`}
                    >
                      <div className="space-y-1 pr-3">
                        <div className="flex items-center space-x-2">
                          <span className={`font-mono text-sm font-bold px-2 py-0.5 rounded ${
                            isActive ? 'bg-orange-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                          }`}>
                            {diag.obdCode}
                          </span>
                          <span className="text-xs font-sans font-semibold">
                            {diag.obdCode === 'P0302' ? 'Cylinder 2 Misfire' : diag.obdCode === 'P0171' ? 'System Too Lean' : 'HV Battery Imbalance'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-sans line-clamp-1">
                          {diag.symptom}
                        </p>
                      </div>

                      <span className={`text-[10px] font-mono shrink-0 px-2 py-0.5 rounded border ${
                        diag.difficulty === 'Beginner' ? 'bg-green-950/80 text-green-400 border-green-900/40' :
                        diag.difficulty === 'Intermediate' ? 'bg-blue-950/80 text-blue-400 border-blue-900/40' :
                        'bg-red-950/80 text-red-400 border-red-900/40'
                      }`}>
                        {diag.difficulty}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Virtual ECU Screen */}
              <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-slate-850 pb-2 mb-3">
                  <span className="text-slate-500 text-[10px] uppercase">ELM327 Terminal Link</span>
                  <span className="text-emerald-400 text-[10px] animate-pulse">● CONNECTED</span>
                </div>
                
                <div className="space-y-1.5 text-slate-300 select-none">
                  <p className="text-slate-500">&gt; AT AL</p>
                  <p className="text-slate-500">&gt; AT SP 6</p>
                  <p className="text-slate-500">&gt; 010C</p>
                  <p className="text-blue-400">ENGINE RPM: <span className="font-bold text-white">850 RPM</span></p>
                  <p className="text-slate-500">&gt; 0140</p>
                  <p className="text-orange-400">MIL STATUS: <span className="font-bold text-white uppercase">{selectedDiag.obdCode ? 'ACTIVE' : 'OFF'}</span></p>
                  <p className="text-slate-500">&gt; 03 (Request Diagnostic Codes)</p>
                  <p className="text-red-400 font-bold animate-pulse">STAGED FAULT: {selectedDiag.obdCode}</p>
                </div>

                <div className="mt-4">
                  <button
                    onClick={handleRunDiagnostic}
                    disabled={testRunStatus === 'testing'}
                    className="w-full bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-slate-950" />
                    <span>{testRunStatus === 'testing' ? 'Querying OBD PIDs...' : 'Execute Diagnostics Scan'}</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Right side: Dynamic Pedagogical Output */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                {testRunStatus === 'testing' ? (
                  <motion.div
                    key="testing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full min-h-[340px] flex flex-col items-center justify-center space-y-4 border border-dashed border-slate-800 rounded-2xl p-8"
                  >
                    <div className="h-10 w-10 rounded-full border-4 border-orange-500/20 border-t-orange-500 animate-spin" />
                    <p className="font-mono text-xs text-slate-400 tracking-wider">
                      RUNNING ACTIVE WAVEFORM OBD DIAGNOSTICS CYCLES...
                    </p>
                  </motion.div>
                ) : showExplanation ? (
                  <motion.div
                    key="explanation"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    
                    {/* The dual track answer columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Column 1: Academic teaching */}
                      <div className="bg-blue-950/30 border border-blue-900/50 rounded-2xl p-5 space-y-4">
                        <div className="flex items-center space-x-2 text-blue-400">
                          <GraduationCap className="h-5 w-5" />
                          <span className="font-display font-bold text-sm tracking-tight text-slate-200">The Academic Classroom Angle</span>
                        </div>
                        
                        <div className="space-y-3">
                          <div>
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">Classroom Discussion Prompt:</span>
                            <p className="text-xs text-slate-200 font-semibold leading-relaxed mt-1 italic">
                              "{selectedDiag.classroomQuestion}"
                            </p>
                          </div>
                          
                          <div>
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">My Pedagogical Strategy:</span>
                            <p className="text-xs text-slate-400 leading-relaxed mt-1">
                              {selectedDiag.pedagogicalStrategy}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Column 2: Automotive fix */}
                      <div className="bg-orange-950/30 border border-orange-900/50 rounded-2xl p-5 space-y-4">
                        <div className="flex items-center space-x-2 text-orange-400">
                          <Wrench className="h-5 w-5" />
                          <span className="font-display font-bold text-sm tracking-tight text-slate-200">The Hands-On Mechanic Angle</span>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">Technical Workshop Diagnosis:</span>
                            <p className="text-xs text-slate-200 font-semibold leading-relaxed mt-1">
                              {selectedDiag.technicalDiagnosis}
                            </p>
                          </div>

                          <div>
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">Engineering Solution:</span>
                            <p className="text-xs text-slate-400 leading-relaxed mt-1">
                              {selectedDiag.engineeringSolution}
                            </p>
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Explainer and illustration */}
                    <div className="bg-slate-950/50 border border-slate-800/80 rounded-2xl p-4 flex items-center gap-4 shadow-inner">
                      <div className="hidden sm:flex h-12 w-12 bg-slate-900 border border-slate-700 rounded-full items-center justify-center shrink-0 shadow-lg shadow-orange-500/10">
                        <Sparkles className="h-5 w-5 text-orange-400" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-slate-200 text-sm">Diagnostic Summary</h4>
                        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                          This split-view breakdown contrasts the theoretical classroom approach with the practical workshop methodology. This mirrors real-world automotive engineering education, bridging the gap between textbook physics and wrench-in-hand repairs.
                        </p>
                      </div>
                    </div>

                    {/* Educational takeaway footnote */}
                    <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-start space-x-3">
                      <Lightbulb className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-sans font-bold text-xs text-white block">Socratic Teaching Highlight</span>
                        <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">
                          "I teach my technicians that tools only provide data points—it is the human mind that provides diagnosis. We trace faults by proving what is working, leaving the true culprit standing alone."
                        </p>
                      </div>
                    </div>

                  </motion.div>
                ) : (
                  <motion.div
                    key="idle"
                    className="h-full min-h-[340px] flex flex-col items-center justify-center space-y-6 border border-dashed border-slate-700/70 bg-slate-900/20 rounded-2xl p-8 text-center relative overflow-hidden"
                  >
                    {/* Background illustration graphics */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
                       <svg width="240" height="240" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-500">
                          <circle cx="12" cy="12" r="10" />
                          <circle cx="12" cy="12" r="6" />
                          <path d="M12 2v20M2 12h20M12 6a6 6 0 1 0 0 12 6 6 0 1 0 0-12z" />
                       </svg>
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="bg-slate-800/50 p-4 rounded-full mb-4 ring-1 ring-slate-700/50 shadow-xl">
                        <Activity className="h-10 w-10 text-slate-400" />
                      </div>
                      <div className="max-w-md space-y-3">
                        <h4 className="font-display font-bold text-lg text-slate-200">
                          Diagnostics Cycle Ready
                        </h4>
                        <p className="text-sm text-slate-400 font-sans leading-relaxed">
                          This module simulates a live vehicle diagnostic session.
                        </p>
                        <p className="text-xs text-slate-500 font-sans">
                          Press the <strong className="text-orange-400 font-semibold px-1">Execute Diagnostics Scan</strong> button on the left panel to trace telemetry diagnostic lines and reveal the teaching guide breakdown.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>
        </motion.div>

        {/* SECTION 2: LESSON PLAN ARCHITECT */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-slate-900/45 border border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-2xl bento-glow"
        >
          <div className="flex items-center space-x-3 mb-8 border-b border-slate-800/80 pb-4">
            <FileText className="h-6 w-6 text-blue-400" />
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Module B: Curriculum & Lesson Plan Architect
              </h3>
              <p className="text-xs text-slate-400 font-sans">
                Formulate a custom curriculum syllabus dynamically using this interactive teaching architect.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Input criteria */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Option 1: Subject */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  1. Subject Matter
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {['Electrical Diagnostics', 'Internal Combustion Engines', 'Hybrid Powertrains', 'Fluid Thermodynamics'].map((subj) => (
                    <button
                      key={subj}
                      onClick={() => setSubject(subj)}
                      className={`text-left text-xs px-3 py-2.5 rounded-lg border font-sans font-medium transition-all cursor-pointer ${
                        subject === subj
                          ? 'bg-blue-500 border-blue-400 text-white font-bold shadow-lg shadow-blue-500/10'
                          : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 2: Target Audience */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  2. Student Demographic
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Vocational Apprentice', 'Undergraduate Engineer'].map((aud) => (
                    <button
                      key={aud}
                      onClick={() => setAudience(aud)}
                      className={`text-center text-xs px-2 py-2.5 rounded-lg border font-sans font-medium transition-all cursor-pointer ${
                        audience === aud
                          ? 'bg-blue-500 border-blue-400 text-white font-bold shadow-lg shadow-blue-500/10'
                          : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {aud === 'Vocational Apprentice' ? '🔧 Apprentice' : '🎓 B.Sc. Candidate'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 3: Format */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  3. Lesson Structure
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Practical Workshop Lab', 'Theoretical Recitation'].map((form) => (
                    <button
                      key={form}
                      onClick={() => setFormat(form)}
                      className={`text-center text-xs px-2 py-2.5 rounded-lg border font-sans font-medium transition-all cursor-pointer ${
                        format === form
                          ? 'bg-blue-500 border-blue-400 text-white font-bold shadow-lg shadow-blue-500/10'
                          : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {form === 'Practical Workshop Lab' ? '🛠️ Workshop Lab' : '✏️ Blackboard'}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Generated Output Canvas */}
            <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
              
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Live Syllabus Preview:
                </span>

                <button
                  onClick={() => handleCopy(currentLessonPlanText)}
                  className="flex items-center space-x-1 text-xs bg-slate-950 border border-slate-800/80 px-3 py-1.5 rounded-lg hover:border-slate-700 transition-colors hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-green-500" />
                      <span className="text-green-400 font-medium">Syllabus Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-400" />
                      <span>Copy Syllabus</span>
                    </>
                  )}
                </button>
              </div>

              {/* Syllabus Terminal Output */}
              <div className="bg-white border-[8px] border-slate-200/80 rounded-xl p-6 font-marker text-[15px] sm:text-base text-blue-900 overflow-x-auto whitespace-pre-wrap leading-relaxed min-h-[300px] shadow-lg select-all max-h-[360px] overflow-y-auto relative" style={{ fontFamily: "'Kalam', cursive" }}>
                {/* subtle whiteboard reflection */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/50 blur-2xl pointer-events-none rounded-full" />
                {displayedText}
                {displayedText.length < currentLessonPlanText.length && (
                  <span className="animate-pulse bg-blue-900 inline-block w-2 h-4 ml-1 rounded-sm align-middle"></span>
                )}
              </div>

              <p className="text-[11px] text-slate-500 font-sans italic text-center">
                *Change any input parameters on the left to immediately re-generate and compile the curriculum lesson plan.*
              </p>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
