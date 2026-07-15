const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const target = `  useEffect(() => {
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
  }, [isMuted, isPlaying]);`;

const replacement = `  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 3) {
      setIsVideoLoaded(true);
    }
    
    video.defaultMuted = true;
    video.muted = isMuted;

    if (isPlaying && video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => {
          if (e.name !== 'AbortError') {
            console.error("Autoplay prevented", e);
            setIsPlaying(false);
          }
        });
      }
    } else if (!isPlaying && !video.paused) {
      video.pause();
    }
  }, [isMuted, isPlaying]);`;

content = content.replace(target, replacement);

fs.writeFileSync('src/components/Hero.tsx', content);
