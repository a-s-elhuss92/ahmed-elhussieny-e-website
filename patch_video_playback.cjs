const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const target = `  const [isMuted, setIsMuted] = useState(true);
  const [isHoveringVideo, setIsHoveringVideo] = useState(false);

  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 3) {
      setIsVideoLoaded(true);
    }
  }, []);`;

const replacement = `  const [isMuted, setIsMuted] = useState(true);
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
  }, [isMuted, isPlaying]);`;

content = content.replace(target, replacement);

const targetVideo = `<video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    poster="/profile.jpg"
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onCanPlay={() => setIsVideoLoaded(true)}
                    onCanPlayThrough={() => setIsVideoLoaded(true)}
                    onPlaying={() => { setIsVideoLoaded(true); setIsPlaying(true); }}
                    onPause={() => setIsPlaying(false)}
                    onLoad={() => setIsVideoLoaded(true)}
                    className={\`w-full h-full object-cover transition-opacity duration-700 \${isVideoLoaded ? 'opacity-100' : 'opacity-0'}\`}
                    onClick={() => {
                      if (videoRef.current) {
                        if (isPlaying) videoRef.current.pause();
                        else videoRef.current.play();
                      }
                    }}
                  >
                    <source src="/video4.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>`;

const replacementVideo = `<video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/profile.jpg"
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onCanPlay={() => setIsVideoLoaded(true)}
                    onCanPlayThrough={() => setIsVideoLoaded(true)}
                    onPlaying={() => { setIsVideoLoaded(true); setIsPlaying(true); }}
                    onPause={() => setIsPlaying(false)}
                    onLoad={() => setIsVideoLoaded(true)}
                    className={\`w-full h-full object-cover transition-opacity duration-700 \${isVideoLoaded ? 'opacity-100' : 'opacity-0'}\`}
                    onClick={() => {
                      if (isPlaying) {
                        setIsPlaying(false);
                      } else {
                        setIsPlaying(true);
                      }
                    }}
                  >
                    <source src="/video4.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>`;

content = content.replace(targetVideo, replacementVideo);
fs.writeFileSync('src/components/Hero.tsx', content);
