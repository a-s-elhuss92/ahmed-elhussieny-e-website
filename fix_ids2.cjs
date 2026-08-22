const fs = require('fs');
let code = fs.readFileSync('src/components/Certificates.tsx', 'utf8');

code = code.replace(/\(\'certFile_\' \+ key\)\.replace\(\/\\\\\/\\\/g, \'_\'\)/g, "('certFile_' + key).replace(/\\/\\//g, '_')");
code = code.replace(/\(\'certFile_\' \+ certName\)\.replace\(\/\\\\\/\\\/g, \'_\'\)/g, "('certFile_' + certName).replace(/\\/\\//g, '_')");

fs.writeFileSync('src/components/Certificates.tsx', code);
