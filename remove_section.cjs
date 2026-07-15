const fs = require('fs');

let content = fs.readFileSync('src/components/TeachingImpact.tsx', 'utf8');

const sectionRegex = /\s*\{\/\*\s*6\.\s*Hybrid\/Online Course Tours \(Full Width\)\s*\*\/\}.*?<\/motion\.div>/s;

content = content.replace(sectionRegex, '');
content = content.replace(/\s*const \[isPlayingLMS, setIsPlayingLMS\] = useState\(false\);/, '');

fs.writeFileSync('src/components/TeachingImpact.tsx', content);
