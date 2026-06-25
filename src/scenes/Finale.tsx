import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasParticles } from '../components/CanvasParticles';
import { RotateCcw, Video, X } from 'lucide-react';
import { FlowerSVG } from '../components/FlowerSVG';
import confetti from 'canvas-confetti';

interface FinaleProps {
  recipientName: string;
  videoUrl: string;
  onReplay: () => void;
}

export const Finale: React.FC<FinaleProps> = ({
  recipientName,
  videoUrl,
  onReplay,
}) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  useEffect(() => {
    // 1. Initial grand confetti explosion
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    // Initial big blast
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#f1e2b3', '#9d4edd', '#ff70a6', '#ffffff'],
    });

    // Continuous fireworks interval
    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        // Switch to periodic gentle launches
        confetti({
          particleCount: 40,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.8 },
          colors: ['#D4AF37', '#ffffff', '#ff70a6'],
        });
        confetti({
          particleCount: 40,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.8 },
          colors: ['#D4AF37', '#ffffff', '#9d4edd'],
        });
        return;
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than the bottom
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-y-auto bg-radial-gradient flex flex-col items-center justify-center py-8 px-6 text-center select-none z-20">
      {/* Background stardust, fireflies, and floating petals morphing together */}
      <CanvasParticles mode="all" densityModifier={1.2} />

      {/* Celebration Typography */}
      <div className="w-full max-w-2xl flex flex-col items-center justify-center gap-4 relative z-20">
        
        {/* Bouquet container floating */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            y: [0, -8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: 'easeInOut',
          }}
          className="relative w-72 h-72 flex items-center justify-center mb-2 scale-75 sm:scale-95 md:scale-100 transition-transform origin-center"
        >
          {/* Backlight glow */}
          <div className="absolute w-44 h-44 rounded-full bg-gold/10 blur-3xl animate-pulse" />
          
          <div className="relative w-60 h-60 flex items-center justify-center">
            {/* Layered bouquet layout - exact layout from BouquetFormation */}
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
                <linearGradient id="goldRibbonFinale" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fff" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#8b6c16" />
                </linearGradient>
              </defs>
              {/* Stem bouquet bundle */}
              <path d="M 45,72 L 40,95 M 50,72 L 50,97 M 55,72 L 60,95" stroke="#31572c" strokeWidth="4.5" strokeLinecap="round" />
              
              {/* Tied ribbon knot and bows */}
              <path d="M 50,74 C 40,74 38,62 46,67 C 48,68 50,72 50,74 C 50,72 52,68 54,67 C 62,62 60,74 50,74 Z" fill="url(#goldRibbonFinale)" stroke="#aa8c2c" strokeWidth="0.5" />
              <path d="M 38,76 C 45,76 55,76 62,76 C 58,74 42,74 38,76 Z" fill="url(#goldRibbonFinale)" stroke="#aa8c2c" strokeWidth="0.5" />
              
              {/* Hanging tails */}
              <path d="M 46,74 Q 38,88 34,92" fill="none" stroke="url(#goldRibbonFinale)" strokeWidth="3" strokeLinecap="round" />
              <path d="M 54,74 Q 62,88 66,92" fill="none" stroke="url(#goldRibbonFinale)" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -20, filter: 'blur(5px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="font-cinzel text-xl sm:text-2xl md:text-4xl text-gold font-bold tracking-widest text-shadow-gold-bright uppercase"
        >
          Advance Happiest birthady
        </motion.h2>

        {/* Recipient's Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(5px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ delay: 0.5, duration: 1.5, ease: 'easeOut' }}
          className="font-great-vibes text-4xl sm:text-6xl md:text-8xl text-gold-light text-shadow-gold my-2 text-center break-words max-w-full px-4"
        >
          {recipientName}
        </motion.h1>

        {/* Sub-text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.0 }}
          className="font-sans text-xs md:text-sm text-gray-400 tracking-wider font-light max-w-md mt-2"
        >
          "Thank you for being the brightest light in my garden."
        </motion.p>
      </div>

      {/* DASHBOARD ACTION BUTTONS */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 1.0 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 relative z-30 px-4"
      >
        {/* Play Video button */}
        <button
          onClick={() => setIsVideoOpen(true)}
          className="group flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#aa8c2c] via-[#D4AF37] to-[#f1e2b3] text-black font-sans text-xs md:text-sm font-bold tracking-widest uppercase hover:scale-105 active:scale-[0.98] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.35)] cursor-pointer border-none"
        >
          <Video className="w-4 h-4 fill-black" />
          Play Video edit 🎥
        </button>

        {/* Replay Story button */}
        <button
          onClick={onReplay}
          className="py-3 px-7 rounded-full glassmorphism text-[#f1e2b3] font-sans text-xs font-semibold tracking-widest uppercase hover:text-[#D4AF37] hover:scale-105 active:scale-[0.98] transition-all duration-300 border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Replay Story
        </button>
      </motion.div>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-4xl glassmorphism rounded-2xl border border-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.25)] overflow-hidden flex flex-col relative max-h-[95vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gold/15 bg-black/30">
                <h3 className="font-cinzel text-lg text-gold font-bold tracking-widest text-shadow-gold flex items-center gap-2">
                  <Video className="w-5 h-5 text-gold animate-pulse" />
                  Your Video of the Day
                </h3>
                <button
                  onClick={() => setIsVideoOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer p-1 rounded-full hover:bg-white/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content / Video Player */}
              <div className="relative aspect-video w-full bg-black flex items-center justify-center flex-1 min-h-0">
                {videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') ? (
                  <iframe
                    src={videoUrl.includes('youtube.com/watch') || videoUrl.includes('youtu.be/') ? (
                      (() => {
                        let videoId = '';
                        if (videoUrl.includes('youtube.com/watch')) {
                          videoId = new URL(videoUrl).searchParams.get('v') || '';
                        } else if (videoUrl.includes('youtu.be/')) {
                          videoId = videoUrl.split('youtu.be/')[1]?.split('?')[0] || '';
                        }
                        return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
                      })()
                    ) : videoUrl}
                    title="Video of the Day"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full"
                  />
                ) : (
                  <video
                    src={videoUrl}
                    controls
                    autoPlay
                    className="w-full h-full"
                  />
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
