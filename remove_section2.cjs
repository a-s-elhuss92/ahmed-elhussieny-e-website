const fs = require('fs');

let content = fs.readFileSync('src/components/IndustryPipeline.tsx', 'utf8');

const sectionRegex = /\s*\{\/\*\s*3\.\s*Alumni Workplace Map \(Full Width\)\s*\*\/\}.*?<\/motion\.div>/s;

content = content.replace(sectionRegex, '');

fs.writeFileSync('src/components/IndustryPipeline.tsx', content);
