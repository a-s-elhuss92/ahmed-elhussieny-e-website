const fs = require('fs');

const files = [
  'src/components/Projects.tsx',
  'src/components/Certificates.tsx',
  'src/components/Experience.tsx',
  'src/components/EditableImage.tsx',
  'src/components/Recommendations.tsx'
];

files.forEach(f => {
  let code = fs.readFileSync(f, 'utf8');
  code = code.replace(/1024 \* 1024/g, "750 * 1024");
  code = code.replace(/1MB/g, "750KB");
  fs.writeFileSync(f, code);
});
