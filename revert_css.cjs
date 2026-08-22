const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

// The new fonts were Cormorant Garamond and Inter. The old fonts were Cairo, Inter, Space Grotesk, JetBrains Mono, Kalam.
// Replace the @import url
css = css.replace(/@import url\('https:\/\/fonts\.googleapis\.com[^']+'\);/, "@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Kalam:wght@400;700&display=swap');");

// Replace fonts in @theme
css = css.replace(/--font-sans: [^\n]+;/, '--font-sans: "Cairo", "Inter", ui-sans-serif, system-ui, sans-serif;');
css = css.replace(/--font-display: [^\n]+;/, '--font-display: "Cairo", "Space Grotesk", sans-serif;');
css = css.replace(/--font-mono: [^\n]+;/, '--font-mono: "JetBrains Mono", monospace;');

// Now truncate everything starting from `:root {`
const rootIndex = css.indexOf(':root {');
if (rootIndex !== -1) {
  css = css.substring(0, rootIndex);
}

const btnIndex = css.indexOf('.btn {');
if (btnIndex !== -1) {
  css = css.substring(0, btnIndex);
}

fs.writeFileSync('src/index.css', css.trim() + '\n');
