/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Track } from "../types";
import { portfolioData } from "../data";
import {
  BookOpen,
  Wrench,
  GraduationCap,
  Flame,
  Cpu,
  ArrowRight,
  Linkedin,
  Library,
  Award,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  PictureInPicture,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";

interface HeroProps {
  currentTrack: Track;
  setTrack: (track: Track) => void;
}

const formatTime = (time: number) => {
  if (!time || isNaN(time)) return "0:00";
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export default function Hero({ currentTrack, setTrack }: HeroProps) {
  const { name } = portfolioData.personalInfo;
  const { language, t, isRtl } = useLanguage();
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [videoUrl] = useState(() => `/video4.mp4?v=${Date.now()}`);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isHoveringVideo, setIsHoveringVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 3) {
      setIsVideoLoaded(true);
    }
    
    // 1. Force muted directly on the native HTML element to bypass the React DOM bug
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.defaultMuted = true;
    video.muted = isMuted;

    // 2. Safely trigger programmatic playback
    if (isPlaying) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            if (error.name !== 'AbortError') {
              console.warn("Autoplay was prevented by browser policy/low-power mode:", error);
              setIsPlaying(false);
              
              // Attempt a soft-retry on any first user interaction (failsafe)
              const playOnInteraction = () => {
                const p = video.play();
                if (p !== undefined) {
                  p.then(() => {
                    setIsPlaying(true);
                    window.removeEventListener('click', playOnInteraction);
                    window.removeEventListener('touchstart', playOnInteraction);
                    window.removeEventListener('scroll', playOnInteraction);
                  }).catch(() => {});
                }
              };
              window.addEventListener('click', playOnInteraction, { once: true });
              window.addEventListener('touchstart', playOnInteraction, { once: true });
              window.addEventListener('scroll', playOnInteraction, { once: true });
            }
          });
      }
    } else {
      video.pause();
    }
  }, [isMuted, isPlaying]);

  useEffect(() => {
    const timer = setTimeout(() => setIsVideoLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Track configurations for Hero themes
  const heroThemes = {
    all: {
      title: t("hero.all.title"),
      subtitle: t("hero.all.subtitle"),
      tagline: t("hero.all.tagline"),
      accentClass: "text-emerald-400 bg-emerald-950/40 border-emerald-900/50",
      badgeText: t("hero.all.badge"),
      gradient: "from-emerald-500/10 via-slate-950 to-slate-950",
      icon: Cpu,
      ctaText: t("hero.all.cta"),
      ctaHref: "#lab",
    },
    academic: {
      title: t("hero.academic.title"),
      subtitle: t("hero.academic.subtitle"),
      tagline: t("hero.academic.tagline"),
      accentClass: "text-blue-400 bg-blue-950/40 border-blue-900/50",
      badgeText: t("hero.academic.badge"),
      gradient: "from-blue-600/10 via-slate-950 to-slate-950",
      icon: BookOpen,
      ctaText: t("hero.academic.cta"),
      ctaHref: "#experience",
    },
    automotive: {
      title: t("hero.automotive.title"),
      subtitle: t("hero.automotive.subtitle"),
      tagline: t("hero.automotive.tagline"),
      accentClass: "text-orange-400 bg-orange-950/40 border-orange-900/50",
      badgeText: t("hero.automotive.badge"),
      gradient: "from-orange-500/10 via-slate-950 to-slate-950",
      icon: Wrench,
      ctaText: t("hero.automotive.cta"),
      ctaHref: "#lab",
    },
  };

  const activeTheme = heroThemes[currentTrack];
  const Icon = activeTheme.icon;

  const resolvedName = isRtl ? "أحمد سمير الحسيني" : name;

  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-32 bg-transparent border-b border-bento-border/40 transition-colors duration-500 animate-border-glow"
    >
      {/* Floating Social Dock */}
      <div
        className={`hidden lg:flex absolute top-1/2 -translate-y-1/2 flex-col gap-4 z-20 ${isRtl ? "left-6" : "right-6"}`}
      >
        <a
          href={portfolioData.personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-xl text-slate-400 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-950/30 transition-all shadow-lg shadow-black/20 group relative flex items-center justify-center"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-5 h-5" />
          <span
            className={`absolute ${isRtl ? "left-14" : "right-14"} opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-slate-200 text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap`}
          >
            LinkedIn
          </span>
        </a>
        <a
          href="https://scholar.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-xl text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-950/30 transition-all shadow-lg shadow-black/20 group relative flex items-center justify-center"
          aria-label="Google Scholar"
        >
          <Library className="w-5 h-5" />
          <span
            className={`absolute ${isRtl ? "left-14" : "right-14"} opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-slate-200 text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap`}
          >
            Google Scholar
          </span>
        </a>
        <a
          href="#certifications"
          className="p-3 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-xl text-slate-400 hover:text-orange-400 hover:border-orange-500/50 hover:bg-orange-950/30 transition-all shadow-lg shadow-black/20 group relative flex items-center justify-center"
          aria-label="Certifications"
        >
          <Award className="w-5 h-5" />
          <span
            className={`absolute ${isRtl ? "left-14" : "right-14"} opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-slate-200 text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap`}
          >
            Certifications
          </span>
        </a>
      </div>

      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className={`absolute inset-0 bg-gradient-to-tr ${activeTheme.gradient} opacity-80 blur-3xl transition-all duration-700`}
        />
        {/* Subtle grid pattern for mechanical/academic blueprint layout */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copy - Staggered Slide In */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack + "-" + language}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Accent Badge */}
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider border ${activeTheme.accentClass} transition-all duration-500`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{activeTheme.badgeText}</span>
                </span>

                {/* Main Heading */}
                <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1] transition-all duration-500">
                  {t("hero.hi")}{" "}
                  <span className="text-bento-accent transition-colors duration-500">
                    {resolvedName}
                  </span>
                  <div className="mt-2 text-slate-100 text-3xl sm:text-4xl lg:text-4xl block font-semibold leading-tight">
                    {activeTheme.title}
                  </div>
                </h1>

                {/* Subtitle / Role */}
                <p className="font-sans text-lg font-medium text-slate-300">
                  {activeTheme.subtitle}
                </p>

                {/* Tagline */}
                <p className="font-mono text-xs text-slate-400 uppercase tracking-widest bg-slate-900/60 backdrop-blur-sm p-3 rounded-lg border border-slate-800 inline-block">
                  🎯 {activeTheme.tagline}
                </p>

                {/* Narrative Description - Video Introduction */}
                <motion.div 
                  ref={containerRef as any}
                  className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black/50 max-w-xs md:max-w-sm aspect-[9/16] bg-slate-950 relative group cursor-pointer"
                  onMouseEnter={() => setIsHoveringVideo(true)}
                  onMouseLeave={() => setIsHoveringVideo(false)}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {!isVideoLoaded && (
                    <div className="absolute inset-0 bg-slate-900 overflow-hidden flex items-center justify-center z-10">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                      <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-emerald-500 animate-spin" />
                    </div>
                  )}
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster="/profile.jpg"
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onCanPlay={() => setIsVideoLoaded(true)}
                    onCanPlayThrough={() => setIsVideoLoaded(true)}
                    onPlaying={() => { setIsVideoLoaded(true); setIsPlaying(true); }}
                    onPause={() => setIsPlaying(false)}
                    onLoad={() => setIsVideoLoaded(true)}
                    onError={(e) => {
                      console.error("Video error:", e);
                      setIsPlaying(false);
                      setIsVideoLoaded(true); // show fallback
                    }}
                    onTimeUpdate={() => {
                      if (videoRef.current) {
                        setVideoProgress(videoRef.current.currentTime);
                      }
                    }}
                    onLoadedMetadata={() => {
                      if (videoRef.current) {
                        setVideoDuration(videoRef.current.duration);
                      }
                    }}
                    className={`w-full h-full object-cover transition-opacity duration-700 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => {
                      if (isPlaying) {
                        setIsPlaying(false);
                      } else {
                        setIsPlaying(true);
                      }
                    }}
                  >
                    <source src={videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* 3. Safe Visual Fallback */}
                  {(!isPlaying || !isVideoLoaded) && (
                    <div className={`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-500 ${(!isPlaying || !isVideoLoaded) ? 'opacity-100 z-20' : 'opacity-0 -z-10'}`}>
                      <img 
                        src="/profile.jpg" 
                        alt="Video Fallback Cover" 
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      />
                      <div className="absolute inset-0 bg-slate-950/40 pointer-events-none" />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (videoRef.current) {
                            const p = videoRef.current.play();
                            if (p !== undefined) {
                              p.then(() => setIsPlaying(true)).catch(console.error);
                            } else {
                              setIsPlaying(true);
                            }
                          } else {
                            setIsPlaying(true);
                          }
                        }}
                        className="relative z-30 flex flex-col items-center justify-center gap-3 group cursor-pointer"
                      >
                        <div className="h-20 w-20 rounded-full bg-emerald-500/90 text-slate-950 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)] group-hover:scale-110 group-hover:bg-emerald-400 transition-all duration-300">
                          <Play className="h-8 w-8 fill-current ml-1" />
                        </div>
                        <span className="text-white font-display font-bold tracking-widest uppercase text-sm drop-shadow-md">
                          {isRtl ? 'اضغط للتشغيل' : 'Click to Play'}
                        </span>
                      </button>
                    </div>
                  )}
                  
                  {/* Custom Controls Overlay */}
                  <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-300 ${isHoveringVideo || !isPlaying ? 'opacity-100' : 'opacity-0'}`}>
                    
                    {/* Progress Bar */}
                    <div 
                      className="w-full h-1.5 bg-white/20 rounded-full mb-4 cursor-pointer relative group/progress"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (videoRef.current && videoDuration) {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const pos = (e.clientX - rect.left) / rect.width;
                          videoRef.current.currentTime = pos * videoDuration;
                          setVideoProgress(pos * videoDuration);
                        }
                      }}
                    >
                      <div 
                        className={`absolute top-0 left-0 h-full rounded-full ${
                          currentTrack === "academic" ? "bg-blue-500" :
                          currentTrack === "automotive" ? "bg-orange-500" :
                          "bg-emerald-500"
                        }`}
                        style={{ width: `${videoDuration ? (videoProgress / videoDuration) * 100 : 0}%` }}
                      />
                      <div 
                        className={`absolute top-1/2 -translate-y-1/2 -ml-1.5 w-3 h-3 rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity ${
                          currentTrack === "academic" ? "bg-blue-400" :
                          currentTrack === "automotive" ? "bg-orange-400" :
                          "bg-emerald-400"
                        }`}
                        style={{ left: `${videoDuration ? (videoProgress / videoDuration) * 100 : 0}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsPlaying(!isPlaying);
                          }}
                          className={`p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors ${
                            currentTrack === "academic" ? "hover:bg-blue-500/30 hover:text-blue-400" :
                            currentTrack === "automotive" ? "hover:bg-orange-500/30 hover:text-orange-400" :
                            "hover:bg-emerald-500/30 hover:text-emerald-400"
                          }`}
                        >
                          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                        </button>
                        
                        <div className="text-xs font-mono text-white/80 tabular-nums select-none">
                          {formatTime(videoProgress)} / {formatTime(videoDuration)}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsMuted(!isMuted);
                          }}
                          className={`p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors ${
                            currentTrack === "academic" ? "hover:bg-blue-500/30 hover:text-blue-400" :
                            currentTrack === "automotive" ? "hover:bg-orange-500/30 hover:text-orange-400" :
                            "hover:bg-emerald-500/30 hover:text-emerald-400"
                          }`}
                        >
                          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </button>
                        
                        <button 
                          onClick={async (e) => {
                            e.stopPropagation();
                            try {
                              if (document.pictureInPictureElement) {
                                await document.exitPictureInPicture();
                              } else if (videoRef.current && document.pictureInPictureEnabled) {
                                await videoRef.current.requestPictureInPicture();
                              }
                            } catch (error) {
                              console.error("PiP failed", error);
                            }
                          }}
                          className={`p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hidden sm:block ${
                            currentTrack === "academic" ? "hover:bg-blue-500/30 hover:text-blue-400" :
                            currentTrack === "automotive" ? "hover:bg-orange-500/30 hover:text-orange-400" :
                            "hover:bg-emerald-500/30 hover:text-emerald-400"
                          }`}
                        >
                          <PictureInPicture className="w-4 h-4" />
                        </button>

                        <button 
                          onClick={async (e) => {
                            e.stopPropagation();
                            try {
                              if (document.fullscreenElement) {
                                await document.exitFullscreen();
                              } else if (containerRef.current) {
                                await containerRef.current.requestFullscreen();
                              }
                            } catch (error) {
                              console.error("Fullscreen failed", error);
                            }
                          }}
                          className={`p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors ${
                            currentTrack === "academic" ? "hover:bg-blue-500/30 hover:text-blue-400" :
                            currentTrack === "automotive" ? "hover:bg-orange-500/30 hover:text-orange-400" :
                            "hover:bg-emerald-500/30 hover:text-emerald-400"
                          }`}
                        >
                          <Maximize className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Inner ring for clean edges */}
                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl z-20"></div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* CTAs and quick pivot indicators */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={activeTheme.ctaHref}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg transition-all duration-300 focus-ring hover:scale-[1.02] ${
                  currentTrack === "academic"
                    ? "bg-blue-500 hover:bg-blue-400 text-white shadow-blue-500/20"
                    : currentTrack === "automotive"
                      ? "bg-orange-500 hover:bg-orange-400 text-white shadow-orange-500/20"
                      : "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20"
                }`}
              >
                <span>{activeTheme.ctaText}</span>
                <ArrowRight
                  className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`}
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 border border-emerald-400/20 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
              >
                {t("hero.hireMe")}
              </a>

              {portfolioData.personalInfo.youtube && (
                <a
                  href={portfolioData.personalInfo.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-red-500/10 border border-red-500/20 px-5 py-3 text-sm font-semibold text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all"
                >
                  YouTube Channel
                </a>
              )}
            </div>

            {/* Core tracks switcher buttons */}
            <div className="pt-6 border-t border-slate-900">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-3">
                {isRtl
                  ? "تغيير منظور التركيز والمسار:"
                  : "Toggle Perspective Focus:"}
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setTrack("academic")}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs font-semibold transition-all ${
                    currentTrack === "academic"
                      ? "bg-blue-950/40 border-blue-800/80 text-blue-300 shadow-sm shadow-blue-500/5"
                      : "bg-slate-900/40 border-slate-800/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  }`}
                >
                  <GraduationCap className="h-4 w-4 text-blue-400" />
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <span className="block font-bold text-slate-200">
                      {isRtl ? "المسار الأكاديمي" : "Academic Path"}
                    </span>
                    <span className="text-[10px] font-normal text-slate-500 block leading-tight">
                      {isRtl
                        ? "مساعد عضو هيئة التدريس"
                        : "Lecturer's Assistant"}
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => setTrack("automotive")}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs font-semibold transition-all ${
                    currentTrack === "automotive"
                      ? "bg-orange-950/40 border-orange-800/80 text-orange-300 shadow-sm shadow-orange-500/5"
                      : "bg-slate-900/40 border-slate-800/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  }`}
                >
                  <Wrench className="h-4 w-4 text-orange-400" />
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <span className="block font-bold text-slate-200">
                      {isRtl ? "مسار السيارات والورش" : "Automotive Path"}
                    </span>
                    <span className="text-[10px] font-normal text-slate-500 block leading-tight">
                      {isRtl
                        ? "مدرب ورئيس الورشة الفنية"
                        : "Instructor & Shop Lead"}
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => setTrack("all")}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs font-semibold transition-all ${
                    currentTrack === "all"
                      ? "bg-emerald-950/40 border-emerald-800/80 text-emerald-300 shadow-sm shadow-emerald-500/5"
                      : "bg-slate-900/40 border-slate-800/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  }`}
                >
                  <Cpu className="h-4 w-4 text-emerald-400" />
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <span className="block font-bold text-slate-200">
                      {isRtl ? "الرؤية المدمجة" : "Combined Outlook"}
                    </span>
                    <span className="text-[10px] font-normal text-slate-500 block leading-tight">
                      {isRtl ? "تكامل مزدوج شامل" : "Full Dual Integration"}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Graphical Blueprint Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-square rounded-2xl bg-slate-900/50 border border-slate-800 shadow-2xl overflow-hidden p-6 flex flex-col justify-between bento-glow">
              {/* Top graphic block: academic classroom ledger / whiteboard layout */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">
                    {isRtl ? "كود المحاضر" : "Lecturer Code"}
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-300">
                    FAC_ENG_AUTO_4102
                  </span>
                </div>
                <div
                  className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    currentTrack === "academic"
                      ? "bg-blue-950 text-blue-400 border border-blue-900/50"
                      : currentTrack === "automotive"
                        ? "bg-orange-950 text-orange-400 border border-orange-900/50"
                        : "bg-emerald-950 text-emerald-400 border border-emerald-900/50"
                  }`}
                >
                  T/P
                </div>
              </div>

              {/* Graphic centerpiece - adapting to the active track */}
              <div className="py-6 flex flex-col items-center justify-center space-y-4">
                <div className="relative">
                  {/* Outer mechanical/orbit ring */}
                  <div
                    className={`h-32 w-32 rounded-full border-2 border-dashed flex items-center justify-center animate-spin [animation-duration:20s] ${
                      currentTrack === "academic"
                        ? "border-blue-900/80"
                        : currentTrack === "automotive"
                          ? "border-orange-900/80"
                          : "border-emerald-900/80"
                    }`}
                  >
                    {/* Tiny orbit dot representing engine timing rotation */}
                    <div
                      className={`absolute top-0 right-4 h-2.5 w-2.5 rounded-full ${
                        currentTrack === "academic"
                          ? "bg-blue-400"
                          : currentTrack === "automotive"
                            ? "bg-orange-400"
                            : "bg-emerald-400"
                      }`}
                    />
                  </div>
                  {/* Center static icon representing chalk vs wrench */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center`}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentTrack}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className={`h-24 w-24 rounded-full flex items-center justify-center shadow-lg text-white overflow-hidden p-1 bg-slate-900 border-2 ${
                          currentTrack === "academic"
                            ? "border-blue-500"
                            : currentTrack === "automotive"
                              ? "border-orange-500"
                              : "border-emerald-500"
                        }`}
                      >
                        <img
                          src="/profile.jpg"
                          alt="Ahmed Samir Elhussieny"
                          className="w-full h-full object-cover rounded-full"
                          onError={(e) => {
                            // Fallback to icon if image is not uploaded yet
                            e.currentTarget.style.display = "none";
                            if (e.currentTarget.nextElementSibling) {
                              (
                                e.currentTarget
                                  .nextElementSibling as HTMLElement
                              ).style.display = "flex";
                            }
                          }}
                        />
                        <div className="hidden h-full w-full items-center justify-center">
                          <Icon className="h-8 w-8" />
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="text-center">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                    {isRtl ? "حالة النظام المفتوح" : "System Status"}
                  </span>
                  <div className="flex items-center justify-center gap-1.5 mt-1">
                    <span
                      className={`h-2 w-2 rounded-full animate-pulse ${
                        currentTrack === "academic"
                          ? "bg-blue-400"
                          : currentTrack === "automotive"
                            ? "bg-orange-400"
                            : "bg-emerald-400"
                      }`}
                    />
                    <span className="font-mono text-xs font-semibold text-slate-300">
                      {currentTrack === "academic"
                        ? "TEACHING_PREP"
                        : currentTrack === "automotive"
                          ? "DIAGNOSTICS_LIVE"
                          : "HYBRID_ACTIVE"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom graphic block - technical dashboard layout */}
              <div className="border-t border-slate-800/80 pt-3">
                <div className="grid grid-cols-2 gap-2 text-left">
                  <div className="bg-slate-950/40 p-2 rounded border border-slate-800">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">
                      {isRtl ? "ضغط المحرك" : "Engine Compression"}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-300">
                      10.5 : 1
                    </span>
                  </div>
                  <div className="bg-slate-950/40 p-2 rounded border border-slate-800">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">
                      {isRtl ? "كفاءة حرارية" : "Thermodynamic Eff."}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-300">
                      42.4% Max
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
