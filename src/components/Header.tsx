/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Track, Theme } from '../types';
import { BookOpen, Wrench, Layers, Menu, X, FileDown, FileJson, Palette, Zap, ZapOff, Globe, ChevronRight, Search, Share2 } from 'lucide-react';
import { generateCV } from '../utils/pdfGenerator';
import { useLanguage } from '../LanguageContext';

interface HeaderProps {
  currentTrack: Track;
  setTrack: (track: Track) => void;
  activeTheme: Theme;
  setTheme: (theme: Theme) => void;
  animationsEnabled: boolean;
  setAnimationsEnabled: (enabled: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({ 
  currentTrack, 
  setTrack, 
  activeTheme, 
  setTheme,
  animationsEnabled,
  setAnimationsEnabled,
  searchQuery,
  setSearchQuery
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>('');
  const { language, setLanguage, t, isRtl } = useLanguage();

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navItems = [
    { label: t('nav.experience'), href: '#experience' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.skills'), href: '#skills' },
    { label: t('nav.lab'), href: '#lab' },
    { label: t('nav.teaching'), href: '#teaching' },
    { label: t('nav.projects'), href: '#projects' },
    { label: t('nav.courses'), href: '#courses' },
    { label: t('nav.lms'), href: '#lms-integration' },
    { label: t('nav.gallery'), href: '#media' },
    { label: t('nav.certificates'), href: '#certificates' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  const trackConfigs = [
    { id: 'all', label: t('track.all'), icon: Layers, activeColor: 'bg-bento-accent text-slate-950 border-bento-accent font-bold' },
    { id: 'academic', label: t('track.academic'), icon: BookOpen, activeColor: 'bg-blue-500 text-white border-blue-500 font-bold' },
    { id: 'automotive', label: t('track.automotive'), icon: Wrench, activeColor: 'bg-orange-500 text-white border-orange-500 font-bold' },
  ] as const;

  const themesConfig = [
    { id: 'formula-crimson' as const, label: 'Formula Crimson', color: 'bg-rose-600', ringColor: 'ring-rose-600/50' },
    { id: 'cyber-emerald' as const, label: 'Cyber Emerald', color: 'bg-emerald-500', ringColor: 'ring-emerald-500/50' },
    { id: 'academic-blueprint' as const, label: 'Academic Blueprint', color: 'bg-blue-500', ringColor: 'ring-blue-500/50' },
    { id: 'auto-amber' as const, label: 'Automotive Amber', color: 'bg-orange-500', ringColor: 'ring-orange-500/50' },
    { id: 'chalkboard' as const, label: 'Scholastic Chalkboard', color: 'bg-yellow-300', ringColor: 'ring-yellow-300/50' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-bento-border/60 bg-bento-bg/85 backdrop-blur-md transition-colors duration-500">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Title branding with dual design cues */}
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-bento-accent text-slate-950 font-display font-bold text-lg transition-colors duration-500">
            {isRtl ? 'أ' : 'A'}
          </div>
          <div className={`flex items-center ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <div>
              <span className="font-display font-bold text-sm tracking-tight text-white sm:text-base block">
                {t('brand.title')}
              </span>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block -mt-1">
                {t('brand.subtitle')}
              </span>
            </div>
            
            {/* Dynamic Breadcrumb */}
            {activeSection && (
              <div className={`hidden sm:flex items-center ${isRtl ? 'mr-3 flex-row-reverse' : 'ml-3'}`}>
                <ChevronRight className={`h-4 w-4 text-slate-600 ${isRtl ? 'rotate-180' : ''}`} />
                <span className={`text-xs font-medium text-bento-accent ml-2 ${isRtl ? 'mr-2' : ''} transition-all duration-300 capitalize`}>
                  {activeSection.replace('-', ' ')}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Track toggle on top header (desktop) */}
        <div className="hidden lg:flex items-center space-x-1 rounded-full bg-slate-900/60 p-1 border border-bento-border/50">
          {trackConfigs.map((track) => {
            const Icon = track.icon;
            const isActive = currentTrack === track.id;
            return (
              <button
                key={track.id}
                id={`track-btn-${track.id}`}
                onClick={() => setTrack(track.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border ${
                  isActive
                    ? track.activeColor
                    : 'text-slate-400 border-transparent hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{track.label}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop Navigation Links */}
        <nav className="flex items-center gap-2 md:gap-4">
          
          <div className="hidden md:flex items-center space-x-4">
            {/* Search Bar */}
            <div className="relative group flex items-center">
              <Search className="absolute left-2.5 h-3.5 w-3.5 text-slate-500 group-focus-within:text-bento-accent transition-colors" />
              <input
                type="text"
                placeholder={isRtl ? "بحث..." : "Search portfolio..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-32 lg:w-48 bg-slate-900/60 border border-slate-800 text-white text-xs rounded-full pl-8 pr-3 py-1.5 focus:outline-none focus:border-bento-accent/50 focus:ring-1 focus:ring-bento-accent/50 transition-all placeholder:text-slate-600"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 text-slate-500 hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Navigation Dropdown */}
            <div className="relative group flex items-center">
              <button className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors border border-transparent hover:border-slate-800 p-1.5 rounded-lg focus:outline-none">
                <Menu className="h-4 w-4" />
                <span className="hidden xl:inline">{isRtl ? 'القائمة' : 'Menu'}</span>
              </button>
              <div className="absolute top-full right-0 mt-1 w-48 rounded-xl bg-slate-900 border border-slate-800 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden flex flex-col py-2 pointer-events-none group-hover:pointer-events-auto">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors text-left"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            
            {/* Theme Switcher Widget */}
          <div className="flex items-center space-x-1.5 border-l border-bento-border/50 pl-3 py-1">
            <Palette className="h-3.5 w-3.5 text-slate-500" />
            <div className="flex items-center space-x-1">
              {themesConfig.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  title={t.label}
                  className={`h-4.5 w-4.5 rounded-full ${t.color} cursor-pointer transition-all hover:scale-110 active:scale-95 ${
                    activeTheme === t.id 
                      ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-105' 
                      : 'ring-1 ring-slate-800 opacity-60 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Language Switcher Button */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            title={language === 'en' ? 'Switch to Arabic / التحويل إلى العربية' : 'Switch to English / التحويل إلى الإنجليزية'}
            className="p-1.5 rounded-lg border border-bento-border/50 text-slate-300 bg-slate-950/40 hover:bg-slate-900 hover:text-white transition-all cursor-pointer flex items-center gap-1 shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-bento-accent" />
            <span className="text-[10px] font-mono font-bold uppercase px-0.5">
              {language === 'en' ? 'العربية' : 'EN'}
            </span>
          </button>

          {/* Share Button */}
          <button
            onClick={() => {
              const url = window.location.href;
              if (navigator.share) {
                navigator.share({
                  title: 'Ahmed Samir Elhussieny - Portfolio',
                  url: url
                }).catch(console.error);
              } else {
                navigator.clipboard.writeText(url);
                alert(isRtl ? 'تم نسخ الرابط' : 'Link copied to clipboard');
              }
            }}
            title={isRtl ? 'مشاركة المسار الحالي' : 'Share current track'}
            className="p-1.5 rounded-lg border border-bento-border/50 text-slate-300 bg-slate-950/40 hover:bg-slate-900 hover:text-white transition-all cursor-pointer flex items-center justify-center shrink-0"
          >
            <Share2 className="h-3.5 w-3.5 text-bento-accent" />
          </button>

          {/* Animation Control Switch */}
          <button
            onClick={() => setAnimationsEnabled(!animationsEnabled)}
            title={animationsEnabled ? t('motion.desc') : t('motion.desc')}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer flex items-center justify-center ${
              animationsEnabled 
                ? 'border-emerald-500/20 text-emerald-400 bg-emerald-950/10 hover:bg-emerald-950/25' 
                : 'border-bento-border/50 text-slate-500 bg-slate-950/40 hover:bg-slate-900 hover:text-slate-400'
            }`}
          >
            {animationsEnabled ? <Zap className="h-3.5 w-3.5" /> : <ZapOff className="h-3.5 w-3.5" />}
          </button>

          <button
            onClick={generateCV}
            className="flex items-center gap-1.5 rounded-lg border border-bento-border/80 bg-bento-card/40 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-bento-card hover:text-white transition-all focus-ring cursor-pointer"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>{t('nav.downloadCV')}</span>
          </button>
          
          <button
            onClick={() => import('../utils/jsonGenerator').then(m => m.exportPortfolioJSON())}
            title={t('nav.exportJSON')}
            className="flex items-center gap-1.5 rounded-lg border border-bento-border/80 bg-bento-card/40 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-bento-card hover:text-white transition-all focus-ring cursor-pointer"
          >
            <FileJson className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">JSON</span>
          </button>
          
          <a
            href="#contact"
            className="rounded-lg bg-bento-accent px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-bento-accent-hover transition-all focus-ring duration-500"
          >
            {t('nav.contact')}
          </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-900 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-bento-border bg-bento-bg px-4 py-4 md:hidden transition-colors duration-500">
          
          {/* Mobile Search */}
          <div className="mb-4">
            <div className="relative group flex items-center w-full">
              <Search className="absolute left-3 h-4 w-4 text-slate-500 group-focus-within:text-bento-accent transition-colors" />
              <input
                type="text"
                placeholder={isRtl ? "بحث..." : "Search portfolio..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-800 text-white text-sm rounded-lg pl-10 pr-3 py-2.5 focus:outline-none focus:border-bento-accent/50 focus:ring-1 focus:ring-bento-accent/50 transition-all placeholder:text-slate-600"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-slate-500 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Track toggles on Mobile */}
          <div className="mb-4">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
              {isRtl ? 'اختر تخصص المعرض' : 'Select Portfolio Focus'}
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-900 p-1 border border-bento-border/60">
              {trackConfigs.map((track) => {
                const Icon = track.icon;
                const isActive = currentTrack === track.id;
                return (
                  <button
                    key={track.id}
                    onClick={() => {
                      setTrack(track.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex flex-col items-center justify-center space-y-1 py-2 rounded-md text-[11px] font-medium transition-all ${
                      isActive
                        ? track.activeColor
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                    <span>{track.id === 'all' ? (isRtl ? 'عرض شامل' : 'Unified') : track.id === 'academic' ? (isRtl ? 'أكاديمي' : 'Academic') : (isRtl ? 'ورشة' : 'Auto')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language Toggle on Mobile */}
          <div className="mb-4 border-t border-bento-border/50 pt-3 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                {isRtl ? 'لغة العرض والترجمة' : 'Display Language'}
              </span>
              <span className="text-[9px] text-slate-400 font-sans block">
                {isRtl ? 'تبديل المحتوى بين العربية والإنجليزية' : 'Switch content between English & Arabic'}
              </span>
            </div>
            <button
              onClick={() => {
                setLanguage(language === 'en' ? 'ar' : 'en');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-bento-border bg-slate-950/40 text-xs font-semibold cursor-pointer text-slate-300 hover:text-white transition-all"
            >
              <Globe className="h-3.5 w-3.5 text-bento-accent" />
              <span className="font-sans font-bold">{language === 'en' ? 'العربية' : 'English'}</span>
            </button>
          </div>

          {/* Theme Switcher Palette on Mobile */}
          <div className="mb-4 border-t border-bento-border/50 pt-3">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
              {isRtl ? 'لوحة ألوان المظهر' : 'Visual Theme Palette'}
            </span>
            <div className="grid grid-cols-5 gap-1.5">
              {themesConfig.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex flex-col items-center justify-center p-1.5 rounded-lg border transition-all ${
                    activeTheme === t.id
                      ? 'bg-slate-900 border-bento-accent/40 text-white font-bold'
                      : 'bg-slate-950/40 border-bento-border/60 text-slate-400 hover:bg-slate-900'
                  }`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${t.color} mb-1`} />
                  <span className="text-[8px] font-sans truncate max-w-full leading-none">
                    {t.id === 'formula-crimson' ? (isRtl ? 'أحمر فورمولا' : 'Crimson') : t.id === 'cyber-emerald' ? (isRtl ? 'أخضر سايبر' : 'Emerald') : t.id === 'academic-blueprint' ? (isRtl ? 'أزرق مخطط' : 'Blue') : t.id === 'auto-amber' ? (isRtl ? 'كهرماني ورشة' : 'Amber') : (isRtl ? 'سبورة' : 'Chalk')}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Animation Toggle on Mobile */}
          <div className="mb-4 border-t border-bento-border/50 pt-3 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                {t('motion.title')}
              </span>
              <span className="text-[9px] text-slate-400 font-sans block">
                {t('motion.desc')}
              </span>
            </div>
            <button
              onClick={() => {
                setAnimationsEnabled(!animationsEnabled);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
                animationsEnabled
                  ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
                  : 'bg-slate-950/40 border-bento-border text-slate-500'
              }`}
            >
              {animationsEnabled ? <Zap className="h-3.5 w-3.5" /> : <ZapOff className="h-3.5 w-3.5" />}
              <span>{isRtl ? (animationsEnabled ? 'مفعّل' : 'ملغى') : (animationsEnabled ? 'Enabled' : 'Disabled')}</span>
            </button>
          </div>

          {/* Links on Mobile */}
          <div className="space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                generateCV();
                setMobileMenuOpen(false);
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-bento-border bg-bento-card/60 py-2.5 text-center text-sm font-semibold text-slate-300 hover:bg-bento-card hover:text-white transition-all cursor-pointer"
            >
              <FileDown className="h-4 w-4" />
              <span>{t('nav.downloadCV')}</span>
            </button>
            <button
              onClick={() => {
                import('../utils/jsonGenerator').then(m => m.exportPortfolioJSON());
                setMobileMenuOpen(false);
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-bento-border bg-bento-card/60 py-2.5 text-center text-sm font-semibold text-slate-300 hover:bg-bento-card hover:text-white transition-all cursor-pointer"
            >
              <FileJson className="h-4 w-4" />
              <span>{t('nav.exportJSON')}</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 block w-full rounded-lg bg-bento-accent py-2.5 text-center text-sm font-semibold text-slate-950 hover:bg-bento-accent-hover transition-all duration-500 font-display"
            >
              {t('nav.contact')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
