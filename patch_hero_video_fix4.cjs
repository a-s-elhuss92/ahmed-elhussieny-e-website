const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetVideoStart = `<source src={"/video4.mp4?v=" + new Date().getTime()} type="video/mp4" />`;
const replacementVideoStart = `<source src="/video4.mp4?v=20260715" type="video/mp4" />`;

content = content.replace(targetVideoStart, replacementVideoStart);

fs.writeFileSync('src/components/Hero.tsx', content);
