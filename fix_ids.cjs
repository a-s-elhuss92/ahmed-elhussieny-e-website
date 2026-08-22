const fs = require('fs');
let code = fs.readFileSync('src/components/Certificates.tsx', 'utf8');

// Replace 'certFile_' + key with 'certFile_' + key.replace(/\//g, '_')
code = code.replace(/'certFile_' \+ key/g, "('certFile_' + key).replace(/\\\\//g, '_')");
code = code.replace(/'certFile_' \+ certName/g, "('certFile_' + certName).replace(/\\\\//g, '_')");

fs.writeFileSync('src/components/Certificates.tsx', code);
