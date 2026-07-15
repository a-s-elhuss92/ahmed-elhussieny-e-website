const fs = require('fs');
let content = fs.readFileSync('src/components/Recommendations.tsx', 'utf8');

const target = `      {/* Document Viewer Modal */}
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
              className="bg-slate-900 border border-slate-700 w-full max-w-2xl h-[80vh] rounded-2xl p-6 shadow-2xl relative flex flex-col"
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
                className="flex-1 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden relative select-none" 
                onContextMenu={(e) => e.preventDefault()}
              >
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="text-center z-10 p-8">
                  <FileText className="h-16 w-16 text-slate-700 mx-auto mb-4" />
                  <p className="text-slate-400 font-mono text-sm mb-2">
                    {isRtl ? '[ محتوى المستند آمن من التنزيل ]' : '[ Document content is secured from downloading ]'}
                  </p>
                  <p className="text-slate-600 font-mono text-xs">
                    {isRtl ? 'النقر بزر الماوس الأيمن معطل.' : 'Right-click is disabled.'}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>`;

const replacement = `      {/* Document Viewer Modal */}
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
              className="bg-slate-900 border border-slate-700 w-full max-w-2xl h-[80vh] rounded-2xl p-6 shadow-2xl relative flex flex-col"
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
                    <div className="relative z-10 w-full max-w-lg mx-auto">
                      <div className="border-b border-slate-800 pb-6 mb-6">
                        <h4 className="text-2xl font-display font-bold text-slate-200 mb-1">{activeRec.name}</h4>
                        <p className="text-emerald-500 font-mono text-sm">{activeRec.role}</p>
                      </div>
                      
                      <div className="prose prose-invert prose-slate max-w-none">
                        <p className="text-slate-300 leading-loose whitespace-pre-wrap font-sans text-lg italic">
                          "{activeRec.content}"
                        </p>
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
      </AnimatePresence>`;

content = content.replace(target, replacement);

fs.writeFileSync('src/components/Recommendations.tsx', content);
