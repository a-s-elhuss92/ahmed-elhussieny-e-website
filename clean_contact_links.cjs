const fs = require('fs');

function cleanFile(filePath, regex, replacement) {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(regex, replacement);
  fs.writeFileSync(filePath, content);
}

// Clean IndustrialServices.tsx
cleanFile('src/components/IndustrialServices.tsx', /<a href="#contact"[\s\S]*?<\/a>/, "");

// Clean QuickNav.tsx
let qn = fs.readFileSync('src/components/QuickNav.tsx', 'utf8');
qn = qn.replace(/\{\s*id:\s*'contact',\s*label:\s*'Contact'\s*\},/g, "");
fs.writeFileSync('src/components/QuickNav.tsx', qn);

// Clean Hero.tsx
cleanFile('src/components/Hero.tsx', /<a\s+href="#contact"[\s\S]*?<\/a>/, "");

