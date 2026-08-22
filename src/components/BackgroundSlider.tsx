import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import bgImage from '../assets/images/academic_auto_desk_1785850950778.jpg';

export default function BackgroundSlider() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-bento-bg">
      <AnimatePresence mode="popLayout">
        <motion.img
          key="academic"
          src={bgImage}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.4, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeInOut" }}
          className="absolute inset-0 object-cover w-full h-full "
          alt="Academic Engineering Desk Background"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-bento-bg/90 via-bento-bg/50 to-bento-bg/95 pointer-events-none" />
    </div>
  );
}
