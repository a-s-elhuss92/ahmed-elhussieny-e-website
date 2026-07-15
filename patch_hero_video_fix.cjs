const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetVideo = `<video
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    onCanPlay={() => setIsVideoLoaded(true)}
                    className={\`w-full h-full object-cover transition-opacity duration-700 \${isVideoLoaded ? 'opacity-100' : 'opacity-0'}\`}
                  >`;

const newVideo = `<video
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onCanPlay={() => setIsVideoLoaded(true)}
                    onPlaying={() => setIsVideoLoaded(true)}
                    className={\`w-full h-full object-cover transition-opacity duration-700 \${isVideoLoaded ? 'opacity-100' : 'opacity-0'}\`}
                    ref={(el) => {
                      if (el && el.readyState >= 3) {
                        setIsVideoLoaded(true);
                      }
                    }}
                  >`;

content = content.replace(targetVideo, newVideo);
fs.writeFileSync('src/components/Hero.tsx', content);
