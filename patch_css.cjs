const fs = require('fs');
let content = fs.readFileSync('src/index.css', 'utf8');
content = content.replace(
  "@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');",
  "@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Kalam:wght@400;700&display=swap');"
);
content = content.replace(
  '--font-mono: "JetBrains Mono", monospace;',
  '--font-mono: "JetBrains Mono", monospace;\n  --font-marker: "Kalam", cursive;'
);
fs.writeFileSync('src/index.css', content);
