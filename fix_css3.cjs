const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

// The class name in HTML is "bg-slate-900/50"
// In CSS file, it should be written as ".bg-slate-900\\/50" so that the css parser sees \/
// Wait, if it's currently \\/, it means a literal backslash then slash.
css = css.replace(/\.bg-slate-900\\\\\/50/g, '.bg-slate-900\\\\/50');
css = css.replace(/\.bg-slate-900\\\\\/90/g, '.bg-slate-900\\\\/90');
css = css.replace(/\.bg-slate-950\\\\\/80/g, '.bg-slate-950\\\\/80');
css = css.replace(/\.bg-slate-900\\\/35/g, '.bg-slate-900\\\\/35');

fs.writeFileSync('src/index.css', css);
