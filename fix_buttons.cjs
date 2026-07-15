const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const buttonTarget = `                        onClick={(e) => {
                          e.stopPropagation();
                          if (videoRef.current) {
                            if (isPlaying) videoRef.current.pause();
                            else videoRef.current.play();
                          }
                        }}`;

const buttonReplacement = `                        onClick={(e) => {
                          e.stopPropagation();
                          setIsPlaying(!isPlaying);
                        }}`;

content = content.replace(buttonTarget, buttonReplacement);

fs.writeFileSync('src/components/Hero.tsx', content);
