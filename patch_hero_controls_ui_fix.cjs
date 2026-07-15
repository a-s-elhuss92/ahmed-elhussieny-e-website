const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const helperStr = `const formatTime = (time: number) => {
  if (!time || isNaN(time)) return "0:00";
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60);
  return \`\${mins}:\${secs.toString().padStart(2, '0')}\`;
};

export default function Hero({ currentTrack, setTrack }: HeroProps) {`;

if (!content.includes("formatTime")) {
  content = content.replace("export default function Hero({ currentTrack, setTrack }: HeroProps) {", helperStr);
}

const overlayTarget = `                  {/* Custom Controls Overlay */}
                  <div className={\`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 \${isHoveringVideo || !isPlaying ? 'opacity-100' : 'opacity-0'}\`}>
                    <div className="flex items-center justify-between gap-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsPlaying(!isPlaying);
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
                  </div>`;

const overlayReplacement = `                  {/* Custom Controls Overlay */}
                  <div className={\`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-300 \${isHoveringVideo || !isPlaying ? 'opacity-100' : 'opacity-0'}\`}>
                    
                    {/* Progress Bar */}
                    <div 
                      className="w-full h-1.5 bg-white/20 rounded-full mb-4 cursor-pointer relative group/progress"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (videoRef.current && videoDuration) {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const pos = (e.clientX - rect.left) / rect.width;
                          videoRef.current.currentTime = pos * videoDuration;
                          setVideoProgress(pos * videoDuration);
                        }
                      }}
                    >
                      <div 
                        className={\`absolute top-0 left-0 h-full rounded-full \${
                          currentTrack === "academic" ? "bg-blue-500" :
                          currentTrack === "automotive" ? "bg-orange-500" :
                          "bg-emerald-500"
                        }\`}
                        style={{ width: \`\${videoDuration ? (videoProgress / videoDuration) * 100 : 0}%\` }}
                      />
                      <div 
                        className={\`absolute top-1/2 -translate-y-1/2 -ml-1.5 w-3 h-3 rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity \${
                          currentTrack === "academic" ? "bg-blue-400" :
                          currentTrack === "automotive" ? "bg-orange-400" :
                          "bg-emerald-400"
                        }\`}
                        style={{ left: \`\${videoDuration ? (videoProgress / videoDuration) * 100 : 0}%\` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsPlaying(!isPlaying);
                          }}
                          className={\`p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors \${
                            currentTrack === "academic" ? "hover:bg-blue-500/30 hover:text-blue-400" :
                            currentTrack === "automotive" ? "hover:bg-orange-500/30 hover:text-orange-400" :
                            "hover:bg-emerald-500/30 hover:text-emerald-400"
                          }\`}
                        >
                          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                        </button>
                        
                        <div className="text-xs font-mono text-white/80 tabular-nums select-none">
                          {formatTime(videoProgress)} / {formatTime(videoDuration)}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsMuted(!isMuted);
                          }}
                          className={\`p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors \${
                            currentTrack === "academic" ? "hover:bg-blue-500/30 hover:text-blue-400" :
                            currentTrack === "automotive" ? "hover:bg-orange-500/30 hover:text-orange-400" :
                            "hover:bg-emerald-500/30 hover:text-emerald-400"
                          }\`}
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
                          className={\`p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hidden sm:block \${
                            currentTrack === "academic" ? "hover:bg-blue-500/30 hover:text-blue-400" :
                            currentTrack === "automotive" ? "hover:bg-orange-500/30 hover:text-orange-400" :
                            "hover:bg-emerald-500/30 hover:text-emerald-400"
                          }\`}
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
                          className={\`p-2 rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors \${
                            currentTrack === "academic" ? "hover:bg-blue-500/30 hover:text-blue-400" :
                            currentTrack === "automotive" ? "hover:bg-orange-500/30 hover:text-orange-400" :
                            "hover:bg-emerald-500/30 hover:text-emerald-400"
                          }\`}
                        >
                          <Maximize className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>`;

if (content.includes("Custom Controls Overlay")) {
  content = content.replace(overlayTarget, overlayReplacement);
  fs.writeFileSync('src/components/Hero.tsx', content);
  console.log("Patched successfully");
} else {
  console.log("Could not find Custom Controls Overlay");
}
