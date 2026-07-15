import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const CAR_IMAGES = [
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=2070&auto=format&fit=crop", // Ferrari
  "https://images.unsplash.com/photo-1503376710356-70e698118eb8?q=80&w=2070&auto=format&fit=crop", // Classic Porsche
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop", // Sports car
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2064&auto=format&fit=crop", // BMW classic
  "https://images.unsplash.com/photo-1611821064430-0d40221e4e73?q=80&w=2070&auto=format&fit=crop", // McLaren
];

export default function BackgroundSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % CAR_IMAGES.length);
    }, 8000); // Change image every 8 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-bento-bg">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={currentIndex}
          src={CAR_IMAGES[currentIndex]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.25, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeInOut" }}
          className="absolute inset-0 object-cover mix-blend-luminosity"
          style={{ height: '100px', width: '828.778px' }}
          alt="Iconic car background"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-bento-bg/90 via-bento-bg/60 to-bento-bg/95" />
    </div>
  );
}
