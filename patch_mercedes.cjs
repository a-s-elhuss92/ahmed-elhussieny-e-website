const fs = require('fs');
let content = fs.readFileSync('src/components/MercedesSystems.tsx', 'utf8');

content = content.replace(
  "https://www.mercedes-benz.com/content/dam/brandhub/innovation/autonomous-driving/distronic/distronic-plus-1.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/7/71/Mercedes-Benz_Distronic_Plus_screen.jpg"
);

fs.writeFileSync('src/components/MercedesSystems.tsx', content);
