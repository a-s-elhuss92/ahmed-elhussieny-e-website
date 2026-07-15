const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetStart = `<div 
                  ref={containerRef}
                  className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black/50 max-w-xs md:max-w-sm aspect-[9/16] bg-slate-950 relative group transition-transform duration-500 hover:scale-[1.02]"
                  onMouseEnter={() => setIsHoveringVideo(true)}
                  onMouseLeave={() => setIsHoveringVideo(false)}
                >`;

const replacementStart = `<motion.div 
                  ref={containerRef as any}
                  className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black/50 max-w-xs md:max-w-sm aspect-[9/16] bg-slate-950 relative group cursor-pointer"
                  onMouseEnter={() => setIsHoveringVideo(true)}
                  onMouseLeave={() => setIsHoveringVideo(false)}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >`;

content = content.replace(targetStart, replacementStart);

const targetEnd = `                  {/* Inner ring for clean edges */}
                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl z-20"></div>
                </div>`;

const replacementEnd = `                  {/* Inner ring for clean edges */}
                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl z-20"></div>
                </motion.div>`;

content = content.replace(targetEnd, replacementEnd);

content = content.replace(/<source src="\/video4\.mp4[^"]*" type="video\/mp4" \/>/, '<source src="/video4.mp4?v=' + Date.now() + '" type="video/mp4" />');

fs.writeFileSync('src/components/Hero.tsx', content);
