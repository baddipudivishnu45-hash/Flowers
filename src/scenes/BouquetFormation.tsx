import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasParticles } from '../components/CanvasParticles';
import { FlowerSVG } from '../components/FlowerSVG';
import type { FlowerType } from '../components/FlowerSVG';

interface BouquetFormationProps {
  onComplete: () => void;
}

export const BouquetFormation: React.FC<BouquetFormationProps> = ({
  onComplete,
}) => {
  const [phase, setPhase] = useState<'swirling' | 'flash' | 'complete'>('swirling');

  useEffect(() => {
    // 1. Swirl for 4.2 seconds
    const swirlTimer = setTimeout(() => {
      setPhase('flash');
    }, 4200);

    // 2. Flash for 0.6 seconds, then complete
    const flashTimer = setTimeout(() => {
      setPhase('complete');
    }, 4800);

    // 3. Complete and proceed after showing the bouquet for 3 seconds
    const proceedTimer = setTimeout(() => {
      onComplete();
    }, 8000);

    return () => {
      clearTimeout(swirlTimer);
      clearTimeout(flashTimer);
      clearTimeout(proceedTimer);
    };
  }, [onComplete]);

  // Swirl animations positions
  const flowerOrder: FlowerType[] = ['rose', 'tulip', 'lily', 'daisy', 'orchid', 'lavender', 'sunflower'];

  return (
    <div className="relative w-full min-h-screen overflow-y-auto bg-black flex flex-col items-center justify-center py-8 px-4 select-none z-20">
      {/* Background starlight */}
      <CanvasParticles mode="stars" densityModifier={1.2} />

      {/* Cinematic Overlays */}
      <AnimatePresence>
        {phase === 'swirling' && (
          <motion.div
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            {/* Spinning/swirling container */}
            <motion.div
              animate={{ rotate: 720 }}
              transition={{ duration: 4.2, ease: 'easeIn' }}
              className="relative w-72 h-72 flex items-center justify-center"
            >
              {flowerOrder.map((type, idx) => {
                const angle = (idx * 360) / flowerOrder.length;
                const radians = (angle * Math.PI) / 180;

                // Animate individual flowers spiraling inward
                return (
                  <motion.div
                    key={`swirl-${type}`}
                    className="absolute w-14 h-14"
                    animate={{
                      // Spiraling coordinates pulling into the center (0,0)
                      x: [Math.cos(radians) * 150, Math.cos(radians) * 0],
                      y: [Math.sin(radians) * 150, Math.sin(radians) * 0],
                      scale: [1, 0.4],
                      opacity: [1, 0.8, 0],
                    }}
                    transition={{
                      duration: 4.2,
                      ease: 'easeIn',
                    }}
                  >
                    <FlowerSVG type={type} animateGlow={true} />
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Glowing magic core in the center */}
            <motion.div
              animate={{
                scale: [1, 2.5],
                opacity: [0.3, 0.9],
              }}
              transition={{ duration: 4.2, ease: 'easeIn' }}
              className="absolute w-10 h-10 rounded-full bg-gold/30 blur-md border border-gold-light/40"
            />
          </motion.div>
        )}

        {/* Cinematic flash overlay when flowers merge */}
        {phase === 'flash' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-white z-40 flex items-center justify-center mix-blend-screen"
          >
            <div className="w-96 h-96 rounded-full bg-gold-light blur-3xl filter brightness-200" />
          </motion.div>
        )}

        {/* Complete Phase: Beautiful unified bouquet appears */}
        {phase === 'complete' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-8"
          >
            {/* The Assembled Bouquet container with gold ribbon */}
            <div className="relative w-80 h-80 flex items-center justify-center scale-75 sm:scale-95 md:scale-100 transition-transform origin-center">
              {/* Backlight glow */}
              <div className="absolute w-48 h-48 rounded-full bg-gold/15 blur-3xl animate-pulse" />
              
              {/* Composite SVG Layout representing the full bouquet */}
              <div className="relative w-64 h-64 flex items-center justify-center">
                {/* We layer flowers creatively to form a dense gorgeous bouquet */}
                <div className="absolute w-20 h-20 -top-6 left-20 z-20">
                  <FlowerSVG type="rose" animateGlow />
                </div>
                <div className="absolute w-16 h-16 top-6 left-8 z-10 rotate-12">
                  <FlowerSVG type="tulip" />
                </div>
                <div className="absolute w-18 h-18 top-6 right-8 z-10 -rotate-12">
                  <FlowerSVG type="lily" />
                </div>
                <div className="absolute w-16 h-16 top-16 left-4 z-10 -rotate-45">
                  <FlowerSVG type="daisy" />
                </div>
                <div className="absolute w-16 h-16 top-16 right-4 z-10 rotate-45">
                  <FlowerSVG type="orchid" />
                </div>
                <div className="absolute w-16 h-16 top-20 left-16 z-20 rotate-15">
                  <FlowerSVG type="lavender" />
                </div>
                <div className="absolute w-18 h-18 top-20 right-16 z-20 -rotate-15">
                  <FlowerSVG type="sunflower" />
                </div>

                {/* Elegant Ribbon wrapping the stems at the bottom */}
                <svg viewBox="0 0 100 100" className="absolute w-full h-full bottom-0 left-0 pointer-events-none z-30">
                  <defs>
                    <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fff" />
                      <stop offset="50%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#8b6c16" />
                    </linearGradient>
                  </defs>
                  {/* Stem bouquet bundle */}
                  <path d="M 45,72 L 40,95 M 50,72 L 50,97 M 55,72 L 60,95" stroke="#31572c" strokeWidth="4.5" strokeLinecap="round" />
                  
                  {/* Tied ribbon knot and bows */}
                  <path d="M 50,74 C 40,74 38,62 46,67 C 48,68 50,72 50,74 C 50,72 52,68 54,67 C 62,62 60,74 50,74 Z" fill="url(#goldRibbon)" stroke="#aa8c2c" strokeWidth="0.5" />
                  <path d="M 38,76 C 45,76 55,76 62,76 C 58,74 42,74 38,76 Z" fill="url(#goldRibbon)" stroke="#aa8c2c" strokeWidth="0.5" />
                  
                  {/* Hanging tails */}
                  <path d="M 46,74 Q 38,88 34,92" fill="none" stroke="url(#goldRibbon)" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 54,74 Q 62,88 66,92" fill="none" stroke="url(#goldRibbon)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* Narrative label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <h3 className="font-cinzel text-xl md:text-2xl text-gold font-bold text-shadow-gold tracking-widest uppercase">
                The Bouquet of Light
              </h3>
              <p className="font-sans text-xs md:text-sm text-gray-400 mt-2 font-medium tracking-wider">
                Woven from the garden's sleeping souls...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
