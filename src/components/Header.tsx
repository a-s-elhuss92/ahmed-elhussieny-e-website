import React from 'react';
import { Track, Theme } from '../types';
import { BookOpen, Wrench, Layers, Menu, X, FileDown, Search, ChevronRight } from 'lucide-react';
import { generateCV } from '../utils/pdfGenerator';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';
import AdminDashboard from './AdminDashboard';
import AdminSetup from './AdminSetup';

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
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = React.useState(false);
  const [isAdminSetupOpen, setIsAdminSetupOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>('');
  const { language, setLanguage, t, isRtl } = useLanguage();
  const { user, isOwner, editMode, setEditMode, login, logout } = useAuth();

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
  ];

  const trackConfigs = [
    { id: 'all', label: t('track.all'), icon: Layers, activeColor: 'bg-bento-accent text-slate-950 border-bento-accent font-bold' },
    { id: 'academic', label: t('track.academic'), icon: BookOpen, activeColor: 'bg-blue-500 text-white border-blue-500 font-bold' },
    { id: 'automotive', label: t('track.automotive'), icon: Wrench, activeColor: 'bg-orange-500 text-white border-orange-500 font-bold' },
  ] as const;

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

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="flex items-center space-x-1 rounded-full bg-slate-900/60 p-1 border border-bento-border/50">
            {trackConfigs.map((track) => {
              const Icon = track.icon;
              const isActive = currentTrack === track.id;
              return (
                <button
                  key={track.id}
                  onClick={() => setTrack(track.id as Track)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 ${isActive ? track.activeColor : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {track.label}
                </button>
              );
            })}
          </div>

          <div className="h-4 w-px bg-slate-700/50" />

          {/* Search */}
          <div className="relative">
            <Search className={`absolute ${isRtl ? 'right-2' : 'left-2'} top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400`} />
            <input
              type="text"
              placeholder={t('search.placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-32 bg-slate-900/60 border border-slate-700/50 rounded-full py-1 ${isRtl ? 'pr-7 pl-3 text-right' : 'pl-7 pr-3 text-left'} text-xs text-white placeholder-slate-500 focus:outline-none focus:border-bento-accent transition-all focus:w-48`}
            />
          </div>

          <div className="h-4 w-px bg-slate-700/50" />

          {/* Lang Toggle */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700/50 bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
          >
            {language === 'en' ? 'عربي' : 'EN'}
          </button>

          {/* Download CV */}
          <button
            onClick={() => generateCV()}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700/50 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
          >
            <FileDown className="h-3.5 w-3.5" />
            {t('nav.cv')}
          </button>

          {/* Auth Login / Edit Toggle */}
          {!user ? (
            <button
              onClick={() => setIsAdminSetupOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700/50 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
            >
              Admin Setup
            </button>
          ) : (
            isOwner && (
              <>
                <button
                  onClick={() => setEditMode(!editMode)}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${editMode ? 'border-bento-accent bg-bento-accent/10 text-bento-accent hover:bg-bento-accent hover:text-slate-900' : 'border-slate-700/50 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'}`}
                >
                  {editMode ? 'Edit Mode: ON' : 'Edit Mode: OFF'}
                </button>
                <button
                  onClick={() => setIsAdminDashboardOpen(true)}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-700/50 bg-slate-800 text-slate-300 px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-slate-700 hover:text-white"
                >
                  Dashboard
                </button>
              </>
            )
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center space-x-2 lg:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-300">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AdminSetup isOpen={isAdminSetupOpen} onClose={() => setIsAdminSetupOpen(false)} />
      <AdminDashboard isOpen={isAdminDashboardOpen} onClose={() => setIsAdminDashboardOpen(false)} />
    </header>
  );
}
