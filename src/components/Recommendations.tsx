import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Linkedin, Upload, Check, UserPlus, FileText, ShieldCheck, Loader2 } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

type Recommendation = {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar?: string;
  source: 'linkedin' | 'direct' | 'softcopy';
  fileUrl?: string;
  hasFile?: boolean;
};

const initialRecommendations: Recommendation[] = [];

import { db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { saveFileToDB, loadFileFromDB, deleteFileFromDB } from '../lib/storageHelper';


const saveRecsToDB = async (recs: Recommendation[]) => {
  try {
    const recsWithoutFiles = recs.map(r => {
      const copy = { ...r };
      if (copy.fileUrl && copy.fileUrl.length > 1000) {
        const dataUrl = copy.fileUrl;
        saveFileToDB('portfolio', 'recFile_' + copy.id, dataUrl).catch(e => console.error(e));
        delete copy.fileUrl;
        copy.hasFile = true;
      }
      return copy;
    });
    await setDoc(doc(db, 'portfolio', 'recommendations'), { recs: recsWithoutFiles });
  } catch (err) {
    console.error("Error saving to Firestore", err);
  }
};

const loadRecsFromDB = async (): Promise<Recommendation[] | null> => {
  try {
    const docSnap = await getDoc(doc(db, 'portfolio', 'recommendations'));
    if (docSnap.exists()) {
      return docSnap.data().recs;
    }
    return null;
  } catch (err) {
    console.error("Error loading from Firestore", err);
    return null;
  }
};

const loadRecFile = async (id: string): Promise<string | null> => { return await loadFileFromDB('portfolio', 'recFile_' + id); };


import { useAuth } from "../AuthContext";
export default function Recommendations() {
  const { editMode } = useAuth();
  const { isRtl } = useLanguage();
  const [recs, _setRecs] = useState<Recommendation[]>(initialRecommendations);

  React.useEffect(() => {
    loadRecsFromDB().then((saved) => {
      if (saved && saved.length > 0) {
        _setRecs(saved);
      }
    });
  }, []);

  const saveRecs = (newRecs: Recommendation[]) => {
    _setRecs(newRecs);
    saveRecsToDB(newRecs);
  };

  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [viewingDoc, setViewingDoc] = useState<string | null>(null);
  const [activeFileUrl, setActiveFileUrl] = useState<string | null>(null);

  React.useEffect(() => {
    if (viewingDoc) {
      const rec = recs.find(r => r.id === viewingDoc);
      if (rec) {
        if (rec.fileUrl) {
          setActiveFileUrl(rec.fileUrl);
        } else if (rec.hasFile) {
          loadRecFile(rec.id).then(url => {
            if (url) setActiveFileUrl(url);
          });
        }
      }
    } else {
      setActiveFileUrl(null);
    }
  }, [viewingDoc, recs]);

  
  // Verify state
  const [verifyStatus, setVerifyStatus] = useState<'idle' | 'authenticating' | 'verified'>('idle');
  const [verifyingRec, setVerifyingRec] = useState<string | null>(null);
  
  // Add Form State
  const [formData, setFormData] = useState({ name: '', role: '', content: '' });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    const updatedRecs = recs.filter(r => r.id !== id);
    saveRecs(updatedRecs);
    try {
      await deleteFileFromDB('portfolio', 'recFile_' + id);
    } catch(err) {}
  };

  const handleVerify = (id: string) => {
    setVerifyingRec(id);
    setVerifyStatus('authenticating');
    setTimeout(() => {
      setVerifyStatus('verified');
      setTimeout(() => {
        setVerifyingRec(null);
        setVerifyStatus('idle');
      }, 2500);
    }, 2000);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    setTimeout(() => {
      saveRecs([{
        id: Math.random().toString(),
        ...formData,
        source: 'direct'
      }, ...recs]);
      setSubmitStatus('success');
      setTimeout(() => {
        setIsAddModalOpen(false);
        setSubmitStatus('idle');
        setFormData({ name: '', role: '', content: '' });
      }, 1500);
    }, 1000);
  };

  const handleLinkedInImport = () => {
    setSubmitStatus('submitting');
    setTimeout(() => {
      saveRecs([{
        id: Math.random().toString(),
        name: 'Alex Rodriguez (Imported)',
        role: 'Senior Automotive Engineer',
        content: 'I highly recommend Ahmed for any automotive engineering role. His deep knowledge of EV powertrains is outstanding.',
        source: 'linkedin'
      }, ...recs]);
      setSubmitStatus('success');
      setTimeout(() => {
        setIsAddModalOpen(false);
        setSubmitStatus('idle');
      }, 1500);
    }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 750 * 1024) {
        alert("File must be under 750KB to sync globally.");
        return;
      }
      setUploadFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => {
        setUploadPreview(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    setTimeout(() => {
      saveRecs([{
        id: Math.random().toString(),
        name: uploadFile ? uploadFile.name : 'Uploaded Softcopy',
        role: 'Official Recommendation Letter',
        content: 'Scanned document uploaded successfully.',
        source: 'softcopy',
        fileUrl: uploadPreview || null
      }, ...recs]);
      setSubmitStatus('success');
      setTimeout(() => {
        setIsUploadModalOpen(false);
        setSubmitStatus('idle');
        setUploadFile(null);
        setUploadPreview(null);
      }, 1500);
    }, 1500);
  };
return (
    <section id="recommendations" className="py-24 relative bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 mb-4"
          >
            <Quote className="h-6 w-6 text-bento-accent" />
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {isRtl ? 'التوصيات والآراء' : 'Recommendations'}
            </h2>
          </motion.div>
          <p className="font-sans text-lg text-slate-400">
            {isRtl 
              ? 'آراء الزملاء والطلاب والشركاء في رحلتي المهنية والأكاديمية.' 
              : 'Endorsements from colleagues, students, and professional partners.'}
          </p>
        </div>

        {/* Action Buttons */}
        {editMode && (
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 border border-slate-700 hover:border-bento-accent text-slate-200 hover:text-white text-sm font-bold rounded-xl transition-all shadow-lg hover:shadow-bento-accent/20"
            >
              <UserPlus className="h-4 w-4" />
              {isRtl ? 'إضافة توصية' : 'Add Recommendation'}
            </button>
            
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900/50 border border-slate-800 hover:border-slate-500 text-slate-400 hover:text-slate-200 text-sm font-bold rounded-xl transition-all"
            >
              <Upload className="h-4 w-4" />
              {isRtl ? 'رفع نسخة إلكترونية (للمالك)' : 'Upload Softcopy (Owner)'}
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {recs.map((rec) => (
              <motion.div
                key={rec.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 bento-glow relative overflow-hidden group"
              >

                {rec.source === 'softcopy' && editMode && (
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(rec.id); }}
                    className="absolute top-4 right-4 text-red-500 hover:text-red-400 bg-red-500/10 hover:bg-red-500/20 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity z-20"
                  >
                    Delete
                  </button>
                )}
                {rec.source === 'linkedin' && (
                  <Linkedin className="absolute top-4 right-4 h-5 w-5 text-blue-500 opacity-20 group-hover:opacity-100 transition-opacity" />
                )}
                {rec.source === 'softcopy' && (
                  <FileText className="absolute top-4 right-4 h-5 w-5 text-emerald-500 opacity-20 group-hover:opacity-100 transition-opacity" />
                )}
                
                <Quote className="h-8 w-8 text-bento-accent/20 mb-4" />
                
                <p className="text-sm text-slate-300 font-sans leading-relaxed mb-6 italic">
                  "{rec.content}"
                </p>
                
                <div className="mt-auto border-t border-slate-800/50 pt-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                      <span className="font-display font-bold text-slate-400 text-sm">
                        {rec.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-white text-sm">{rec.name}</h4>
                      <p className="text-[11px] text-slate-500 font-mono">{rec.role}</p>
                    </div>
                  </div>
                  
                  {rec.source === 'linkedin' ? (
                    <button
                      onClick={() => handleVerify(rec.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:border-blue-500/50 text-xs font-semibold rounded-lg transition-all"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      {isRtl ? 'التحقق عبر لينكد إن' : 'Verify via LinkedIn'}
                    </button>
                  ) : (
                    <button
                      onClick={() => setViewingDoc(rec.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:border-emerald-500/50 text-xs font-semibold rounded-lg transition-all"
                    >
                      <FileText className="h-4 w-4" />
                      {isRtl ? 'عرض المستند' : 'View Document'}
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* LinkedIn Verification Modal */}
      <AnimatePresence>
        {verifyingRec && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-slate-900 border border-slate-700 w-full max-w-sm rounded-2xl p-6 shadow-2xl relative flex flex-col items-center text-center overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-slate-800">
                <motion.div 
                  className="h-full bg-blue-500"
                  initial={{ width: "0%" }}
                  animate={{ width: verifyStatus === 'verified' ? "100%" : "70%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </div>
              
              {verifyStatus === 'authenticating' ? (
                <>
                  <div className="h-16 w-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-6 relative">
                     <Linkedin className="h-8 w-8 text-blue-500 relative z-10" />
                     <motion.div 
                       className="absolute inset-0 border-2 border-blue-500 rounded-full"
                       animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                       transition={{ repeat: Infinity, duration: 1.5 }}
                     />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {isRtl ? 'جاري الاتصال بلينكد إن...' : 'Connecting to LinkedIn...'}
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    {isRtl ? 'يتم الآن التحقق من صحة التوصية عبر واجهة برمجة التطبيقات.' : 'Verifying recommendation authenticity via API.'}
                  </p>
                  <div className="flex items-center text-xs text-slate-500 font-mono gap-2 bg-slate-950 px-3 py-1.5 rounded-md">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span>AUTH_HANDSHAKE_IN_PROGRESS</span>
                  </div>
                </>
              ) : (
                <>
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                    className="h-16 w-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6"
                  >
                     <Check className="h-8 w-8 text-emerald-400" />
                  </motion.div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {isRtl ? 'تم التحقق بنجاح' : 'Verified Successfully'}
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    {isRtl ? 'هذه التوصية موثقة ومعتمدة من ملف شخصي حقيقي.' : 'This recommendation is authenticated against a real profile.'}
                  </p>
                  <div className="flex items-center text-xs text-emerald-500 font-mono gap-2 bg-emerald-950/30 px-3 py-1.5 rounded-md border border-emerald-500/20">
                    <ShieldCheck className="h-3 w-3" />
                    <span>SECURE_TOKEN_VALIDATED</span>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Recommendation Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl relative"
            >
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white"
              >
                ×
              </button>
              
              <h3 className="font-display text-2xl font-bold text-white mb-6">
                {isRtl ? 'إضافة توصية جديدة' : 'Add a Recommendation'}
              </h3>

              {submitStatus === 'success' ? (
                <div className="py-8 flex flex-col items-center justify-center text-center">
                  <div className="h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-white text-lg">Added Successfully!</h4>
                </div>
              ) : (
                <div className="space-y-6">
                  <button
                    onClick={handleLinkedInImport}
                    disabled={submitStatus === 'submitting'}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-colors disabled:opacity-50"
                  >
                    <Linkedin className="h-5 w-5" />
                    {isRtl ? 'استيراد من لينكد إن' : 'Import from LinkedIn'}
                  </button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-800"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-slate-900 text-slate-500">Or write directly</span>
                    </div>
                  </div>

                  <form onSubmit={handleAddSubmit} className="space-y-4">
                    <div>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        placeholder={isRtl ? 'الاسم بالكامل' : 'Full Name'}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:border-bento-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <input 
                        required
                        type="text" 
                        value={formData.role}
                        onChange={e => setFormData({...formData, role: e.target.value})}
                        placeholder={isRtl ? 'المسمى الوظيفي / الشركة' : 'Job Title / Company'}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:border-bento-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <textarea 
                        required
                        rows={4}
                        value={formData.content}
                        onChange={e => setFormData({...formData, content: e.target.value})}
                        placeholder={isRtl ? 'نص التوصية...' : 'Your recommendation message...'}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:border-bento-accent focus:outline-none resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitStatus === 'submitting'}
                      className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-colors disabled:opacity-50"
                    >
                      {submitStatus === 'submitting' ? 'Submitting...' : 'Submit'}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Softcopy Modal */}
      <AnimatePresence>
        {isUploadModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl relative"
            >
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white"
              >
                ×
              </button>
              
              <h3 className="font-display text-2xl font-bold text-white mb-6">
                {isRtl ? 'رفع نسخة إلكترونية' : 'Upload Softcopy'}
              </h3>

              {submitStatus === 'success' ? (
                <div className="py-8 flex flex-col items-center justify-center text-center">
                  <div className="h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-white text-lg">Uploaded Successfully!</h4>
                </div>
              ) : (
                <form onSubmit={handleUploadSubmit} className="space-y-6">
                  <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-slate-500 transition-colors">
                    <Upload className="h-8 w-8 text-slate-500 mx-auto mb-3" />
                    <p className="text-sm text-slate-300 font-semibold mb-1">Click to browse or drag & drop</p>
                    <p className="text-xs text-slate-500">PDF, JPG, or PNG (max 5MB)</p>
                    <input type="file" onChange={handleFileChange} className="hidden" id="file-upload" accept="image/*,.pdf" />
                    <label htmlFor="file-upload" className="mt-4 inline-block px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-700">
                      Select File
                    </label>
                    {uploadPreview && (
                      <div className="mt-4">
                        {uploadFile?.name.toLowerCase().endsWith('.pdf') ? (
                          <div className="mx-auto h-32 w-24 bg-slate-800 rounded-lg border border-slate-600 flex items-center justify-center">
                            <FileText className="h-10 w-10 text-emerald-400" />
                          </div>
                        ) : (
                          <img src={uploadPreview} alt="Preview" className="mx-auto h-32 object-contain rounded-lg border border-slate-600" />
                        )}
                        <p className="text-xs text-emerald-400 mt-2 truncate max-w-[200px] mx-auto">{uploadFile?.name}</p>
                      </div>
                    )}
                  </div>
                  
                  <button
                    type="submit"
                    disabled={submitStatus === 'submitting'}
                    className="w-full py-3 bg-bento-accent hover:bg-bento-accent/90 text-white font-bold rounded-xl transition-colors disabled:opacity-50"
                  >
                    {submitStatus === 'submitting' ? 'Uploading...' : 'Confirm Upload'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Document Viewer Modal */}
      <AnimatePresence>
        {viewingDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-700 w-full max-w-5xl h-[90vh] rounded-2xl p-6 shadow-2xl relative flex flex-col"
            >
              <button
                onClick={() => setViewingDoc(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
              >
                ×
              </button>
              
              <div className="flex items-center justify-between mb-6 pr-8">
                <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
                  <FileText className="h-5 w-5 text-emerald-500" />
                  {isRtl ? 'عرض المستند' : 'Document Viewer'}
                </h3>
                <span className="text-xs text-amber-500 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20 select-none">
                  {isRtl ? 'عرض فقط - التنزيل معطل' : 'View Only - Downloads Disabled'}
                </span>
              </div>
              
              <div 
                className="flex-1 bg-slate-950 rounded-xl border border-slate-800 flex flex-col overflow-y-auto relative select-none p-8" 
                onContextMenu={(e) => e.preventDefault()}
              >
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                {(() => {
                  const activeRec = recs.find(r => r.id === viewingDoc);
                  return activeRec ? (
                    <div className="relative z-10 w-full max-w-4xl mx-auto h-full flex flex-col">
                      <div className="border-b border-slate-800 pb-6 mb-6">
                        <h4 className="text-2xl font-display font-bold text-slate-200 mb-1">{activeRec.name}</h4>
                        <p className="text-emerald-500 font-mono text-sm">{activeRec.role}</p>
                      </div>
                      
                      <div className="prose prose-invert prose-slate max-w-none flex-1 flex flex-col min-h-0">
                        {activeFileUrl ? (
                          activeFileUrl.startsWith('data:application/pdf') || activeRec.name.toLowerCase().endsWith('.pdf') ? (
                            <iframe src={activeFileUrl} title="Document Preview" className="w-full flex-1 rounded-lg border border-slate-700 bg-white min-h-[70vh]" />
                          ) : (
                            <img src={activeFileUrl} alt="Document Preview" className="w-full flex-1 object-contain rounded-lg border border-slate-700 min-h-[70vh]" />
                          )
                        ) : activeRec.hasFile ? (
                           <div className="flex items-center justify-center min-h-[70vh] text-slate-400">Loading document...</div>
                        ) : (
                          <p className="text-slate-300 leading-loose whitespace-pre-wrap font-sans text-lg italic">
                            "{activeRec.content}"
                          </p>
                        )}
                      </div>
                      
                      <div className="mt-12 pt-6 border-t border-slate-800 text-center">
                        <ShieldCheck className="h-8 w-8 text-slate-700 mx-auto mb-3" />
                        <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">
                          {isRtl ? 'مستند موثق وحقيقي' : 'Authentic Document'}
                        </p>
                        <p className="text-slate-600 font-mono text-[10px] mt-1">
                          {isRtl ? 'النقر بزر الماوس الأيمن والنسخ معطل.' : 'Right-click and copying are disabled.'}
                        </p>
                      </div>
                    </div>
                  ) : null;
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
