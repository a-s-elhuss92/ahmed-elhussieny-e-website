const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

content = content.replace(/<source src="\/video4\.mp4" type="video\/mp4" \/>/g, '<source src="/video4.mp4?v=' + Date.now() + '" type="video/mp4" />');
fs.writeFileSync('src/components/Hero.tsx', content);
