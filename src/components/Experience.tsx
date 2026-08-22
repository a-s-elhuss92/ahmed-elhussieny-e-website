import React, { useState, useEffect, useMemo } from 'react';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';
import { useContent } from '../ContentContext';
import { Track, CVExperience } from '../types';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { saveFileToDB, loadFileFromDB, deleteFileFromDB } from '../lib/storageHelper';
import { Upload, FileText, Briefcase, GraduationCap, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExperienceProps {
  currentTrack: Track;
  searchQuery?: string;
}

export default function Experience({ currentTrack, searchQuery = '' }: ExperienceProps) {
  const { data: portfolioData } = useContent();
  const { isRtl } = useLanguage();
  const { editMode } = useAuth();
  const [uploadedCerts, setUploadedCerts] = useState<any[]>([]);
  const experiences = portfolioData.experiences;
  const educationItems = portfolioData.education;

  useEffect(() => {
    const fetchFromFirestore = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'portfolio', 'experience_certs'));
        if (docSnap.exists()) {
          const certs = docSnap.data().certs || [];
          
          // load actual files dynamically if they were moved
          const loadedCerts = await Promise.all(certs.map(async (c: any, i: number) => {
             if (c.hasFile) {
                const fileUrl = await loadFileFromDB('portfolio', 'expCert_' + c.id);
                if (fileUrl) return { ...c, url: fileUrl };
             }
             return c;
          }));
          setUploadedCerts(loadedCerts);
        }
      } catch (err) {
        console.error("Error loading experience certs", err);
      }
    };
    fetchFromFirestore();
  }, []);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      if (file.size > 5 * 1024 * 1024) {
        alert("PDF must be under 5MB to sync globally.");
        return;
      }
      const reader = new FileReader();
      reader.onload = async (ev) => {
        const dataUrl = ev.target?.result as string;
        const newId = 'exp_' + Date.now();
        const newCert = {
          id: newId,
          name: file.name,
          url: dataUrl,
          hasFile: true,
          isPdf: true,
          body: isRtl ? "مستند مرفوع" : "Uploaded Document",
          year: new Date().getFullYear().toString(),
        };
        const newCerts = [...uploadedCerts, newCert];
        setUploadedCerts(newCerts);
        try {
          await saveFileToDB('portfolio', 'expCert_' + newId, dataUrl);
          
          const metaCerts = newCerts.map(c => {
             const copy = { ...c };
             delete copy.url;
             return copy;
          });
          await setDoc(doc(db, 'portfolio', 'experience_certs'), { certs: metaCerts }, { merge: true });
        } catch (err) {
          console.error("Error saving PDF", err);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteCert = async (idxToDelete: number) => {
    if (!window.confirm(isRtl ? "هل أنت متأكد من حذف هذا الملف؟" : "Are you sure you want to delete this file?")) return;
    const certToDel = uploadedCerts[idxToDelete];
    const newCerts = uploadedCerts.filter((_, idx) => idx !== idxToDelete);
    setUploadedCerts(newCerts);
    try {
      if (certToDel.id) {
         await deleteFileFromDB('portfolio', 'expCert_' + certToDel.id);
      }
      const metaCerts = newCerts.map(c => ({ ...c, url: '' }));
      await setDoc(doc(db, 'portfolio', 'experience_certs'), { certs: metaCerts }, { merge: true });
    } catch (err) {
      console.error("Error deleting PDF", err);
    }
  };


  const filteredExperiences = useMemo(() => {
    return experiences.filter(exp => {
      if (currentTrack !== 'all' && exp.track !== currentTrack && exp.track !== 'hybrid') return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchStr = `${exp.role} ${exp.organization} ${exp.location}`.toLowerCase();
        if (!searchStr.includes(query)) return false;
      }
      return true;
    });
  }, [experiences, currentTrack, searchQuery]);

  return (
    <section id="experience" className="py-24 bg-slate-950 text-slate-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-12 text-white flex items-center gap-3">
          <Briefcase className="h-8 w-8 text-blue-400" />
          {isRtl ? "الخبرات" : "Experience"}
        </h2>

        <div className="space-y-8">
          {filteredExperiences.map((exp, idx) => (
            <motion.div key={exp.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-slate-900 rounded-xl p-6 border border-slate-800">
              <h3 className="text-xl font-bold text-white">{exp.role}</h3>
              <p className="text-blue-400 font-medium">{exp.organization}</p>
              <p className="text-sm text-slate-500 mb-4">{exp.period} | {exp.location}</p>
              <ul className="list-disc list-inside space-y-2 text-sm text-slate-400">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <h2 className="text-3xl font-bold mt-20 mb-12 text-white flex items-center gap-3">
          <GraduationCap className="h-8 w-8 text-emerald-400" />
          {isRtl ? "التعليم" : "Education"}
        </h2>

        <div className="space-y-8">
          {educationItems.map((edu, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-slate-900 rounded-xl p-6 border border-slate-800">
              <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
              <p className="text-emerald-400 font-medium">{edu.institution}</p>
              <p className="text-sm text-slate-500 mb-4">{edu.period}</p>
              <p className="text-sm text-slate-400">{edu.notes}</p>
            </motion.div>
          ))}
        </div>

        {/* Custom Uploaded Documents */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
            <FileText className="h-8 w-8 text-amber-400" />
            {isRtl ? "مستندات أخرى" : "Other Documents"}
          </h2>
          
          {editMode && (
            <div className="mb-8">
              <label className="inline-flex items-center gap-2 cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg transition-colors border border-slate-700">
                <Upload className="h-5 w-5" />
                <span>{isRtl ? "رفع ملف PDF" : "Upload PDF"}</span>
                <input type="file" accept="application/pdf" className="hidden" onChange={handleUpload} />
              </label>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {uploadedCerts.map((cert, idx) => (
              <div key={idx} className="relative bg-slate-900 rounded-xl p-4 border border-slate-800 flex flex-col items-center">
                <FileText className="h-12 w-12 text-red-400 mb-4" />
                <h4 className="font-bold text-center text-white mb-2">{cert.name}</h4>
                <a href={cert.url} target="_blank" rel="noreferrer" className="text-blue-400 text-sm hover:underline mt-auto">
                  {isRtl ? "عرض الملف" : "View File"}
                </a>
                {editMode && (
                  <button
                    onClick={() => handleDeleteCert(idx)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                    title={isRtl ? "حذف الملف" : "Delete File"}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
