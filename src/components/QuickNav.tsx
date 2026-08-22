import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';

const SECTIONS = [
  { id: 'about', label: 'Overview' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Industrial Services' },
  { id: 'skills', label: 'Skills & Competencies' },
  { id: 'lab', label: 'Interactive Lab' },
  { id: 'mercedes-systems', label: 'Mercedes-Benz Deep Dive' },
  { id: 'teaching', label: 'Teaching Philosophy' },
  { id: 'innovations', label: 'Teaching Innovations' },
  { id: 'projects', label: 'Projects' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'courses', label: 'Online Courses' },
  { id: 'taught-courses', label: 'Academic Taught Courses' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'recommendations', label: 'Recommendations' },
  
];

export default function QuickNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const section = document.getElementById(SECTIONS[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80, // Account for header
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed top-24 right-6 z-40 p-3 rounded-full bg-slate-900/80 backdrop-blur-sm border border-slate-700 text-slate-300 shadow-lg hover:bg-slate-800 transition-colors ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Open Navigation"
      >
        <Menu className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 max-w-full bg-slate-950 border-l border-slate-800 z-50 p-6 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-display text-xl font-bold text-white">Quick Nav</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                {SECTIONS.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeSection === section.id
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 border border-transparent'
                    }`}
                  >
                    <span className="text-sm font-medium">{section.label}</span>
                    {activeSection === section.id && (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
