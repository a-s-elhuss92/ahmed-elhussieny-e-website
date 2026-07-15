const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

content = content.replace(
  '  const { language, t, isRtl } = useLanguage();',
  '  const { language, t, isRtl } = useLanguage();\n  const [isVideoLoaded, setIsVideoLoaded] = useState(false);'
);

fs.writeFileSync('src/components/Hero.tsx', content);
