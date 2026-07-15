/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioData } from '../data';
import { MediaItem } from '../types';
import { 
  Camera, Eye, Layers, ZoomIn, Info, X, MapPin, Target, Settings
} from 'lucide-react';
import EditableImage from './EditableImage';

export default function MediaGallery() {
  const mediaItems = portfolioData.mediaGallery;
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

  // Derive unique categories dynamically
  const categories = useMemo(() => {
    const cats = new Set(mediaItems.map(item => item.category));
    return ['all', ...Array.from(cats)];
  }, [mediaItems]);

  // Filter items
  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return mediaItems;
    return mediaItems.filter(item => item.category === activeCategory);
  }, [mediaItems, activeCategory]);

  return (
    <section id="media" className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 scroll-mt-12 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Career Photo & Research Gallery
          </h2>
          <p className="mt-4 font-sans text-lg text-slate-400">
            A visual archive of applied mechatronics: active vehicle prototyping, lab tests, international robotics competitions, and vocational coaching milestones.
          </p>
        </div>

        {/* Categories Tabs Filter */}
        <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-800/60 max-w-2xl mx-auto mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold font-display transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-bento-accent text-slate-950 font-bold shadow-md shadow-bento-accent/15'
                  : 'bg-transparent text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              {cat === 'all' ? 'Show All' : cat}
            </button>
          ))}
        </div>

        {/* Media Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.08 }}
                onClick={() => setSelectedItem(item)}
                className="group relative aspect-square rounded-2xl border border-slate-800 bg-slate-900/40 overflow-hidden cursor-pointer hover:border-bento-accent/40 hover:bg-slate-900/60 transition-all duration-300 bento-glow"
              >
                {/* Media Image */}
                <EditableImage
                  uniqueId={`media-${item.id}`}
                  src={item.imagePath}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Overlay with Metadata */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Visual Accent Hover Details */}
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <span className="self-start font-mono text-[9px] font-bold tracking-wider text-bento-accent uppercase bg-slate-950/80 border border-slate-800/60 px-2 py-0.5 rounded-full">
                    {item.category}
                  </span>

                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-sm text-white group-hover:text-bento-accent transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-sans leading-relaxed line-clamp-2">
                      {item.caption}
                    </p>
                    <span className="inline-flex items-center text-[10px] font-mono text-bento-accent font-bold pt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ZoomIn className="h-3 w-3 mr-1" /> Inspect Event
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox / Details Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-950 border border-slate-800 rounded-2xl max-w-3xl w-full overflow-hidden flex flex-col md:flex-row shadow-2xl"
            >
              {/* Left Side: Large Image Preview */}
              <div className="relative aspect-video md:aspect-auto md:w-3/5 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 flex items-center justify-center">
                <EditableImage
                  uniqueId={`media-${selectedItem.id}`}
                  src={selectedItem.imagePath}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 left-4 h-8 w-8 rounded-full bg-slate-950/80 border border-slate-800/80 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer md:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Right Side: Detailed Story description */}
              <div className="p-6 md:w-2/5 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[9px] font-bold tracking-wider text-bento-accent uppercase bg-slate-900/60 border border-slate-800 px-2 py-0.5 rounded">
                      {selectedItem.category}
                    </span>
                    <button
                      onClick={() => setSelectedItem(null)}
                      className="hidden md:flex h-7 w-7 rounded-full bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-850 transition-colors cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg text-white leading-snug">
                      {selectedItem.title}
                    </h3>
                    <p className="font-sans text-xs text-slate-300 leading-relaxed">
                      {selectedItem.caption}
                    </p>
                  </div>
                </div>

                {/* Additional contextual engineering metadata block */}
                <div className="pt-4 border-t border-slate-900 space-y-2.5 text-[10px] font-mono text-slate-400">
                  <span className="flex items-center">
                    <Target className="h-3.5 w-3.5 text-bento-accent mr-2 shrink-0" />
                    <span>Focus: Applied Student Pedagogy</span>
                  </span>
                  <span className="flex items-center">
                    <Settings className="h-3.5 w-3.5 text-slate-500 mr-2 shrink-0" />
                    <span>Validation: Physical Field Prototypes</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
