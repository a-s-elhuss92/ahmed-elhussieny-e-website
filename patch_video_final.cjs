const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetEffect = `  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 3) {
      setIsVideoLoaded(true);
    }
    
    // 1. Force muted directly on the native HTML element to bypass the React DOM bug
    video.defaultMuted = true;
    video.muted = isMuted;

    // 2. Safely trigger programmatic playback
    if (isPlaying && video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            if (error.name !== 'AbortError') {
              console.warn("Autoplay was prevented by browser policy/low-power mode:", error);
              setIsPlaying(false);
              
              // Attempt a soft-retry on any first user interaction (failsafe)
              const playOnInteraction = () => {
                video.play()
                  .then(() => {
                    setIsPlaying(true);
                    window.removeEventListener('click', playOnInteraction);
                    window.removeEventListener('touchstart', playOnInteraction);
                  })
                  .catch(() => {});
              };
              window.addEventListener('click', playOnInteraction);
              window.addEventListener('touchstart', playOnInteraction);
            }
          });
      }
    } else if (!isPlaying && !video.paused) {
      video.pause();
    }
  }, [isMuted, isPlaying]);`;

const replacementEffect = `  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 3) {
      setIsVideoLoaded(true);
    }
    
    // 1. Force muted directly on the native HTML element to bypass the React DOM bug
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.defaultMuted = true;
    video.muted = isMuted;

    // 2. Safely trigger programmatic playback
    if (isPlaying) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            if (error.name !== 'AbortError') {
              console.warn("Autoplay was prevented by browser policy/low-power mode:", error);
              setIsPlaying(false);
              
              // Attempt a soft-retry on any first user interaction (failsafe)
              const playOnInteraction = () => {
                const p = video.play();
                if (p !== undefined) {
                  p.then(() => {
                    setIsPlaying(true);
                    window.removeEventListener('click', playOnInteraction);
                    window.removeEventListener('touchstart', playOnInteraction);
                    window.removeEventListener('scroll', playOnInteraction);
                  }).catch(() => {});
                }
              };
              window.addEventListener('click', playOnInteraction, { once: true });
              window.addEventListener('touchstart', playOnInteraction, { once: true });
              window.addEventListener('scroll', playOnInteraction, { once: true });
            }
          });
      }
    } else {
      video.pause();
    }
  }, [isMuted, isPlaying]);`;

content = content.replace(targetEffect, replacementEffect);
fs.writeFileSync('src/components/Hero.tsx', content);
