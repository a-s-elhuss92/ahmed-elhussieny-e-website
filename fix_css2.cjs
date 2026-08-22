const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/\.bg-slate-900\/50/g, '.bg-slate-900\\\\/50');
css = css.replace(/\.bg-slate-900\/90/g, '.bg-slate-900\\\\/90');
css = css.replace(/\.bg-slate-900\\\\\\\/50/g, '.bg-slate-900\\\\/50');
fs.writeFileSync('src/index.css', css);
