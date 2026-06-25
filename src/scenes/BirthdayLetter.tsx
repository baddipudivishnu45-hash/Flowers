import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasParticles } from '../components/CanvasParticles';
import { MailOpen } from 'lucide-react';

interface BirthdayLetterProps {
  recipientName: string;
  senderName: string;
  message: string;
  onNext: () => void;
}

export const BirthdayLetter: React.FC<BirthdayLetterProps> = ({
  recipientName,
  senderName,
  message,
  onNext,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExtracted, setIsExtracted] = useState(false);

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    // Extract letter after envelope flap completes its opening animation (approx 800ms)
    setTimeout(() => {
      setIsExtracted(true);
    }, 900);
  };

  return (
    <div className="relative w-full min-h-screen overflow-y-auto bg-black flex flex-col items-center justify-center py-8 px-4 select-none z-20">
      {/* Calm starry background */}
      <CanvasParticles mode="stars" densityModifier={0.8} />

      {/* ENVELOPE & LETTER CONTAINER */}
      <div className="relative w-full max-w-lg aspect-[4/3] flex items-center justify-center perspective-1000 z-20">

        {/* The Envelope */}
        <motion.div
          animate={isExtracted ? { y: 150, opacity: 0.3, scale: 0.85 } : { y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="relative w-72 h-52 sm:w-80 sm:h-56 bg-gradient-to-br from-[#191535] to-[#070514] border-2 border-[#D4AF37]/35 rounded-xl flex items-center justify-center transform-style-3d cursor-pointer"
          style={{
            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.85), inset 0 0 20px rgba(212, 175, 55, 0.1)',
          }}
          onClick={!isOpen ? handleOpenEnvelope : undefined}
        >
          {/* Inner gold frame line */}
          <div className="absolute inset-1.5 border border-[#D4AF37]/15 rounded-lg pointer-events-none z-10" />

          {/* Top Flap (opens up) */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={isOpen ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            style={{ originY: 0 }}
            className="absolute top-0 left-0 w-full h-1/2 bg-[#191535] border-b border-[#D4AF37]/25 rounded-t-xl shadow-md z-30 backface-hidden"
          >
            {/* Gold foil border trim on the flap */}
            <div className="absolute inset-1 border-b border-r border-l border-[#D4AF37]/20 rounded-t-lg pointer-events-none" />

            {/* Inside of flap (visible when rotated 180 deg) */}
            <div className="absolute inset-0 bg-[#241e46] rounded-t-xl rotate-x-180 border-t border-[#D4AF37]/20" />
          </motion.div>

          {/* Envelope Pocket overlays */}
          {/* Left, Right & Bottom fold lines */}
          <div className="absolute bottom-0 left-0 w-full h-full pointer-events-none z-20 overflow-hidden rounded-xl">
            {/* Diagonal pockets represented by SVG path */}
            <svg viewBox="0 0 100 70" className="w-full h-full opacity-70">
              <path d="M 0,70 L 50,38 L 100,70" fill="none" stroke="#D4AF37" strokeWidth="0.75" />
              <path d="M 0,0 L 50,38 L 100,0" fill="none" stroke="#D4AF37" strokeWidth="0.5" opacity="0.3" />
              <polygon points="0,70 50,38 100,70 100,70 0,70" fill="rgba(10, 8, 24, 0.95)" />
            </svg>
          </div>

          {/* Golden Seal Button (visible when closed) */}
          {!isOpen && (
            <div
              onClick={(e) => {
                e.stopPropagation();
                handleOpenEnvelope();
              }}
              className="absolute z-50 flex flex-col items-center gap-3 cursor-pointer group"
            >
              {/* Pulsating outer golden glow ring */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-5 w-20 h-20 rounded-full border border-[#D4AF37]/35 animate-ping [animation-duration:3s]" />

              <motion.div
                whileHover={{ scale: 1.12, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                {/* 3D Wax Seal SVG */}
                <svg viewBox="0 0 100 100" className="w-16 h-16 md:w-20 md:h-20 drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]">
                  <defs>
                    <radialGradient id="waxGradient" cx="45%" cy="45%" r="55%">
                      <stop offset="0%" stopColor="#f1e2b3" />
                      <stop offset="60%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#8b6c16" />
                    </radialGradient>
                    <radialGradient id="waxInnerGradient" cx="40%" cy="40%" r="60%">
                      <stop offset="0%" stopColor="#fff" />
                      <stop offset="40%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#5c450c" />
                    </radialGradient>
                  </defs>

                  {/* Organic irregular wax blob */}
                  <path
                    d="M 50,6 Q 67,4 78,14 Q 94,24 93,42 Q 97,60 84,74 Q 72,92 50,94 Q 28,94 15,78 Q 4,68 6,48 Q 5,28 20,15 Q 35,8 50,6 Z"
                    fill="url(#waxGradient)"
                    filter="drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.4))"
                  />

                  {/* Inner stamped ring */}
                  <circle cx="50" cy="50" r="32" fill="url(#waxInnerGradient)" stroke="#8b6c16" strokeWidth="1.5" opacity="0.8" />
                  <circle cx="50" cy="50" r="28" fill="none" stroke="#f1e2b3" strokeWidth="0.75" strokeDasharray="2 2" opacity="0.6" />

                  {/* Embossed heart silhouette */}
                  <path
                    d="M 50,38 C 47,32 37,32 35,40 C 33,50 47,60 50,64 C 53,60 67,50 65,40 C 63,32 53,32 50,38 Z"
                    fill="#1a1303"
                    opacity="0.75"
                  />
                  <path
                    d="M 50,37 C 47,31 37,31 35,39 C 33,49 47,59 50,63 C 53,59 67,49 65,39 Q 63,31 50,37"
                    fill="#f1e2b3"
                    opacity="0.9"
                  />
                </svg>
              </motion.div>

              {/* Tag/Tooltip Label below */}
              <div className="mt-1.5 px-3.5 py-1 rounded-md glassmorphism border border-[#D4AF37]/20 shadow-md">
                <span className="font-sans text-[10px] text-gold-light tracking-widest uppercase font-semibold">
                  Break the Seal
                </span>
              </div>
            </div>
          )}
        </motion.div>

        {/* The Letter Card (extracted from envelope) */}
        <AnimatePresence>
          {isExtracted && (
            <motion.div
              initial={{ y: 50, scale: 0.5, opacity: 0 }}
              animate={{ y: -20, scale: 1, opacity: 1 }}
              exit={{ y: -100, scale: 0.8, opacity: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-[92%] sm:w-full max-w-sm md:max-w-md aspect-[3/4.2] max-h-[80vh] bg-[#fdfbf7] p-5 md:p-8 rounded-lg border-2 double border-[#d4af37] shadow-[0_15px_50px_rgba(0,0,0,0.8)] z-50 flex flex-col justify-between text-black text-left"
              style={{
                // Delicate shadow/paper texture effect
                backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.03) 0%, rgba(0, 0, 0, 0.01) 100%)',
                boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 40px rgba(212, 175, 55, 0.1)',
              }}
            >
              {/* Gold border frame */}
              <div className="absolute inset-2 border border-[#d4af37]/40 rounded pointer-events-none" />

              {/* Letter Header */}
              <div className="flex justify-between items-center border-b border-[#d4af37]/20 pb-2">
                <span className="font-great-vibes text-2xl sm:text-3xl text-[#8b6c16] font-semibold">
                  Dearest {recipientName}
                </span>
                <MailOpen className="w-5 h-5 text-[#d4af37]" />
              </div>

              {/* Letter Body (calligraphy) */}
              <div className="flex-1 my-4 md:my-6 overflow-y-auto pr-2 custom-scrollbar">
                <p className="font-great-vibes text-2xl sm:text-3xl md:text-4xl text-[#1a1303] leading-relaxed break-words">
                  {message}
                </p>
              </div>

              {/* Letter Footer */}
              <div className="border-t border-[#d4af37]/20 pt-3 md:pt-4 flex flex-col items-end">
                <span className="font-cinzel text-[10px] text-gray-500 uppercase tracking-widest">
                  your sincerly,
                </span>
                <span className="font-great-vibes text-3xl md:text-4xl text-[#8b6c16] mt-0.5 md:mt-1 font-bold">
                  {senderName}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* GRAND FINALE BUTTON */}
      <div className="absolute bottom-12 z-50">
        <AnimatePresence>
          {isExtracted && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0, duration: 1.0 }}
              onClick={onNext}
              className="py-3.5 px-8 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black font-cinzel font-bold text-sm tracking-widest uppercase hover:scale-105 active:scale-[0.98] transition-all cursor-pointer shadow-[0_0_30px_rgba(212,175,55,0.4)] flex items-center gap-2 border-none"
            >
              Light Up the Sky
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
