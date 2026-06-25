import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasParticles } from '../components/CanvasParticles';
import { Sparkles } from 'lucide-react';

interface IntroductionProps {
  onStart: () => void;
}

const INTRO_TEXTS = [
  "In the quiet spaces between heartbeats...",
  "There lies a forgotten garden, spun from starlight and memories.",
  "But the garden has fallen cold. It has lost its brightest, most beautiful flower.",
  "Will you help restore its magic?"
];

export const Introduction: React.FC<IntroductionProps> = ({ onStart }) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (currentLine < INTRO_TEXTS.length - 1) {
      const timer = setTimeout(() => {
        setCurrentLine((prev) => prev + 1);
      }, 4500); // 4.5 seconds per line
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setShowButton(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentLine]);

  return (
    <div className="relative w-full min-h-screen overflow-y-auto flex flex-col items-center justify-center bg-black py-8 px-6 text-center select-none z-20">
      {/* Drifting petals backdrop */}
      <CanvasParticles mode="petals" densityModifier={0.8} />

      {/* Narrative Text */}
      <div className="w-full max-w-2xl min-h-[160px] flex items-center justify-center relative z-20">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentLine}
            initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
            transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1.0] }}
            className="font-cinzel text-base sm:text-xl md:text-2xl text-gold-light/90 leading-relaxed font-light tracking-wide text-shadow-gold px-4"
          >
            {INTRO_TEXTS[currentLine]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Sparkly Call-To-Action Button */}
      <div className="h-20 mt-8 flex items-center justify-center relative z-20">
        <AnimatePresence>
          {showButton && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 1.2 }}
              onClick={onStart}
              className="px-8 py-3.5 rounded-full glassmorphism text-gold font-cinzel text-sm md:text-base font-semibold tracking-widest uppercase hover:text-gold-light transition-all duration-300 border border-gold/30 hover:border-gold-light/60 hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] flex items-center gap-2 group cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-gold group-hover:rotate-12 transition-transform duration-300" />
              Enter the Garden
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
