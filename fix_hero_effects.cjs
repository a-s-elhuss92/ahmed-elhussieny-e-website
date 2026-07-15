const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const target = `  useEffect(() => {
    const timer = setTimeout(() => setIsVideoLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 3) {
      setIsVideoLoaded(true);
    }
  }, []);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isHoveringVideo, setIsHoveringVideo] = useState(false);

  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 3) {
      setIsVideoLoaded(true);
    }
    // Fallback: assume loaded after a few seconds if events don't fire
    const timer = setTimeout(() => {
      setIsVideoLoaded(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);`;

const replacement = `  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isHoveringVideo, setIsHoveringVideo] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      if (videoRef.current.readyState >= 3) {
        setIsVideoLoaded(true);
      }
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = isMuted;
      if (isPlaying) {
        videoRef.current.play().catch(e => console.error("Autoplay prevented", e));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isMuted, isPlaying]);

  useEffect(() => {
    const timer = setTimeout(() => setIsVideoLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);`;

content = content.replace(target, replacement);

fs.writeFileSync('src/components/Hero.tsx', content);
