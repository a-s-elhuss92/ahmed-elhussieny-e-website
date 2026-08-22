/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from "react";
import { useAuth } from "../AuthContext";
import { db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { saveFileToDB, loadFileFromDB, deleteFileFromDB } from '../lib/storageHelper';
import { motion, AnimatePresence } from "motion/react";
import { useContent } from "../ContentContext";
import { CertificationItem } from "../types";
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  Search,
  GraduationCap,
  Settings,
  Cpu,
  Layers,
  HelpCircle,
  X,
  Eye,
  ChevronRight,
  ChevronLeft,
  Trash2,
} from "lucide-react";

// IndexedDB utility for persisting custom files
const DB_NAME = "PortfolioCertsDB";
const STORE_NAME = "cert_files";

export default function Certificates() {
  const { data: portfolioData } = useContent();
  const { editMode } = useAuth();
  const certifications = portfolioData.certifications;
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(
    null,
  );
  const [customFiles, setCustomFiles] = useState<
    Record<string, { url: string; type: string }>
  >({});

  // Drag to scroll logic
  const scrollRef = React.useRef<{ [key: string]: HTMLDivElement | null }>({});
  const isDown = React.useRef(false);
  const startX = React.useRef(0);
  const scrollLeft = React.useRef(0);

  const handleMouseDown = (e: React.MouseEvent, id: string) => {
    const slider = scrollRef.current[id];
    if (!slider) return;
    isDown.current = true;
    slider.classList.add("cursor-grabbing");
    slider.classList.remove("scroll-smooth", "snap-x", "snap-mandatory");
    startX.current = e.pageX - slider.offsetLeft;
    scrollLeft.current = slider.scrollLeft;
  };

  const handleMouseLeave = (id: string) => {
    isDown.current = false;
    const slider = scrollRef.current[id];
    if (!slider) return;
    slider.classList.remove("cursor-grabbing");
    slider.classList.add("scroll-smooth", "snap-x", "snap-mandatory");
  };

  const handleMouseUp = (id: string) => {
    isDown.current = false;
    const slider = scrollRef.current[id];
    if (!slider) return;
    slider.classList.remove("cursor-grabbing");
    slider.classList.add("scroll-smooth", "snap-x", "snap-mandatory");
  };

  const handleMouseMove = (e: React.MouseEvent, id: string) => {
    if (!isDown.current) return;
    e.preventDefault();
    const slider = scrollRef.current[id];
    if (!slider) return;
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX.current) * 2;
    slider.scrollLeft = scrollLeft.current - walk;
  };

  useEffect(() => {
    const fetchFromFirestore = async () => {
      try {
        const docRef = doc(db, 'portfolio', 'certificates');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const files = docSnap.data().files || {};
          const loadedFiles: Record<string, { url: string, type: string }> = {};
          
          for (const key in files) {
             const f = files[key];
             if (f.hasFile) {
                const fileUrl = await loadFileFromDB('portfolio', ('certFile_' + key).replaceAll('/', '_'));
                if (fileUrl) loadedFiles[key] = { url: fileUrl, type: f.type };
             } else {
                loadedFiles[key] = f;
             }
          }
          setCustomFiles(loadedFiles);
        }
      } catch (e) {
        console.error("Error loading from Firestore", e);
      }
    };
    fetchFromFirestore();
  }, []);

  const handleFileUpload = (certName: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File must be under 5MB to sync globally.");
        return;
      }
      const reader = new FileReader();
      reader.onload = async (ev) => {
        const dataUrl = ev.target?.result as string;
        const newFiles = {
          ...customFiles,
          [certName]: { url: dataUrl, type: file.type },
        };
        setCustomFiles(newFiles);
        try {
          const safeKey = certName.replaceAll('/', '_');
          await saveFileToDB('portfolio', 'certFile_' + safeKey, dataUrl);
          
          const filesMeta = {};
          for (const k in newFiles) {
             filesMeta[k] = { hasFile: true, type: newFiles[k].type };
          }
          await setDoc(doc(db, 'portfolio', 'certificates'), { files: filesMeta }, { merge: true });
        } catch (err) {
          console.error("Error saving to Firestore", err);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteCustomFile = async (certName: string) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;
    const newFiles = { ...customFiles };
    delete newFiles[certName];
    setCustomFiles(newFiles);
    try {
      const safeKey = certName.replaceAll('/', '_');
      await deleteFileFromDB('portfolio', 'certFile_' + safeKey);
      await setDoc(doc(db, 'portfolio', 'certificates'), { customFiles: newFiles }, { merge: true });
    } catch (err) {
      console.error("Error deleting file", err);
    }
  };


  const tabs = [
    { id: "all", label: "All", icon: Layers },
    { id: "academic", label: "Academic Degrees", icon: GraduationCap },
    { id: "other_degrees", label: "Other Certifications", icon: Award },
    { id: "mercedes", label: "Mercedes-Benz Certified", icon: Award },
    { id: "industrial", label: "Industrial & Project Management", icon: Settings },
  ];

  // Helper matching items to categories based on body text
  const getCategory = (cert: CertificationItem): string => {
    const body = cert.body.toLowerCase();
    const name = cert.name.toLowerCase();
    if (name.includes("ph.d") || name.includes("m.sc") || name.includes("b.sc")) {
      return "academic";
    }
    if (body.includes("mercedes") || body.includes("daimler")) {
      return "mercedes";
    }
    if (body.includes("linkedin") || body.includes("pmi") || body.includes("oil & gas") || body.includes("management") || body.includes("ogs") || body.includes("nait")) {
      return "industrial";
    }
    return "other_degrees";
  };

  // Filter & Search Logic
  const filteredCertifications = useMemo(() => {
    return certifications.filter((cert) => {
      // Tab category filter
      if (activeTab !== "all") {
        const cat = getCategory(cert);
        if (cat !== activeTab) return false;
      }

      // Search query filter
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesName = cert.name.toLowerCase().includes(query);
        const matchesBody = cert.body.toLowerCase().includes(query);
        const matchesDesc = cert.desc.toLowerCase().includes(query);
        const matchesYear = cert.year.includes(query);
        return matchesName || matchesBody || matchesDesc || matchesYear;
      }
      return true;
    });
  }, [certifications, activeTab, searchQuery]);

  // Grouping and Sorting Logic
  const groupedFilteredCertifications = useMemo(() => {
    const groups: Record<string, CertificationItem[]> = {};
    filteredCertifications.forEach((cert) => {
      const cat = getCategory(cert);
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(cert);
    });

    // Sort each group descending by year and then alphabetically by name
    Object.keys(groups).forEach((key) => {
      groups[key].sort((a, b) => {
        const yearDiff = b.year.localeCompare(a.year);
        if (yearDiff !== 0) return yearDiff;
        return a.name.localeCompare(b.name);
      });
    });

    return groups;
  }, [filteredCertifications]);

  // Visual Styling configuration per category
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case "mercedes":
        return {
          icon: Award,
          iconColor: "text-orange-400",
          badgeColor: "bg-orange-950/40 text-orange-400 border-orange-900/40",
          glowColor: "group-hover:border-orange-800/60",
        };
      case "academic":
        return {
          icon: GraduationCap,
          iconColor: "text-blue-400",
          badgeColor: "bg-blue-950/40 text-blue-400 border-blue-900/40",
          glowColor: "group-hover:border-blue-800/60",
        };
      case "industrial":
        return {
          icon: Settings,
          iconColor: "text-emerald-400",
          badgeColor: "bg-emerald-950/40 text-emerald-400 border-emerald-900/40",
          glowColor: "group-hover:border-emerald-800/60",
        };
      case "other_degrees":
        return {
          icon: Award,
          iconColor: "text-purple-400",
          badgeColor: "bg-purple-950/40 text-purple-400 border-purple-900/40",
          glowColor: "group-hover:border-purple-800/60",
        };
      default:
        return {
          icon: Cpu,
          iconColor: "text-yellow-400",
          badgeColor: "bg-yellow-950/40 text-yellow-400 border-yellow-900/40",
          glowColor: "group-hover:border-yellow-800/60",
        };
    }
  };

  return (
    <section
      id="certificates"
      className="relative py-20 sm:py-32 bg-slate-950 border-y border-slate-800/60 overflow-hidden scroll-mt-12"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-bento-accent/10 rounded-full blur-[100px] mix-blend-screen opacity-70" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-indigo-500/10 rounded-full blur-[120px] mix-blend-screen opacity-50" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-slate-900 border border-slate-800 shadow-sm">
            <Award className="h-4 w-4 text-bento-accent mr-2" />
            <span className="text-xs font-mono font-medium text-slate-300 tracking-wider uppercase">
              Verified Achievements
            </span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Professional{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-bento-accent to-indigo-400">
              Credentials
            </span>
          </h2>
          <p className="mt-6 font-sans text-lg text-slate-400 leading-relaxed">
            A comprehensive, verified catalog of academic STEM completions,
            certified industrial training, and proprietary Daimler Mercedes-Benz
            diagnostics training.
          </p>
        </div>

        {/* Filters Controls - Tabs & Instant Search */}
        <div className="space-y-6 mb-12">
          {/* Search Box */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search certificates by name, topic, or keyword..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900/50 pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus-ring focus:border-bento-accent transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500 hover:text-white transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-800/60 max-w-4xl mx-auto">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;

              // Compute dynamic count for each tab
              const count = certifications.filter(
                (c) => tab.id === "all" || getCategory(c) === tab.id,
              ).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                  }}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold font-display transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-bento-accent text-slate-950 font-bold shadow-lg shadow-bento-accent/15"
                      : "bg-transparent text-slate-400 hover:text-white hover:bg-slate-800/40"
                  }`}
                >
                  <TabIcon className="h-3.5 w-3.5" />
                  <span className="whitespace-nowrap">{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-medium ${
                      isActive
                        ? "bg-slate-950/20 text-slate-950"
                        : "bg-slate-950 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Info Bar */}
        <div className="flex justify-between items-center max-w-5xl mx-auto mb-6 text-xs text-slate-500 font-mono">
          <span>
            Found {filteredCertifications.length} verified credentials
          </span>
          {searchQuery && (
            <button
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="text-bento-accent hover:underline cursor-pointer"
            >
              Reset search constraints
            </button>
          )}
        </div>

        {/* Certificates Grid */}
        <AnimatePresence mode="popLayout">
          {filteredCertifications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center py-20 border border-dashed border-slate-800 rounded-2xl max-w-md mx-auto"
            >
              <HelpCircle className="h-10 w-10 text-slate-600 mx-auto mb-3" />
              <h3 className="font-display font-bold text-base text-white">
                No credentials match your query
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Try searching for alternate keywords, or toggle a different
                category focus tab from the panel above.
              </p>
            </motion.div>
          ) : (
            <motion.div layout className="space-y-16 max-w-7xl mx-auto">
              {tabs
                .filter(
                  (tab) =>
                    tab.id !== "all" &&
                    groupedFilteredCertifications[tab.id]?.length > 0,
                )
                .map((tab, groupIndex) => {
                  const certs = groupedFilteredCertifications[tab.id];
                  const styles = getCategoryStyles(tab.id);
                  const CategoryIcon = styles.icon;

                  return (
                    <motion.div
                      layout
                      key={tab.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
                      className="space-y-6 relative group/section"
                    >
                      <div className="flex items-center justify-between px-1">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2.5 rounded-xl bg-slate-900 border border-slate-800 shadow-inner ${styles.iconColor}`}
                          >
                            <CategoryIcon className="h-5 w-5" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-display font-bold text-white">
                            {tab.label}
                          </h3>
                          <span className="text-[10px] md:text-xs font-mono text-slate-500 bg-slate-900 px-2.5 py-1 rounded-full border border-slate-800 shadow-sm ml-2 hidden sm:inline-block">
                            {certs.length}{" "}
                            {certs.length === 1 ? "Credential" : "Credentials"}
                          </span>
                        </div>

                        {/* Scroll Controls */}
                        {certs.length > 2 && (
                          <div className="flex items-center gap-2 opacity-0 group-hover/section:opacity-100 transition-opacity duration-300">
                            <button
                              onClick={() => {
                                const el = document.getElementById(
                                  `scroll-${tab.id}`,
                                );
                                if (el)
                                  el.scrollBy({
                                    left: -400,
                                    behavior: "smooth",
                                  });
                              }}
                              className="p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all"
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => {
                                const el = document.getElementById(
                                  `scroll-${tab.id}`,
                                );
                                if (el)
                                  el.scrollBy({
                                    left: 400,
                                    behavior: "smooth",
                                  });
                              }}
                              className="p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </div>

                      <div
                        id={`scroll-${tab.id}`}
                        ref={(el) => { scrollRef.current[tab.id] = el; }}
                        onMouseDown={(e) => handleMouseDown(e, tab.id)}
                        onMouseLeave={() => handleMouseLeave(tab.id)}
                        onMouseUp={() => handleMouseUp(tab.id)}
                        onMouseMove={(e) => handleMouseMove(e, tab.id)}
                        className="flex overflow-x-auto gap-6 snap-x snap-mandatory pb-8 pt-2 px-1 scroll-smooth [&::-webkit-scrollbar]:hidden"
                        style={{
                          scrollbarWidth: "none",
                          msOverflowStyle: "none",
                        }}
                      >
                        {certs.map((cert, index) => {
                          return (
                            <motion.div
                              key={cert.name}
                              layout
                              initial={{ opacity: 0, scale: 0.95, x: 50 }}
                              whileInView={{ opacity: 1, scale: 1, x: 0 }}
                              viewport={{ once: true, margin: "-60px" }}
                              exit={{ opacity: 0, scale: 0.95, x: -50 }}
                              transition={{
                                duration: 0.4,
                                delay: index * 0.05,
                              }}
                              className={`shrink-0 w-[85vw] sm:w-[360px] md:w-[400px] snap-start group relative rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 flex flex-col justify-between hover:bg-slate-800/80 hover:shadow-2xl hover:shadow-bento-accent/5 hover:-translate-y-1 transition-all duration-500 backdrop-blur-md ${styles.glowColor}`}
                            >
                              <div className="space-y-6">
                                {/* Top Header Row */}
                                <div className="flex justify-between items-start gap-4">
                                  <div
                                    className={`h-14 w-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform duration-500`}
                                  >
                                    <CategoryIcon
                                      className={`h-7 w-7 ${styles.iconColor}`}
                                    />
                                  </div>
                                  <span className="font-mono text-[11px] text-slate-400 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-full shadow-sm">
                                    {cert.year}
                                  </span>
                                </div>

                                {/* Content Section */}
                                <div className="space-y-2.5">
                                  <h3 className="font-display font-bold text-lg text-slate-100 leading-snug group-hover:text-white transition-colors">
                                    {cert.name}
                                  </h3>
                                  <span className="text-[13px] font-semibold text-slate-400 block tracking-wide">
                                    {cert.body}
                                  </span>
                                  <p className="font-sans text-sm text-slate-500 leading-relaxed pt-3 line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                                    {cert.desc}
                                  </p>
                                </div>
                              </div>

                              {/* Footer Credentials Tags */}
                              <div className="mt-8 pt-5 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                                <div className="flex items-center gap-4">
                                  <span className="flex items-center text-slate-400 bg-slate-950 px-2.5 py-1.5 rounded-full border border-slate-800">
                                    <ShieldCheck className="h-4 w-4 text-emerald-500 mr-1.5 shrink-0" />
                                    Verified
                                  </span>
                                  <div className="relative group/btn">
                                    <button
                                      onClick={() => setPreviewCert(cert)}
                                      className="flex items-center text-bento-accent hover:text-white transition-colors bg-bento-accent/10 hover:bg-bento-accent/20 px-3 py-1.5 rounded-full"
                                    >
                                      <Eye className="h-4 w-4 mr-1.5 shrink-0" />
                                      Preview
                                    </button>

                                    {(customFiles[cert.name] ||
                                      cert.imagePath) && (
                                      <div className="absolute bottom-[calc(100%+0.5rem)] left-1/2 -translate-x-1/2 w-64 rounded-xl border border-slate-700 bg-slate-900 shadow-2xl opacity-0 scale-95 group-hover/btn:opacity-100 group-hover/btn:scale-100 transition-all duration-300 pointer-events-none z-50 origin-bottom hidden sm:block">
                                        <div className="p-1.5 bg-slate-800 rounded-xl">
                                          {customFiles[cert.name]?.type ===
                                            "application/pdf" ||
                                          cert.imagePath?.endsWith(".pdf") ? (
                                            <iframe
                                              src={`${customFiles[cert.name]?.url || cert.imagePath}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                                              className="w-full h-40 bg-white rounded-lg border border-slate-700 pointer-events-none"
                                              title={cert.name}
                                            />
                                          ) : (
                                            <img
                                              src={
                                                customFiles[cert.name]?.url ||
                                                cert.imagePath
                                              }
                                              alt={cert.name}
                                              className="w-full h-auto object-cover rounded-lg border border-slate-700"
                                            />
                                          )}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <span
                                  className={`px-3 py-1.5 rounded-full border uppercase text-[10px] font-bold tracking-wider hidden sm:block ${styles.badgeColor}`}
                                >
                                  {tab.label}
                                </span>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Certificate Preview Modal */}
        <AnimatePresence>
          {previewCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setPreviewCert(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
              >
                <div className="flex justify-between items-center p-4 border-b border-slate-800 bg-slate-900/50">
                  <h3 className="font-display font-bold text-white text-lg">
                    {previewCert.name}
                  </h3>
                  <button
                    onClick={() => setPreviewCert(null)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div
                  className="flex-1 overflow-auto p-4 flex items-center justify-center bg-slate-950"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <div className="relative w-full flex justify-center">
                    {customFiles[previewCert.name] || previewCert.imagePath ? (
                      customFiles[previewCert.name]?.type ===
                        "application/pdf" ||
                      previewCert.imagePath?.endsWith(".pdf") ? (
                        <iframe
                          src={`${customFiles[previewCert.name]?.url || previewCert.imagePath}#toolbar=0`}
                          className="w-full max-w-4xl h-[70vh] rounded shadow-lg border border-slate-800 bg-white"
                          title={previewCert.name}
                        />
                      ) : (
                        <div className="relative pointer-events-none select-none max-w-full">
                          <img
                            src={
                              customFiles[previewCert.name]?.url ||
                              previewCert.imagePath
                            }
                            alt={previewCert.name}
                            className="max-w-full max-h-[70vh] object-contain rounded shadow-lg border border-slate-800 pointer-events-none select-none"
                            draggable={false}
                          />
                          <div className="absolute inset-0 bg-transparent" />
                        </div>
                      )
                    ) : (
                      <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/50 text-slate-500 max-w-md w-full">
                        <Award className="h-16 w-16 mb-4 text-slate-700" />
                        <p className="font-mono text-sm">
                          Certificate file not available
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex items-center justify-between">
                  <div className="text-xs text-slate-400 font-mono">
                    Preview Only - Download Restricted
                  </div>
                  {editMode && (
                  <div className="flex items-center gap-4">
                    {customFiles[previewCert.name] && (
                      <button
                        onClick={() => handleDeleteCustomFile(previewCert.name)}
                        className="flex items-center text-xs font-mono text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="h-4 w-4 mr-1" /> Delete Upload
                      </button>
                    )}
                    <label className="cursor-pointer flex items-center text-xs font-mono text-bento-accent hover:text-white transition-colors">
                      <span>Upload File (Owner)</span>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        className="hidden"
                        onChange={(e) => handleFileUpload(previewCert.name, e)}
                      />
                    </label>
                  </div>
                )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
