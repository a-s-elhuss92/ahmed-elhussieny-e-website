const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

// Replace the source URL to remove query parameters which might break range requests in some browsers
content = content.replace(/<source src="\/video4\.mp4\?v=[0-9]+" type="video\/mp4" \/>/g, '<source src="/video4.mp4" type="video/mp4" />');

fs.writeFileSync('src/components/Hero.tsx', content);
