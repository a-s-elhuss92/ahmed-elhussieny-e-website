const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetVideo = `<video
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
                  >`;

content = content.replace(targetVideo, newVideo);

const targetImport = 'import React, { useState } from "react";';
const newImport = 'import React, { useState, useRef, useEffect } from "react";';
content = content.replace(targetImport, newImport);

fs.writeFileSync('src/components/Hero.tsx', content);
