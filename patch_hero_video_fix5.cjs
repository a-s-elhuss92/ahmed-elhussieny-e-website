const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetFallback = `{(!isPlaying || !isVideoLoaded) && (
                    <div className={\`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-500 \${!isPlaying ? 'opacity-100 z-20' : 'opacity-0 -z-10'}\`}>`;

const replacementFallback = `{(!isPlaying || !isVideoLoaded) && (
                    <div className={\`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-500 \${(!isPlaying || !isVideoLoaded) ? 'opacity-100 z-20' : 'opacity-0 -z-10'}\`}>`;

content = content.replace(targetFallback, replacementFallback);

fs.writeFileSync('src/components/Hero.tsx', content);
