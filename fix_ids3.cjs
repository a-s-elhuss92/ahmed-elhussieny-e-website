const fs = require('fs');
let code = fs.readFileSync('src/components/Certificates.tsx', 'utf8');

code = code.replace(/replace\(\/\\\\\\\/\\\/g, '_'/g, "replace(/\\\\//g, '_'");
fs.writeFileSync('src/components/Certificates.tsx', code);
