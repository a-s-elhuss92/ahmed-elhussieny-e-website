import React, { useEffect, useState } from 'react';
import { Palette, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../LanguageContext';

const THEMES = [
  {
    id: 'emerald',
    name: 'Emerald Tech',
    nameAr: 'الزمرد التقني',
    colors: {
      '--theme-bg': '#020617', // slate-950
      '--theme-card-bg': 'rgba(15, 23, 42, 0.45)',
      '--theme-border': 'rgba(30, 41, 59, 0.8)',
      '--theme-slate-900': '#0f172a',
      '--theme-slate-800': '#1e293b',
      '--theme-slate-850': '#162032',
      '--theme-accent': '#10b981',
      '--theme-accent-hover': '#34d399',
      '--theme-accent-glow': 'rgba(16, 185, 129, 0.15)'
    }
  },
  {
    id: 'amber',
    name: 'Automotive Gold',
    nameAr: 'الذهب الميكانيكي',
    colors: {
      '--theme-bg': '#0c0a09', // stone-950
      '--theme-card-bg': 'rgba(28, 25, 23, 0.45)',
      '--theme-border': 'rgba(41, 37, 36, 0.8)',
      '--theme-slate-900': '#1c1917', // stone-900
      '--theme-slate-800': '#292524', // stone-800
      '--theme-slate-850': '#242120',
      '--theme-accent': '#f59e0b',
      '--theme-accent-hover': '#fbbf24',
      '--theme-accent-glow': 'rgba(245, 158, 11, 0.15)'
    }
  },
  {
    id: 'blue',
    name: 'Diagnostic Blue',
    nameAr: 'الأزرق التشخيصي',
    colors: {
      '--theme-bg': '#030712', // gray-950
      '--theme-card-bg': 'rgba(17, 24, 39, 0.45)',
      '--theme-border': 'rgba(31, 41, 55, 0.8)',
      '--theme-slate-900': '#111827', // gray-900
      '--theme-slate-800': '#1f2937', // gray-800
      '--theme-slate-850': '#1a2230',
      '--theme-accent': '#3b82f6',
      '--theme-accent-hover': '#60a5fa',
      '--theme-accent-glow': 'rgba(59, 130, 246, 0.15)'
    }
  },
  {
    id: 'purple',
    name: 'Advanced Amethyst',
    nameAr: 'الجمشت المتقدم',
    colors: {
      '--theme-bg': '#09090b', // zinc-950
      '--theme-card-bg': 'rgba(24, 24, 27, 0.45)',
      '--theme-border': 'rgba(39, 39, 42, 0.8)',
      '--theme-slate-900': '#18181b', // zinc-900
      '--theme-slate-800': '#27272a', // zinc-800
      '--theme-slate-850': '#202024',
      '--theme-accent': '#a855f7',
      '--theme-accent-hover': '#c084fc',
      '--theme-accent-glow': 'rgba(168, 85, 247, 0.15)'
    }
  },
  {
    id: 'rose',
    name: 'Motorsport Crimson',
    nameAr: 'القرمزي الرياضي',
    colors: {
      '--theme-bg': '#0a0a0a', // neutral-950
      '--theme-card-bg': 'rgba(23, 23, 23, 0.45)',
      '--theme-border': 'rgba(38, 38, 38, 0.8)',
      '--theme-slate-900': '#171717', // neutral-900
      '--theme-slate-800': '#262626', // neutral-800
      '--theme-slate-850': '#1f1f1f',
      '--theme-accent': '#e11d48',
      '--theme-accent-hover': '#fb7185',
      '--theme-accent-glow': 'rgba(225, 29, 72, 0.15)'
    }
  },
  {
    id: 'light-emerald',
    name: 'Light Emerald (Light Mode)',
    nameAr: 'الزمرد الفاتح',
    colors: {
      '--theme-bg': '#f8fafc', // slate-50
      '--theme-card-bg': 'rgba(255, 255, 255, 0.8)',
      '--theme-border': 'rgba(226, 232, 240, 0.8)',
      '--theme-slate-900': '#e2e8f0', // slate-200
      '--theme-slate-800': '#cbd5e1', // slate-300
      '--theme-slate-850': '#f1f5f9', // slate-100
      '--theme-accent': '#059669', // emerald-600
      '--theme-accent-hover': '#10b981',
      '--theme-accent-glow': 'rgba(5, 150, 105, 0.15)'
    }
  },
  {
    id: 'light-blue',
    name: 'Light Diagnostic (Light Mode)',
    nameAr: 'الأزرق الفاتح',
    colors: {
      '--theme-bg': '#f3f4f6', // gray-100
      '--theme-card-bg': 'rgba(255, 255, 255, 0.8)',
      '--theme-border': 'rgba(229, 231, 235, 0.8)',
      '--theme-slate-900': '#e5e7eb', // gray-200
      '--theme-slate-800': '#d1d5db', // gray-300
      '--theme-slate-850': '#f9fafb', // gray-50
      '--theme-accent': '#2563eb', // blue-600
      '--theme-accent-hover': '#3b82f6',
      '--theme-accent-glow': 'rgba(37, 99, 235, 0.15)'
    }
  }
];

export default function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState(THEMES[0].id);
  const { isRtl } = useLanguage();

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
      const theme = THEMES.find(t => t.id === savedTheme);
      if (theme) {
        setActiveTheme(savedTheme);
        applyTheme(theme.colors, savedTheme);
      }
    } else {
      applyTheme(THEMES[0].colors, THEMES[0].id);
    }
  }, []);

  const applyTheme = (colors: Record<string, string>, themeId: string) => {
    Object.entries(colors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });
    
    // Add light mode class to document element for text styling adjustments if needed
    if (themeId.startsWith('light')) {
      document.documentElement.classList.add('light-mode');
      document.documentElement.classList.remove('dark');
      // Set text colors manually since tailwind classes are hardcoded
      document.documentElement.style.setProperty('--color-text-main', '#1e293b'); // slate-800
      document.documentElement.style.setProperty('--color-text-muted', '#64748b'); // slate-500
    } else {
      document.documentElement.classList.remove('light-mode');
      document.documentElement.classList.add('dark');
      document.documentElement.style.setProperty('--color-text-main', '#f8fafc'); // slate-50
      document.documentElement.style.setProperty('--color-text-muted', '#94a3b8'); // slate-400
    }
  };

  const handleThemeSelect = (themeId: string) => {
    const theme = THEMES.find(t => t.id === themeId);
    if (theme) {
      setActiveTheme(themeId);
      applyTheme(theme.colors, themeId);
      localStorage.setItem('portfolio-theme', themeId);
      setIsOpen(false);
      
      // Play a quick gear-shift / click sound
      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContext) {
          const ctx = new AudioContext();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(120, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.1);
          
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.1);
        }
      } catch (e) {}
    }
  };

  return (
    <div className={`fixed bottom-6 ${isRtl ? 'right-6' : 'left-6'} z-50 flex flex-col-reverse items-start gap-3`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 border border-slate-800 text-slate-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all hover:border-bento-accent hover:text-bento-accent focus-ring bento-glow group relative"
        aria-label="Toggle theme preset menu"
      >
        <Palette className="h-5 w-5 transition-transform group-hover:scale-110" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`flex flex-col gap-1.5 rounded-2xl bg-slate-900/95 p-3 border border-slate-800 shadow-xl backdrop-blur-sm absolute bottom-16 ${isRtl ? 'right-0' : 'left-0'} min-w-[200px]`}
          >
            <div className="text-xs font-semibold text-slate-400 mb-2 px-2 uppercase tracking-wider">
              {isRtl ? 'السمات' : 'Themes'}
            </div>
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                onClick={() => handleThemeSelect(theme.id)}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-slate-800 ${
                  activeTheme === theme.id 
                    ? 'bg-slate-800 text-white shadow-inner' 
                    : 'text-slate-400'
                }`}
                title={isRtl ? theme.nameAr : theme.name}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="h-4 w-4 rounded-full border border-slate-700 shadow-sm"
                    style={{ backgroundColor: theme.colors['--theme-accent'] }}
                  />
                  <span className="whitespace-nowrap">{isRtl ? theme.nameAr : theme.name}</span>
                </div>
                {activeTheme === theme.id && <CheckCircle2 className="h-4 w-4 text-bento-accent" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
