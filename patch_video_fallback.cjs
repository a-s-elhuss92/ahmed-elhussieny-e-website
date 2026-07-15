const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetFallback = `                  {/* 3. Safe Visual Fallback */}
                  {(!isPlaying || !isVideoLoaded) && (
                    <img 
                      src="/profile.jpg" 
                      alt="Video Fallback Cover" 
                      className={\`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-500 \${!isPlaying ? 'opacity-100' : 'opacity-0'}\`}
                    />
                  )}`;

const replacementFallback = `                  {/* 3. Safe Visual Fallback */}
                  {(!isPlaying || !isVideoLoaded) && (
                    <div className={\`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-500 \${!isPlaying ? 'opacity-100 z-20' : 'opacity-0 -z-10'}\`}>
                      <img 
                        src="/profile.jpg" 
                        alt="Video Fallback Cover" 
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      />
                      <div className="absolute inset-0 bg-slate-950/40 pointer-events-none" />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (videoRef.current) {
                            const p = videoRef.current.play();
                            if (p !== undefined) {
                              p.then(() => setIsPlaying(true)).catch(console.error);
                            } else {
                              setIsPlaying(true);
                            }
                          } else {
                            setIsPlaying(true);
                          }
                        }}
                        className="relative z-30 flex flex-col items-center justify-center gap-3 group cursor-pointer"
                      >
                        <div className="h-20 w-20 rounded-full bg-emerald-500/90 text-slate-950 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)] group-hover:scale-110 group-hover:bg-emerald-400 transition-all duration-300">
                          <Play className="h-8 w-8 fill-current ml-1" />
                        </div>
                        <span className="text-white font-display font-bold tracking-widest uppercase text-sm drop-shadow-md">
                          {isRtl ? 'اضغط للتشغيل' : 'Click to Play'}
                        </span>
                      </button>
                    </div>
                  )}`;

content = content.replace(targetFallback, replacementFallback);
fs.writeFileSync('src/components/Hero.tsx', content);
