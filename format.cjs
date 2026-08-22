const fs = require('fs');
let content = fs.readFileSync('src/components/Competitions.tsx', 'utf8');
fs.writeFileSync('src/components/Competitions.tsx', content);
