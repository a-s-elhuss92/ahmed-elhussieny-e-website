const fs = require('fs');
let content = fs.readFileSync('src/components/Recommendations.tsx', 'utf8');

// 1. Remove initialRecommendations
content = content.replace(
  /const initialRecommendations: Recommendation\[\] = \[\s*\{[\s\S]*?\}\s*\];/m,
  'const initialRecommendations: Recommendation[] = [];'
);

// 2. Add viewingDoc state
content = content.replace(
  "  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);",
  "  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);\n  const [viewingDoc, setViewingDoc] = useState<string | null>(null);"
);

// 3. Update the button inside the card
const cardButtonRegex = /<button\s*onClick=\{\(\) => handleVerify\(rec\.id\)\}[\s\S]*?<\/button>/m;

const replacementButton = `{rec.source === 'linkedin' ? (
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
                  )}`;

content = content.replace(cardButtonRegex, replacementButton);

// 4. Add the viewing modal at the end before </section>
const modalMarkup = `      {/* Document Viewer Modal */}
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
      </AnimatePresence>
    </section>`;

content = content.replace("    </section>", modalMarkup);

fs.writeFileSync('src/components/Recommendations.tsx', content);
