const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const targetEffect = `  useEffect(() => {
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

const replacementEffect = `  useEffect(() => {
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

content = content.replace(targetEffect, replacementEffect);

// Add preload="auto" to the video element
const targetVideoStart = `<video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/profile.jpg"`;

const replacementVideoStart = `<video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster="/profile.jpg"`;

content = content.replace(targetVideoStart, replacementVideoStart);

// Add fallback image after </video>
const targetVideoEnd = `                    <source src="/video4.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>`;

const replacementVideoEnd = `                    <source src="/video4.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* 3. Safe Visual Fallback */}
                  {(!isPlaying || !isVideoLoaded) && (
                    <img 
                      src="/profile.jpg" 
                      alt="Video Fallback Cover" 
                      className={\`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-500 \${!isPlaying ? 'opacity-100' : 'opacity-0'}\`}
                    />
                  )}`;

content = content.replace(targetVideoEnd, replacementVideoEnd);

fs.writeFileSync('src/components/Hero.tsx', content);
