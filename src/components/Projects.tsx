import React, { useState, useEffect, useMemo } from 'react';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';
import { useContent } from '../ContentContext';
import { Track } from '../types';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { saveFileToDB, loadFileFromDB, deleteFileFromDB } from '../lib/storageHelper';
import { Cpu, Upload, Wrench, ShieldCheck, ChevronRight, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectsProps {
  currentTrack: Track;
  searchQuery?: string;
}

export default function Projects({ currentTrack, searchQuery = '' }: ProjectsProps) {
  const { data: portfolioData } = useContent();
  const { isRtl } = useLanguage();
  const { editMode } = useAuth();
  const [uploadedPdfs, setUploadedPdfs] = useState<Record<string, string>>({});
  const projects = portfolioData.projects;

  useEffect(() => {
    const fetchFromFirestore = async () => {
      try {
        const newPdfs: Record<string, string> = {};
        for (const p of projects) {
          const fileUrl = await loadFileFromDB('portfolio', 'projPdf_' + p.id);
          if (fileUrl) newPdfs[p.id] = fileUrl;
        }
        
        // Backwards compatibility
        const docSnap = await getDoc(doc(db, 'portfolio', 'projects'));
        if (docSnap.exists()) {
          const old = docSnap.data().pdfs || {};
          for (const k in old) {
             if (!newPdfs[k]) newPdfs[k] = old[k];
          }
        }
        
        setUploadedPdfs(newPdfs);
      } catch (err) {
        console.error("Error loading project PDFs", err);
      }
    };
    fetchFromFirestore();
  }, []);

  
  const handleDeletePdf = async (projId: string) => {
    if (!window.confirm(isRtl ? "هل أنت متأكد من حذف هذا الملف؟" : "Are you sure you want to delete this file?")) return;
    const newPdfs = { ...uploadedPdfs };
    delete newPdfs[projId];
    setUploadedPdfs(newPdfs);
    try {
      await deleteFileFromDB('portfolio', 'projPdf_' + projId);
    } catch (err) {
      console.error("Error deleting PDF", err);
    }
  };

  const filteredProjects = useMemo(() => {
    return projects.filter(proj => {
      if (currentTrack !== 'all' && proj.category !== currentTrack && proj.category !== 'hybrid') return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchStr = `${proj.title} ${proj.description}`.toLowerCase();
        if (!searchStr.includes(query)) return false;
      }
      return true;
    });
  }, [projects, currentTrack, searchQuery]);

  return (
    <section id="projects" className="py-24 bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-12 text-white text-center">
          {isRtl ? "المشاريع" : "Projects"}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((proj, idx) => (
            <motion.div key={proj.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-slate-950 rounded-xl p-6 border border-slate-800 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-4">
                {proj.iconName === 'Cpu' ? <Cpu className="h-6 w-6 text-purple-400" /> : <Wrench className="h-6 w-6 text-amber-400" />}
                <h3 className="text-xl font-bold text-white">{proj.title}</h3>
              </div>
              <p className="text-slate-400 mb-6 flex-grow">{proj.longDescription || proj.description}</p>
              
              <div className="mb-6 flex flex-wrap gap-2">
                {proj.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {editMode && (
                <div className="mb-4 pt-4 border-t border-slate-800">
                  <label className="inline-flex items-center gap-2 cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg text-sm transition-colors border border-slate-700">
                    <Upload className="h-4 w-4" />
                    <span>{isRtl ? "إرفاق ملف PDF" : "Attach PDF"}</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file && file.type === "application/pdf") {
                          if (file.size > 5 * 1024 * 1024) {
      alert("PDF must be under 5MB to sync globally.");
      return;
    }
                          const reader = new FileReader();
                          reader.onload = async (ev) => {
                            const dataUrl = ev.target?.result as string;
                            const newPdfs = { ...uploadedPdfs, [proj.id]: dataUrl };
                            setUploadedPdfs(newPdfs);
                            try {
                              await saveFileToDB('portfolio', 'projPdf_' + proj.id, dataUrl);
                            } catch (err) {
                              console.error("Error saving PDF", err);
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                </div>
              )}

              {uploadedPdfs[proj.id] && (
                <div className="mt-4 border border-slate-700 rounded overflow-hidden relative">
                  <iframe src={uploadedPdfs[proj.id]} className="w-full h-64" title="PDF Preview" />
                  {editMode && (
                    <button
                      onClick={() => handleDeletePdf(proj.id)}
                      className="absolute top-2 right-2 p-1.5 bg-slate-900 border border-slate-800 text-red-400 hover:text-red-300 hover:bg-slate-800 rounded-lg transition-colors z-10"
                      title={isRtl ? "حذف الملف" : "Delete File"}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
