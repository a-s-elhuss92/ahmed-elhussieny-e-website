const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetVideoStart = `<video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster="/profile.jpg"
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onCanPlay={() => setIsVideoLoaded(true)}
                    onCanPlayThrough={() => setIsVideoLoaded(true)}
                    onPlaying={() => { setIsVideoLoaded(true); setIsPlaying(true); }}
                    onPause={() => setIsPlaying(false)}
                    onLoad={() => setIsVideoLoaded(true)}
                    className={\`w-full h-full object-cover transition-opacity duration-700 \${isVideoLoaded ? 'opacity-100' : 'opacity-0'}\`}
                    onClick={() => {
                      if (isPlaying) {
                        setIsPlaying(false);
                      } else {
                        setIsPlaying(true);
                      }
                    }}
                  >
                    <source src="/video4.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>`;

const replacementVideoStart = `<video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster="/profile.jpg"
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onCanPlay={() => setIsVideoLoaded(true)}
                    onCanPlayThrough={() => setIsVideoLoaded(true)}
                    onPlaying={() => { setIsVideoLoaded(true); setIsPlaying(true); }}
                    onPause={() => setIsPlaying(false)}
                    onLoad={() => setIsVideoLoaded(true)}
                    onError={(e) => {
                      console.error("Video error:", e);
                      setIsPlaying(false);
                      setIsVideoLoaded(true); // show fallback
                    }}
                    className={\`w-full h-full object-cover transition-opacity duration-700 \${isVideoLoaded ? 'opacity-100' : 'opacity-0'}\`}
                    onClick={() => {
                      if (isPlaying) {
                        setIsPlaying(false);
                      } else {
                        setIsPlaying(true);
                      }
                    }}
                  >
                    <source src={"/video4.mp4?v=" + new Date().getTime()} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>`;

content = content.replace(targetVideoStart, replacementVideoStart);

fs.writeFileSync('src/components/Hero.tsx', content);
