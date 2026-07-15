const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetVideo = `<video
                    ref={videoRef}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onCanPlay={() => setIsVideoLoaded(true)}
                    onPlaying={() => setIsVideoLoaded(true)}
                    className={\`w-full h-full object-cover transition-opacity duration-700 \${isVideoLoaded ? 'opacity-100' : 'opacity-0'}\`}
                  >`;

const newVideo = `<video
                    ref={videoRef}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onCanPlay={() => setIsVideoLoaded(true)}
                    onCanPlayThrough={() => setIsVideoLoaded(true)}
                    onPlaying={() => setIsVideoLoaded(true)}
                    onLoad={() => setIsVideoLoaded(true)}
                    className={\`w-full h-full object-cover transition-opacity duration-700 \${isVideoLoaded ? 'opacity-100' : 'opacity-0'}\`}
                  >`;

content = content.replace(targetVideo, newVideo);
fs.writeFileSync('src/components/Hero.tsx', content);
