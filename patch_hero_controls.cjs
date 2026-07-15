const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const stateTarget = `  const [isHoveringVideo, setIsHoveringVideo] = useState(false);`;
const stateReplacement = `  const [isHoveringVideo, setIsHoveringVideo] = useState(false);\n  const [videoProgress, setVideoProgress] = useState(0);\n  const [videoDuration, setVideoDuration] = useState(0);`;

content = content.replace(stateTarget, stateReplacement);

const videoTarget = `                    onError={(e) => {
                      console.error("Video error:", e);
                      setIsPlaying(false);
                      setIsVideoLoaded(true); // show fallback
                    }}`;
const videoReplacement = `                    onError={(e) => {
                      console.error("Video error:", e);
                      setIsPlaying(false);
                      setIsVideoLoaded(true); // show fallback
                    }}
                    onTimeUpdate={() => {
                      if (videoRef.current) {
                        setVideoProgress(videoRef.current.currentTime);
                      }
                    }}
                    onLoadedMetadata={() => {
                      if (videoRef.current) {
                        setVideoDuration(videoRef.current.duration);
                      }
                    }}`;

content = content.replace(videoTarget, videoReplacement);

fs.writeFileSync('src/components/Hero.tsx', content);
