/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ContentProvider } from "./ContentContext";
import { MotionConfig, AnimatePresence, motion } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Roadmap from "./components/Roadmap";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import InteractiveLab from "./components/InteractiveLab";
import Projects from "./components/Projects";
import Competitions from "./components/Competitions";
import Courses from "./components/Courses";
import TaughtCourses from "./components/TaughtCourses";
import LMSIntegrationGuide from "./components/LMSIntegrationGuide";
import MediaGallery from "./components/MediaGallery";
import Certificates from "./components/Certificates";
import Recommendations from "./components/Recommendations";
import SocialFeeds from "./components/SocialFeeds";
import TeachingStatement from "./components/TeachingStatement";
import { DeliveredCourses } from "./components/DeliveredCourses";
import TeachingInnovations from "./components/TeachingInnovations";
import TeachingImpact from "./components/TeachingImpact";
import DiagnosticSimulator from "./components/DiagnosticSimulator";
import MercedesSystems from "./components/MercedesSystems";
import IndustrialServices from "./components/IndustrialServices";
import ThemeSwitcher from "./components/ThemeSwitcher";
import AudioAmbient from "./components/AudioAmbient";
import BackgroundSlider from "./components/BackgroundSlider";
import MorphDivider from "./components/MorphDivider";
import Chatbot from "./components/Chatbot";
import QuickNav from "./components/QuickNav";
import AdminSetup from "./components/AdminSetup";
import { Track, Theme } from "./types";
import { Wrench, BookOpen, Layers, Lock } from "lucide-react";

const THEME_PRESETS: Record<Theme, any> = {
  "formula-crimson": {
    "--theme-bg": "#080204",
    "--theme-card-bg": "rgba(18, 10, 12, 0.55)",
    "--theme-border": "rgba(190, 24, 74, 0.3)",
    "--theme-accent": "#dc2626",
    "--theme-accent-hover": "#ef4444",
    "--theme-accent-glow": "rgba(220, 38, 38, 0.18)",
  },
  "cyber-emerald": {
    "--theme-bg": "#020617",
    "--theme-card-bg": "rgba(15, 23, 42, 0.45)",
    "--theme-border": "rgba(30, 41, 59, 0.8)",
    "--theme-accent": "#10b981",
    "--theme-accent-hover": "#34d399",
    "--theme-accent-glow": "rgba(16, 185, 129, 0.15)",
  },
  "academic-blueprint": {
    "--theme-bg": "#050b18",
    "--theme-card-bg": "rgba(15, 32, 67, 0.45)",
    "--theme-border": "rgba(30, 58, 138, 0.6)",
    "--theme-accent": "#3b82f6",
    "--theme-accent-hover": "#60a5fa",
    "--theme-accent-glow": "rgba(59, 130, 246, 0.15)",
  },
  "auto-amber": {
    "--theme-bg": "#0a0602",
    "--theme-card-bg": "rgba(31, 21, 10, 0.45)",
    "--theme-border": "rgba(120, 53, 4, 0.6)",
    "--theme-accent": "#f97316",
    "--theme-accent-hover": "#fb923c",
    "--theme-accent-glow": "rgba(249, 115, 22, 0.15)",
  },
  chalkboard: {
    "--theme-bg": "#071610",
    "--theme-card-bg": "rgba(10, 31, 23, 0.7)",
    "--theme-border": "rgba(16, 185, 129, 0.25)",
    "--theme-accent": "#fde047",
    "--theme-accent-hover": "#fef08a",
    "--theme-accent-glow": "rgba(253, 224, 71, 0.15)",
  },
};

function AppContent() {
  const [currentTrack, setTrack] = useState<Track>(() => {
    const params = new URLSearchParams(window.location.search);
    const track = params.get("track");
    if (track === "academic" || track === "automotive" || track === "all") {
      return track;
    }
    return "all";
  });
  const [displayTrack, setDisplayTrack] = useState<Track>(currentTrack);
  const [wipeKey, setWipeKey] = useState(0);

  const handleTrackChange = (newTrack: Track) => {
    if (newTrack === currentTrack) return;
    setTrack(newTrack);
    setWipeKey((k) => k + 1);

    // Update the URL without reloading the page
    const url = new URL(window.location.href);
    url.searchParams.set("track", newTrack);
    window.history.pushState({}, "", url);

    if (!animationsEnabled) {
      setDisplayTrack(newTrack);
    } else {
      setTimeout(() => {
        setDisplayTrack(newTrack);
      }, 600); // Wait for wipe to cover the screen
    }
  };

  const [activeTheme, setTheme] = useState<Theme>("formula-crimson");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(() => {
    const saved = localStorage.getItem("ahmed_animations_enabled");
    return saved !== null ? saved === "true" : true;
  });

  // Sync theme when track changes
  useEffect(() => {
    if (currentTrack === "all") {
      setTheme("formula-crimson");
    } else if (currentTrack === "academic") {
      setTheme("academic-blueprint");
    } else if (currentTrack === "automotive") {
      setTheme("auto-amber");
    }
  }, [currentTrack]);

  // Sync animations state to localStorage
  useEffect(() => {
    localStorage.setItem("ahmed_animations_enabled", String(animationsEnabled));
  }, [animationsEnabled]);

  const activeStyle =
    THEME_PRESETS[activeTheme] || THEME_PRESETS["cyber-emerald"];

  return (
    <div
      className="min-h-screen bg-transparent text-slate-300 font-sans selection:bg-bento-accent selection:text-slate-950 transition-colors duration-500 relative"
      style={activeStyle}
    >
      <BackgroundSlider />
      {wipeKey > 0 && animationsEnabled && (
        <motion.div
          key={wipeKey}
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: [0, 1, 1, 0], originX: [0, 0, 1, 1] }}
          transition={{
            duration: 1.2,
            times: [0, 0.4, 0.6, 1],
            ease: "easeInOut",
          }}
          className="fixed inset-0 z-[9999] pointer-events-none bg-slate-950 border-x border-bento-accent flex items-center justify-center shadow-2xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.2, times: [0, 0.3, 0.7, 1] }}
            className="text-2xl md:text-5xl font-display font-bold text-white tracking-widest uppercase text-center px-4"
          >
            {currentTrack === "all"
              ? "Unified Perspective"
              : currentTrack === "academic"
                ? "Academic Context"
                : "Automotive Context"}
          </motion.div>
        </motion.div>
      )}
      {!animationsEnabled && wipeKey > 0 && (
        <div className="hidden">
          {/* Immediate switch fallback is handled by displayTrack timeout but faster in this case? Actually we can just keep timeout same or reduce it */}
        </div>
      )}
      <MotionConfig reducedMotion={animationsEnabled ? "never" : "always"}>
        {/* Sticky Header Navigation */}
        <Header
          currentTrack={currentTrack}
          setTrack={handleTrackChange}
          activeTheme={activeTheme}
          setTheme={setTheme}
          animationsEnabled={animationsEnabled}
          setAnimationsEnabled={setAnimationsEnabled}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        {/* Main Portfolio Sections */}
        <main className="relative">
          {/* Dynamic Track Status Indicator on Sidebar (Desktop only) */}
          <div className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col items-center space-y-4 bg-slate-900/90 border border-slate-800 p-3 rounded-full shadow-2xl z-40 backdrop-blur-md">
            <button
              onClick={() => handleTrackChange("all")}
              title="Unified Perspective"
              className={`h-9 w-9 rounded-full flex items-center justify-center transition-all ${
                currentTrack === "all"
                  ? "bg-bento-accent text-slate-950 shadow-lg shadow-bento-accent/20 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Layers className="h-4 w-4" />
            </button>
            <div className="h-px w-6 bg-slate-800" />
            <button
              onClick={() => handleTrackChange("academic")}
              title="Academic Pedagogy Only"
              className={`h-9 w-9 rounded-full flex items-center justify-center transition-all ${
                currentTrack === "academic"
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <BookOpen className="h-4 w-4" />
            </button>
            <div className="h-px w-6 bg-slate-800" />
            <button
              onClick={() => handleTrackChange("automotive")}
              title="Automotive Workshop Only"
              className={`h-9 w-9 rounded-full flex items-center justify-center transition-all ${
                currentTrack === "automotive"
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Wrench className="h-4 w-4" />
            </button>
          </div>
          
          {/* === Introduction & Overview === */}
          <Hero currentTrack={displayTrack} setTrack={handleTrackChange} />
          <MorphDivider />
          
          <Roadmap />
          <MorphDivider />
          
          {/* === Core Competencies & Experience === */}
          <Skills currentTrack={displayTrack} />
          <MorphDivider />
          
          <Experience currentTrack={displayTrack} searchQuery={searchQuery} />
          <MorphDivider />
          
          <Certificates />
          <MorphDivider />
          
          <Recommendations />
          <MorphDivider />
          
          {/* === Automotive & Industrial Engineering === */}
          <IndustrialServices />
          <MorphDivider />
          
          <MercedesSystems />
          <MorphDivider />
          
          <DiagnosticSimulator />
          <MorphDivider />
          
          <Projects currentTrack={displayTrack} searchQuery={searchQuery} />
          <MorphDivider />
          
          <Competitions />
          <MorphDivider />
          
          {/* === Academic & STEM Education === */}
          <TeachingStatement />
          <MorphDivider />
          
          <DeliveredCourses />
          <MorphDivider />
          
          <TaughtCourses />
          <MorphDivider />
          
          <Courses />
          <MorphDivider />
          
          <TeachingInnovations />
          <MorphDivider />
          
          <InteractiveLab />
          <MorphDivider />
          
          <LMSIntegrationGuide />
          <MorphDivider />
          
          <TeachingImpact />
          <MorphDivider />
          
          {/* === Media & Social === */}
          <MediaGallery />
          <MorphDivider />
          
          <SocialFeeds />
        </main>
        {/* Structured Minimalist Footer */}
        <footer className="border-t border-slate-900 bg-slate-950/50 py-12 mt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-emerald-500 text-slate-950 flex items-center justify-center font-display font-bold text-sm">
                AS
              </div>
              <div>
                <span className="font-display font-bold text-sm text-white block leading-tight">
                  Ahmed Samir Elhussieny
                </span>
                <span className="text-[10px] font-mono text-slate-500 block tracking-widest uppercase">
                  Lecturer Assistant & Auto Instructor
                </span>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-xs text-slate-400 font-sans">
                &copy; {new Date().getFullYear()} Ahmed Samir Elhussieny. All
                rights reserved.
              </p>
              <p className="text-[10px] font-mono text-slate-500 mt-1 flex items-center justify-center sm:justify-end gap-2">
                Engineered with Educational Integrity & Mechanical Safety
                <button 
                  onClick={() => setIsAdminLoginOpen(true)}
                  className="text-slate-600 hover:text-slate-400 transition-colors"
                  aria-label="Admin Login"
                >
                  <Lock className="h-3 w-3" />
                </button>
              </p>
            </div>
          </div>
        </footer>
        <AdminSetup isOpen={isAdminLoginOpen} onClose={() => setIsAdminLoginOpen(false)} />
        <ThemeSwitcher />
        <AudioAmbient />
        <Chatbot />
        <QuickNav />
      </MotionConfig>
    </div>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <AppContent />
    </ContentProvider>
  );
}
