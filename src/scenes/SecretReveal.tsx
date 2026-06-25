import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasParticles } from '../components/CanvasParticles';

interface SecretRevealProps {
  onNext: () => void;
}

export const SecretReveal: React.FC<SecretRevealProps> = ({
  onNext,
}) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Phase transitions
    // Step 0: Bouquet drifts up and fades (0s to 3s)
    // Step 1: "The garden searched everywhere for its brightest flower..." fades in (3s)
    // Step 2: "But it was always you." fades in (6.5s)
    
    const timers = [
      setTimeout(() => setStep(1), 3000),
      setTimeout(() => setStep(2), 6500),
      setTimeout(() => onNext(), 10500), // Auto-advance to Letter scene
    ];

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [onNext]);

  return (
    <div className="relative w-full min-h-screen overflow-y-auto bg-black flex flex-col items-center justify-center py-8 px-6 text-center select-none z-20">
      {/* Dense starry sky backdrop with shooting stars */}
      <CanvasParticles mode="stars" densityModifier={1.5} />

      {/* STEP 0: Rising Bouquet */}
      <AnimatePresence>
        {step === 0 && (
          <motion.div
            initial={{ y: 0, opacity: 1, scale: 1 }}
            animate={{ y: -300, opacity: 0, scale: 0.8 }}
            transition={{ duration: 3.0, ease: 'easeInOut' }}
            className="absolute flex flex-col items-center gap-4 z-10"
          >
            {/* Minimal SVG Bouquet Indicator floating away */}
            <div className="w-32 h-32 opacity-80 blur-[0.5px]">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="40" r="18" fill="rgba(212,175,55,0.4)" filter="blur(8px)" />
                <path d="M 50,40 C 35,25 65,25 50,55 C 35,55 65,55 50,40" fill="#D4AF37" opacity="0.6" />
                <path d="M 50,50 L 50,85" stroke="#31572c" strokeWidth="3" />
                <circle cx="50" cy="40" r="10" fill="#fff" opacity="0.8" />
              </svg>
            </div>
            <p className="font-cinzel text-xs text-gold/60 uppercase tracking-widest">
              Releasing the garden's essence...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CELESTIAL STORY TEXT REVEAL */}
      <div className="w-full max-w-3xl min-h-[300px] flex flex-col items-center justify-center gap-6 relative z-20">
        
        {/* Line 1 */}
        {step >= 1 && (
          <motion.p
            initial={{ opacity: 0, y: 15, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 2.0, ease: 'easeOut' }}
            className="font-cinzel text-lg md:text-2xl text-gold-light/80 tracking-wide font-light max-w-2xl leading-relaxed text-shadow-gold"
          >
            "The garden searched everywhere for its brightest flower..."
          </motion.p>
        )}

        {/* Line 2 */}
        {step >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 15, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 2.0, ease: 'easeOut' }}
            className="font-cinzel text-xl md:text-3xl text-gold font-semibold tracking-wider my-2 text-shadow-gold-bright"
          >
            "But it was always you."
          </motion.p>
        )}


      </div>
    </div>
  );
};
