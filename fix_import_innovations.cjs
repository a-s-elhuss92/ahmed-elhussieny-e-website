const fs = require('fs');
let content = fs.readFileSync('src/components/TeachingInnovations.tsx', 'utf8');

if (!content.includes("import bgImage from")) {
  content = content.replace(
    /import { useLanguage } from '\.\.\/LanguageContext';/,
    `import { useLanguage } from '../LanguageContext';\nimport bgImage from '../assets/images/academic_auto_desk_1785850950778.jpg';`
  );
}

content = content.replace(
  /<img\s+src="\.\.\/assets\/images\/academic_auto_desk_1785850950778\.jpg"/,
  `<img src={bgImage}`
);

fs.writeFileSync('src/components/TeachingInnovations.tsx', content);
