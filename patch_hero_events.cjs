const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetWrapperStart = `                <div
                  className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black/50 max-w-2xl aspect-video bg-slate-950 relative group cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
                  onMouseEnter={(e) => {
                    const vid = e.currentTarget.querySelector("video");
                    if (vid) {
                      vid.muted = false;
                      vid.play().catch(() => console.warn("Autoplay blocked"));
                    }
                  }}
                  onMouseLeave={(e) => {
                    const vid = e.currentTarget.querySelector("video");
                    if (vid) {
                      vid.pause();
                    }
                  }}
                  onClick={(e) => {
                    const vid = e.currentTarget.querySelector("video");
                    if (vid) {
                      vid.muted = false;
                      if (vid.paused) {
                        vid
                          .play()
                          .catch(() => console.warn("Autoplay blocked"));
                      } else {
                        vid.pause();
                      }
                    }
                  }}
                >`;

const replacementWrapperStart = `                <div className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black/50 max-w-2xl aspect-video bg-slate-950 relative group transition-transform duration-500 hover:scale-[1.02]">`;

content = content.replace(targetWrapperStart, replacementWrapperStart);
fs.writeFileSync('src/components/Hero.tsx', content);
