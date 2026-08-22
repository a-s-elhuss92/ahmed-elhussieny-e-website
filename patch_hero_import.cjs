const fs = require('fs');
let code = fs.readFileSync('src/components/Hero.tsx', 'utf8');

code = code.replace("import video4Url from '../assets/video4.mp4';", "");
code = code.replace("src={video4Url}", "src=\"/video4.mp4\"");

fs.writeFileSync('src/components/Hero.tsx', code);
