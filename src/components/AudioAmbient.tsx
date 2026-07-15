import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Settings2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../LanguageContext";

const SOUNDS = [
  { id: "engine", label: "Idling Engine", labelAr: "محرك في وضع الخمول" },
  { id: "shop", label: "Shop Tools", labelAr: "أدوات الورشة" },
  { id: "hum", label: "Ambient Hum", labelAr: "أزيز محيطي" },
];

export default function AudioAmbient() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.3);
  const { isRtl } = useLanguage();

  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const soundRefs = useRef<any[]>([]);

  const stopSound = () => {
    soundRefs.current.forEach((node) => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {}
    });
    soundRefs.current = [];
    setActiveSound(null);
  };

  const playSound = (type: string) => {
    stopSound();

    try {
      const AudioContext =
        window.AudioContext || (window as any).webkitAudioContext;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext();
      }

      const ctx = audioContextRef.current;

      // Resume context if suspended
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const mainGain = ctx.createGain();
      mainGain.gain.value = volume;
      mainGain.connect(ctx.destination);
      gainNodeRef.current = mainGain;

      if (type === "engine") {
        // Low rumble for engine
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.value = 40;

        const lfo = ctx.createOscillator();
        lfo.type = "sine";
        lfo.frequency.value = 12;

        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 15;

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 120;

        osc.connect(filter);
        filter.connect(mainGain);

        osc.start();
        lfo.start();

        soundRefs.current = [osc, lfo, filter, lfoGain];
      } else if (type === "shop") {
        // High frequency intermittent noise for shop tools
        const osc = ctx.createOscillator();
        osc.type = "square";
        osc.frequency.value = 800;

        const lfo = ctx.createOscillator();
        lfo.type = "square";
        lfo.frequency.value = 0.5; // pulses

        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 400;

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 1000;

        osc.connect(filter);
        filter.connect(mainGain);

        osc.start();
        lfo.start();

        soundRefs.current = [osc, lfo, filter, lfoGain];
      } else if (type === "hum") {
        // Brown noise
        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = output[i];
          output[i] *= 3.5;
        }
        const noiseSource = ctx.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        noiseSource.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 200;

        noiseSource.connect(filter);
        filter.connect(mainGain);
        noiseSource.start();

        soundRefs.current = [noiseSource, filter];
      }

      setActiveSound(type);
    } catch (err) {
      console.error("Audio playback failed", err);
    }
  };

  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume;
    }
  }, [volume]);

  useEffect(() => {
    return () => {
      stopSound();
      if (
        audioContextRef.current &&
        audioContextRef.current.state !== "closed"
      ) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-16 left-0 mb-2 bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl w-64 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
              <h4 className="text-sm font-semibold text-slate-300 font-display flex items-center gap-2">
                <Volume2 className="h-4 w-4 text-bento-accent" />
                {isRtl ? "صوتيات الورشة" : "Workshop Ambient"}
              </h4>
              <button
                onClick={() => {
                  stopSound();
                  setIsOpen(false);
                }}
                className="text-slate-500 hover:text-white transition-colors"
                title={isRtl ? "إغلاق الصوت" : "Stop & Close"}
              >
                <VolumeX className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 mb-4">
              {SOUNDS.map((sound) => (
                <button
                  key={sound.id}
                  onClick={() =>
                    activeSound === sound.id ? stopSound() : playSound(sound.id)
                  }
                  className={`w-full text-left px-3 py-2 rounded text-xs transition-colors ${
                    activeSound === sound.id
                      ? "bg-bento-accent/20 text-bento-accent font-bold border border-bento-accent/30"
                      : "bg-slate-950/50 text-slate-400 hover:bg-slate-800 hover:text-slate-300 border border-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{isRtl ? sound.labelAr : sound.label}</span>
                    {activeSound === sound.id && (
                      <span className="flex h-2 items-center gap-0.5">
                        <span className="h-1.5 w-1 bg-bento-accent rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-1 bg-bento-accent rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="h-1.5 w-1 bg-bento-accent rounded-full animate-bounce"></span>
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-slate-400">
              <Volume2 className="h-4 w-4 shrink-0 text-slate-500" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-bento-accent"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-3 rounded-full border shadow-lg transition-all duration-300 ${
          activeSound
            ? "bg-bento-accent border-bento-accent text-slate-950 shadow-bento-accent/20"
            : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white"
        }`}
        title={isRtl ? "إعدادات الصوت" : "Audio Settings"}
      >
        {activeSound ? (
          <Volume2 className="h-5 w-5" />
        ) : (
          <Settings2 className="h-5 w-5" />
        )}
      </button>
    </div>
  );
}
