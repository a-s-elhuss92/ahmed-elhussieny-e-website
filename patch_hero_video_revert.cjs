const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const importTarget = `import { useLanguage } from "../LanguageContext";\nimport videoSrc from "../assets/video4.mp4";`;
const importReplacement = `import { useLanguage } from "../LanguageContext";`;

content = content.replace(importTarget, importReplacement);

const stateTarget = `  const [isVideoLoaded, setIsVideoLoaded] = useState(false);`;
const stateReplacement = `  const [isVideoLoaded, setIsVideoLoaded] = useState(false);\n  const [videoUrl] = useState(() => \`/video4.mp4?v=\${Date.now()}\`);`;

content = content.replace(stateTarget, stateReplacement);

const videoTarget = `<source src={videoSrc} type="video/mp4" />`;
const videoReplacement = `<source src={videoUrl} type="video/mp4" />`;

content = content.replace(videoTarget, videoReplacement);

fs.writeFileSync('src/components/Hero.tsx', content);
