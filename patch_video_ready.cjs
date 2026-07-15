const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

if (!content.includes('useEffect(() => {\n    const timer = setTimeout(() => setIsVideoLoaded(true), 1500);')) {
  content = content.replace(
    '  const [isVideoLoaded, setIsVideoLoaded] = useState(false);',
    `  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVideoLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 3) {
      setIsVideoLoaded(true);
    }
  }, []);`
  );
  fs.writeFileSync('src/components/Hero.tsx', content);
}
