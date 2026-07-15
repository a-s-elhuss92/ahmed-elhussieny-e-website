import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import {
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import {
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  setDoc,
  doc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { motion, AnimatePresence } from "motion/react";
import engineBayImage from "../assets/images/engine_bay_technical_view_1783257201442.jpg";
import ignitionSwitchImage from "../assets/images/ignition_switch_1783257833274.jpg";
import faultInjectionImage from "../assets/images/fault_injection_panel_1783257861608.jpg";
import multimeterImage from "../assets/images/multimeter_tool_1783258405183.jpg";
import obd2ScannerImage from "../assets/images/obd2_scanner_tool_1783258418138.jpg";
import {
  Car,
  Activity,
  Battery,
  Wrench,
  Settings2,
  AlertTriangle,
  CheckCircle2,
  Power,
  Zap,
  TerminalSquare,
} from "lucide-react";

type ComponentId =
  "battery" | "relay_main" | "relay_fuel" | "fuse_1" | "injector_1" | "maf";

interface EngineComponent {
  id: ComponentId;
  name: string;
  normalVoltage: number;
  normalResistance: number;
  faultVoltage?: number;
  faultResistance?: number;
  x: number;
  y: number;
  icon: React.ElementType;
  dtc?: string;
  dtcDesc?: string;
  faultSymptom?: string;
}

const components: EngineComponent[] = [
  {
    id: "battery",
    name: "12V Battery",
    normalVoltage: 12.6,
    normalResistance: 0.1,
    faultVoltage: 10.5,
    faultResistance: 0.5,
    x: 10,
    y: 10,
    icon: Battery,
    dtc: "P0562",
    dtcDesc: "System Voltage Low",
    faultSymptom: "Vehicle cranks very slowly, dim lights, will not start.",
  },
  {
    id: "relay_main",
    name: "Main Relay",
    normalVoltage: 12.4,
    normalResistance: 85,
    faultVoltage: 0,
    faultResistance: Infinity,
    x: 70,
    y: 15,
    icon: Zap,
    dtc: "P0685",
    dtcDesc: "ECM/PCM Power Relay Control Circuit /Open",
    faultSymptom: "No communication with scan tool, cranks but will not start.",
  },
  {
    id: "relay_fuel",
    name: "Fuel Pump Relay",
    normalVoltage: 12.4,
    normalResistance: 85,
    faultResistance: Infinity,
    faultVoltage: 0,
    x: 70,
    y: 35,
    icon: Zap,
    dtc: "P0230",
    dtcDesc: "Fuel Pump Primary Circuit Malfunction",
    faultSymptom:
      "Vehicle cranks normally but will not start. No fuel pressure.",
  },
  {
    id: "fuse_1",
    name: "15A EFI Fuse",
    normalVoltage: 12.4,
    normalResistance: 0.2,
    faultVoltage: 0,
    faultResistance: Infinity,
    x: 70,
    y: 55,
    icon: Settings2,
    dtc: "U0100",
    dtcDesc: "Lost Communication with ECM/PCM A",
    faultSymptom:
      "Total loss of engine electrical power, cranks but won't start.",
  },
  {
    id: "injector_1",
    name: "Fuel Injector 1",
    normalVoltage: 12.4,
    normalResistance: 12,
    faultVoltage: 12.4,
    faultResistance: Infinity,
    x: 40,
    y: 70,
    icon: Settings2,
    dtc: "P0201",
    dtcDesc: "Injector Circuit/Open - Cylinder 1",
    faultSymptom:
      "Engine misfires heavily, stumbles, and struggles to stay running.",
  },
  {
    id: "maf",
    name: "MAF Sensor",
    normalVoltage: 5.0,
    normalResistance: 2500,
    faultVoltage: 0,
    faultResistance: Infinity,
    x: 20,
    y: 40,
    icon: Settings2,
    dtc: "P0102",
    dtcDesc: "Mass or Volume Air Flow Circuit Low Input",
    faultSymptom: "Engine cranks, starts briefly then stalls immediately.",
  },
];

export default function DiagnosticSimulator() {
  const [ignitionState, setIgnitionState] = useState<"OFF" | "ON" | "START">(
    "OFF",
  );
  const [activeTool, setActiveTool] = useState<"none" | "multimeter" | "obd">(
    "none",
  );
  const [multimeterMode, setMultimeterMode] = useState<"V" | "Ω">("V");
  const [probedComponent, setProbedComponent] = useState<ComponentId | null>(
    null,
  );
  const [obdConnected, setObdConnected] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [engineRunning, setEngineRunning] = useState(false);

  const [currentFault, setCurrentFault] = useState<ComponentId | null>(
    "relay_fuel",
  );

  const [startTime, setStartTime] = useState<number | null>(Date.now());
  const [leaderboardData, setLeaderboardData] = useState<any[]>([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleSimulateFault = (e: any) => {
      if (e.detail?.componentId) {
        setProbedComponent(e.detail.componentId);
        setCurrentFault(e.detail.componentId);
        setIsFixed(false);
        setIgnitionState("OFF");
        setEngineRunning(false);
      }
    };
    window.addEventListener("simulate-fault", handleSimulateFault);
    return () => window.removeEventListener("simulate-fault", handleSimulateFault);
  }, []);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const q = query(
        collection(db, "leaderboard"),
        orderBy("score", "desc"),
        limit(10),
      );
      const querySnapshot = await getDocs(q);
      const data: any[] = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setLeaderboardData(data);
    } catch (error) {
      console.error("Failed to fetch leaderboard", error);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const saveProgress = async () => {
    if (!auth.currentUser) return alert("Please sign in to save progress.");
    try {
      const stateToSave = JSON.stringify({ currentFault, isFixed });
      await setDoc(doc(db, "userProgress", auth.currentUser.uid), {
        uid: auth.currentUser.uid,
        savedState: stateToSave,
        timestamp: Date.now(),
      });
      alert("Progress saved!");
    } catch (error) {
      console.error("Failed to save progress", error);
    }
  };

  const loadProgress = async () => {
    if (!auth.currentUser) return alert("Please sign in to load progress.");
    try {
      const docSnap = await getDoc(
        doc(db, "userProgress", auth.currentUser.uid),
      );
      if (docSnap.exists()) {
        const data = docSnap.data();
        const state = JSON.parse(data.savedState);
        setCurrentFault(state.currentFault);
        setIsFixed(state.isFixed);
        alert("Progress loaded!");
      } else {
        alert("No saved progress found.");
      }
    } catch (error) {
      console.error("Failed to load progress", error);
    }
  };

  const handleIgnition = (state: "OFF" | "ON" | "START") => {
    setIgnitionState(state);
    if (state === "START") {
      if (isFixed) {
        setTimeout(() => setEngineRunning(true), 1000);
      } else {
        setTimeout(() => setIgnitionState("ON"), 1500); // Cranks but fails to start
      }
    } else {
      setEngineRunning(false);
    }
  };

  const measureValue = (compId: ComponentId | null, mode: "V" | "Ω") => {
    if (!compId) return "0.00";
    const comp = components.find((c) => c.id === compId);
    if (!comp) return "0.00";

    const isFaulty = comp.id === currentFault && !isFixed;

    if (mode === "V") {
      if (ignitionState === "OFF" && comp.id !== "battery") return "0.00";
      const v =
        isFaulty && comp.faultVoltage !== undefined
          ? comp.faultVoltage
          : comp.normalVoltage;
      return v.toFixed(2);
    } else {
      const r =
        isFaulty && comp.faultResistance !== undefined
          ? comp.faultResistance
          : comp.normalResistance;
      if (r === Infinity) return "O.L";
      return r.toFixed(1);
    }
  };

  const replaceComponent = async (compId: ComponentId) => {
    setAttempts((a) => a + 1);
    if (compId === currentFault) {
      setIsFixed(true);
      setProbedComponent(null);

      if (startTime && auth.currentUser) {
        const timeInSeconds = Math.floor((Date.now() - startTime) / 1000);
        const accuracy =
          attempts === 0 ? 100 : Math.max(10, 100 - attempts * 20);
        const score = Math.max(0, 1000 - timeInSeconds * 2 - attempts * 100);
        try {
          await setDoc(
            doc(db, "leaderboard", `${auth.currentUser.uid}_${currentFault}`),
            {
              uid: auth.currentUser.uid,
              displayName:
                auth.currentUser.displayName ||
                auth.currentUser.email ||
                "Anonymous Technician",
              score,
              accuracy,
              timeInSeconds,
              scenarioId: currentFault,
              timestamp: Date.now(),
            },
          );
          fetchLeaderboard();
        } catch (err) {
          console.error("Error saving leaderboard score", err);
        }
      }
    }
  };

  return (
    <section
      id="simulator"
      className="py-20 bg-slate-950 border-y border-slate-800/60 overflow-hidden relative"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] opacity-50" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] opacity-50" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-slate-900 border border-slate-800">
            <Activity className="h-4 w-4 text-emerald-400 mr-2" />
            <span className="text-xs font-mono font-medium text-slate-300 tracking-wider uppercase">
              Interactive Lab
            </span>
          </div>
          <div className="flex gap-4 justify-center mt-4">
            {!user ? (
              <button
                onClick={handleLogin}
                className="px-4 py-2 bg-bento-accent/20 hover:bg-bento-accent/30 text-bento-accent text-sm font-mono rounded border border-bento-accent/50 transition-colors"
              >
                Sign In to Save Progress
              </button>
            ) : (
              <>
                <button
                  onClick={saveProgress}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-mono rounded border border-slate-700 transition-colors"
                >
                  Save Progress
                </button>
                <button
                  onClick={loadProgress}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-mono rounded border border-slate-700 transition-colors"
                >
                  Load Progress
                </button>
              </>
            )}
            <button
              onClick={() => setShowLeaderboard(!showLeaderboard)}
              className="px-4 py-2 bg-emerald-900/30 hover:bg-emerald-800/40 text-emerald-400 border border-emerald-800/50 text-sm font-mono rounded transition-colors"
            >
              {showLeaderboard ? "Hide Leaderboard" : "View Leaderboard"}
            </button>
          </div>

          <AnimatePresence>
            {showLeaderboard && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden"
              >
                <div className="p-4 bg-slate-950 border-b border-slate-800">
                  <h3 className="text-lg font-display text-white">
                    Global Leaderboard
                  </h3>
                </div>
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-400 font-mono">
                    <thead className="text-xs uppercase bg-slate-800 text-slate-300">
                      <tr>
                        <th className="px-4 py-3">Rank</th>
                        <th className="px-4 py-3">Technician</th>
                        <th className="px-4 py-3">Score</th>
                        <th className="px-4 py-3">Accuracy</th>
                        <th className="px-4 py-3">Time (s)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaderboardData.map((entry, idx) => (
                        <tr
                          key={entry.id}
                          className="border-b border-slate-800/50 bg-slate-900/50"
                        >
                          <td className="px-4 py-3 text-emerald-400">
                            #{idx + 1}
                          </td>
                          <td className="px-4 py-3 text-slate-300">
                            {entry.displayName}
                          </td>
                          <td className="px-4 py-3 text-cyan-400 font-bold">
                            {entry.score}
                          </td>
                          <td className="px-4 py-3">{entry.accuracy}%</td>
                          <td className="px-4 py-3">{entry.timeInSeconds}s</td>
                        </tr>
                      ))}
                      {leaderboardData.length === 0 && (
                        <tr>
                          <td
                            colSpan={5}
                            className="px-4 py-8 text-center text-slate-500"
                          >
                            No entries yet. Be the first!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl mt-12">
            Engine Diagnostic{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Simulator
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Test your troubleshooting skills. Use the tools to diagnose why the
            engine cranks but won't start.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Engine Bay */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative aspect-[4/3] md:aspect-[16/9] overflow-hidden backdrop-blur-sm shadow-2xl">
              <div className="absolute top-4 left-4 text-xs font-mono text-slate-500 uppercase">
                Engine Bay Simulator
              </div>

              {/* Engine Block Visual */}
              <div className="absolute inset-4 rounded-xl overflow-hidden border border-slate-800">
                <img
                  src={engineBayImage}
                  alt="Engine Bay"
                  className="w-full h-full object-cover opacity-50 mix-blend-luminosity"
                  referrerPolicy="no-referrer"
                />
                {engineRunning && (
                  <motion.div
                    animate={{ opacity: [0.1, 0.3, 0.1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="absolute inset-0 bg-emerald-500/20 mix-blend-overlay"
                  />
                )}
                {/* Grid Overlay for technical feel */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
              </div>

              {/* Components */}
              {components.map((comp) => {
                const isSelected = probedComponent === comp.id;
                const CompIcon = comp.icon;
                return (
                  <button
                    key={comp.id}
                    onClick={() => setProbedComponent(comp.id)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 group transition-all duration-300 ${isSelected ? "scale-110 z-20" : "hover:scale-110 z-10"}`}
                    style={{ left: `${comp.x}%`, top: `${comp.y}%` }}
                  >
                    <div
                      className={`p-3 rounded-xl border shadow-lg backdrop-blur-md transition-colors ${
                        isSelected
                          ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                          : "bg-slate-900 border-slate-700 text-slate-400 group-hover:border-slate-500 group-hover:text-slate-300"
                      }`}
                    >
                      <CompIcon className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-1 rounded bg-slate-950 border transition-colors ${
                        isSelected
                          ? "border-emerald-500/50 text-emerald-400"
                          : "border-slate-800 text-slate-500"
                      }`}
                    >
                      {comp.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Dashboard Controls */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-6 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-48 opacity-30 pointer-events-none mix-blend-luminosity [mask-image:linear-gradient(to_right,transparent,black)]">
                <img
                  src={ignitionSwitchImage}
                  alt="Ignition Cylinder"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center gap-4 relative z-10">
                <div className="text-xs font-mono text-slate-500">
                  Ignition Switch:
                </div>
                <div className="flex bg-slate-950/80 backdrop-blur-sm border border-slate-800 rounded-lg p-1">
                  {(["OFF", "ON", "START"] as const).map((state) => (
                    <button
                      key={state}
                      onMouseDown={() => handleIgnition(state)}
                      onMouseUp={() =>
                        state === "START" && handleIgnition("ON")
                      }
                      onMouseLeave={() =>
                        state === "START" &&
                        ignitionState === "START" &&
                        handleIgnition("ON")
                      }
                      className={`px-4 py-2 rounded-md text-xs font-bold font-mono transition-colors ${
                        ignitionState === state
                          ? state === "START"
                            ? "bg-orange-500 text-white"
                            : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {state}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 relative z-10 bg-slate-950/50 p-3 rounded-xl border border-slate-800 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${ignitionState !== "OFF" ? (!isFixed ? "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "bg-slate-800") : "bg-slate-800"}`}
                  />
                  <span className="text-[10px] font-mono text-slate-400">
                    Check Engine
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${engineRunning ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" : "bg-slate-800"}`}
                  />
                  <span className="text-[10px] font-mono text-slate-400">
                    Engine Running
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tools & Actions */}
          <div className="space-y-6">
            {/* Fault Injection Panel */}
            <div className="bg-slate-900/80 border border-red-900/30 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-luminosity">
                <img
                  src={faultInjectionImage}
                  alt="Fault Injection Panel"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 to-slate-900/90 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <Settings2 className="w-5 h-5 text-red-500" />
                  <h3 className="font-display font-bold text-red-500">
                    Instructor: Fault Injection
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {components.map((comp) => (
                    <button
                      key={`fault-${comp.id}`}
                      onClick={() => {
                        setCurrentFault(comp.id);
                        setIsFixed(false);
                        setEngineRunning(false);
                        setIgnitionState("OFF");
                      }}
                      className={`p-3 rounded-lg border text-xs font-bold text-left transition-colors ${
                        currentFault === comp.id && !isFixed
                          ? "bg-red-500/20 border-red-500/50 text-red-400"
                          : "bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      {comp.name}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setCurrentFault(null);
                      setIsFixed(true);
                      setEngineRunning(false);
                      setIgnitionState("OFF");
                    }}
                    className={`col-span-2 p-3 rounded-lg border text-xs font-bold text-center transition-colors ${
                      currentFault === null || isFixed
                        ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                        : "bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    Healthy System (No Fault)
                  </button>
                </div>
              </div>
            </div>

            {/* Work Order */}
            <div className="bg-amber-950/20 border border-amber-900/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h3 className="font-display font-bold text-amber-500">
                  Work Order #492
                </h3>
              </div>
              <p className="text-sm text-amber-200/70 font-mono leading-relaxed mb-4">
                "Customer states:{" "}
                {currentFault && !isFixed
                  ? components.find((c) => c.id === currentFault)?.faultSymptom
                  : "Vehicle is running normally."}
                "
              </p>
              {isFixed && (
                <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-sm font-bold">
                    Vehicle Fixed! Engine Starts.
                  </span>
                </div>
              )}
            </div>

            {/* Toolbox Selection */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-xs font-mono text-slate-500 uppercase mb-4">
                Diagnostic Tools
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() =>
                    setActiveTool(
                      activeTool === "multimeter" ? "none" : "multimeter",
                    )
                  }
                  className={`relative p-4 rounded-xl border flex flex-col items-center justify-end gap-3 min-h-[120px] transition-all overflow-hidden group ${
                    activeTool === "multimeter"
                      ? "border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] text-blue-400"
                      : "border-slate-800 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity mix-blend-luminosity">
                    <img
                      src={multimeterImage}
                      alt="Multimeter"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${activeTool === "multimeter" ? "from-blue-900/80 to-slate-900/80" : "from-slate-900/90 to-slate-900/50"}`}
                  />
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <Activity
                      className={`w-6 h-6 ${activeTool === "multimeter" ? "text-blue-400" : "text-slate-400"}`}
                    />
                    <span className="text-xs font-bold">Multimeter</span>
                  </div>
                </button>
                <button
                  onClick={() =>
                    setActiveTool(activeTool === "obd" ? "none" : "obd")
                  }
                  className={`relative p-4 rounded-xl border flex flex-col items-center justify-end gap-3 min-h-[120px] transition-all overflow-hidden group ${
                    activeTool === "obd"
                      ? "border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)] text-purple-400"
                      : "border-slate-800 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity mix-blend-luminosity">
                    <img
                      src={obd2ScannerImage}
                      alt="OBD2 Scanner"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${activeTool === "obd" ? "from-purple-900/80 to-slate-900/80" : "from-slate-900/90 to-slate-900/50"}`}
                  />
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <TerminalSquare
                      className={`w-6 h-6 ${activeTool === "obd" ? "text-purple-400" : "text-slate-400"}`}
                    />
                    <span className="text-xs font-bold">OBD2 Scanner</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Active Tool View */}
            <AnimatePresence mode="wait">
              {activeTool === "multimeter" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-white flex items-center gap-2">
                      <Activity className="w-4 h-4 text-blue-400" /> Fluke 115
                    </h3>
                    <div className="flex bg-slate-950 rounded-lg p-1 border border-slate-800">
                      <button
                        onClick={() => setMultimeterMode("V")}
                        className={`px-3 py-1 rounded text-xs font-bold ${multimeterMode === "V" ? "bg-blue-500/20 text-blue-400" : "text-slate-500"}`}
                      >
                        V DC
                      </button>
                      <button
                        onClick={() => setMultimeterMode("Ω")}
                        className={`px-3 py-1 rounded text-xs font-bold ${multimeterMode === "Ω" ? "bg-blue-500/20 text-blue-400" : "text-slate-500"}`}
                      >
                        Ω
                      </button>
                    </div>
                  </div>

                  <div className="bg-[#8B9B8B] p-4 rounded-xl border-4 border-slate-700 mb-6 shadow-inner relative overflow-hidden flex flex-col justify-between min-h-[120px]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.2)_100%)] pointer-events-none" />

                    {/* Simulated Oscilloscope Waveform */}
                    <div className="absolute inset-x-4 top-4 h-12 opacity-40">
                      {probedComponent &&
                      multimeterMode === "V" &&
                      ignitionState !== "OFF" ? (
                        <svg
                          className="w-full h-full"
                          preserveAspectRatio="none"
                          viewBox="0 0 100 20"
                        >
                          <motion.path
                            d={
                              engineRunning
                                ? probedComponent === "injector_1" ||
                                  probedComponent === "maf"
                                  ? "M0,10 Q5,0 10,10 T20,10 T30,10 T40,10 Q45,20 50,10 T60,10 T70,10 T80,10 Q85,0 90,10 T100,10"
                                  : "M0,10 L100,10"
                                : "M0,10 L100,10"
                            }
                            stroke="black"
                            strokeWidth="1"
                            fill="none"
                            animate={engineRunning ? { x: [-20, 0] } : {}}
                            transition={{
                              repeat: Infinity,
                              duration: 0.5,
                              ease: "linear",
                            }}
                            style={{ vectorEffect: "non-scaling-stroke" }}
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-full h-full"
                          preserveAspectRatio="none"
                          viewBox="0 0 100 20"
                        >
                          <path
                            d="M0,10 L100,10"
                            stroke="black"
                            strokeWidth="1"
                            fill="none"
                            opacity="0.2"
                          />
                        </svg>
                      )}
                    </div>

                    <div className="font-mono text-4xl text-black/80 text-right tracking-widest drop-shadow-sm font-bold mt-auto z-10">
                      {probedComponent
                        ? measureValue(probedComponent, multimeterMode)
                        : "----"}
                      <span className="text-xl ml-2">{multimeterMode}</span>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 text-center font-mono">
                    {probedComponent
                      ? `Probing: ${components.find((c) => c.id === probedComponent)?.name}`
                      : "Select a component in the engine bay to probe."}
                  </div>
                </motion.div>
              )}

              {activeTool === "obd" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl overflow-hidden"
                >
                  <h3 className="font-bold text-white flex items-center gap-2 mb-4">
                    <TerminalSquare className="w-4 h-4 text-purple-400" /> X431
                    Pro Scanner
                  </h3>

                  {ignitionState === "OFF" ? (
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 text-center text-slate-500 text-xs font-mono relative overflow-hidden">
                      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none" />
                      <span className="relative z-10">
                        Turn ignition ON to connect scanner.
                      </span>
                    </div>
                  ) : (
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-sm relative overflow-hidden shadow-inner">
                      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none z-10 opacity-50" />
                      <div className="relative z-20">
                        {!obdConnected ? (
                          <button
                            onClick={() => setObdConnected(true)}
                            className="w-full py-3 bg-purple-500/20 text-purple-400 rounded-lg border border-purple-500/30 hover:bg-purple-500/30 transition-colors"
                          >
                            Connect to ECU
                          </button>
                        ) : (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between text-emerald-400 text-xs border-b border-slate-800 pb-2">
                              <span>Link Status: ACTIVE</span>
                              <span>Protocol: CAN 11bit</span>
                            </div>
                            {!isFixed && currentFault ? (
                              <div className="space-y-2">
                                <div className="text-slate-400 text-xs">
                                  Stored DTCs: 1
                                </div>
                                <div className="bg-red-500/10 border border-red-500/30 rounded p-3 text-red-400">
                                  <div className="font-bold">
                                    {
                                      components.find(
                                        (c) => c.id === currentFault,
                                      )?.dtc
                                    }
                                  </div>
                                  <div className="text-xs mt-1">
                                    {
                                      components.find(
                                        (c) => c.id === currentFault,
                                      )?.dtcDesc
                                    }
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <div className="text-slate-400 text-xs">
                                  Stored DTCs: 0
                                </div>
                                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded p-3 text-emerald-400 text-center">
                                  No Codes Found
                                </div>
                              </div>
                            )}
                            <button
                              onClick={() => setObdConnected(false)}
                              className="w-full text-xs text-slate-500 hover:text-white py-2"
                            >
                              Disconnect
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions Context Menu */}
            {probedComponent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {components.find((c) => c.id === probedComponent)?.name}
                    </h4>
                    <span className="text-[10px] text-slate-500 font-mono">
                      Selected Component
                    </span>
                  </div>
                  <button
                    onClick={() => replaceComponent(probedComponent)}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    <Wrench className="w-3 h-3" />
                    Replace Part
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
