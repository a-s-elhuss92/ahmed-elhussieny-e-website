const fs = require('fs');
let content = fs.readFileSync('src/components/TeachingImpact.tsx', 'utf8');

content = content.replace(/\s*MonitorPlay,/, '');
content = content.replace(/\s*Play,/, '');

fs.writeFileSync('src/components/TeachingImpact.tsx', content);
