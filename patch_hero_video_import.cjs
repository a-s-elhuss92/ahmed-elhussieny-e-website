const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const importTarget = `import { useLanguage } from "../LanguageContext";`;
const importReplacement = `import { useLanguage } from "../LanguageContext";\nimport videoSrc from "../assets/video4.mp4";`;

content = content.replace(importTarget, importReplacement);

const videoTarget = `<source src="/video4.mp4?v=20260715" type="video/mp4" />`;
const videoReplacement = `<source src={videoSrc} type="video/mp4" />`;

content = content.replace(videoTarget, videoReplacement);

fs.writeFileSync('src/components/Hero.tsx', content);
