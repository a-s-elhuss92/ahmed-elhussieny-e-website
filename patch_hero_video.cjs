const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

// 1. Import new icons
content = content.replace(
  '  Award,\n} from "lucide-react";',
  '  Award,\n  Play,\n  Pause,\n  Volume2,\n  VolumeX,\n  Maximize,\n  PictureInPicture,\n} from "lucide-react";'
);

// 2. Add state for video controls
const targetState = '  const [isVideoLoaded, setIsVideoLoaded] = useState(false);\n  const videoRef = useRef<HTMLVideoElement>(null);';
const newState = `  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isHoveringVideo, setIsHoveringVideo] = useState(false);`;
content = content.replace(targetState, newState);

// 3. Replace video markup
const targetVideoStart = '<div className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black/50 max-w-xs md:max-w-sm aspect-[9/16] bg-slate-950 relative group transition-transform duration-500 hover:scale-[1.02]">';
const targetVideoEnd = '                  {/* Inner ring for clean edges */}\n                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl"></div>\n                </div>';
const targetRegex = /<div className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black\/50 max-w-xs md:max-w-sm aspect-\[9\/16\] bg-slate-950 relative group transition-transform duration-500 hover:scale-\[1\.02\]">[\s\S]*?{.*?Inner ring for clean edges.*?}[\s\S]*?<\/div>/;

const replacementVideo = `<div 
                  ref={containerRef}
                  className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black/50 max-w-xs md:max-w-sm aspect-[9/16] bg-slate-950 relative group transition-transform duration-500 hover:scale-[1.02]"
                  onMouseEnter={() => setIsHoveringVideo(true)}
                  onMouseLeave={() => setIsHoveringVideo(false)}
                >
                  {!isVideoLoaded && (
                    <div className="absolute inset-0 bg-slate-900 overflow-hidden flex items-center justify-center z-10">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                      <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-emerald-500 animate-spin" />
                    </div>
                  )}
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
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
                    <source src="/video4.mp4?v=1783602284627" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Custom Controls Overlay */}
                  <div className={\`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 \${isHoveringVideo || !isPlaying ? 'opacity-100' : 'opacity-0'}\`}>
                    <div className="flex items-center justify-between gap-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (videoRef.current) {
                            if (isPlaying) videoRef.current.pause();
                            else videoRef.current.play();
                          }
                        }}
                        className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors"
                      >
                        {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                      </button>
                      
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsMuted(!isMuted);
                          }}
                          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors"
                        >
                          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </button>
                        
                        <button 
                          onClick={async (e) => {
                            e.stopPropagation();
                            try {
                              if (document.pictureInPictureElement) {
                                await document.exitPictureInPicture();
                              } else if (videoRef.current && document.pictureInPictureEnabled) {
                                await videoRef.current.requestPictureInPicture();
                              }
                            } catch (error) {
                              console.error("PiP failed", error);
                            }
                          }}
                          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors hidden sm:block"
                        >
                          <PictureInPicture className="w-4 h-4" />
                        </button>

                        <button 
                          onClick={async (e) => {
                            e.stopPropagation();
                            try {
                              if (document.fullscreenElement) {
                                await document.exitFullscreen();
                              } else if (containerRef.current) {
                                await containerRef.current.requestFullscreen();
                              }
                            } catch (error) {
                              console.error("Fullscreen failed", error);
                            }
                          }}
                          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors"
                        >
                          <Maximize className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Inner ring for clean edges */}
                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl z-20"></div>
                </div>`;

content = content.replace(targetRegex, replacementVideo);
fs.writeFileSync('src/components/Hero.tsx', content);
