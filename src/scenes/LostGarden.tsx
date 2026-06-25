import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasParticles } from '../components/CanvasParticles';
import { FlowerSVG } from '../components/FlowerSVG';
import type { FlowerType } from '../components/FlowerSVG';
import { Sparkles, HelpCircle, Heart } from 'lucide-react';

interface LostGardenProps {
  onComplete: (collectedFlowers: FlowerType[]) => void;
}

interface FlowerConfig {
  id: FlowerType;
  name: string;
  meaning: string;
  colorName: string;
  // Positioning in % for a beautiful spatial garden layout
  x: number;
  y: number;
}

const FLOWERS: FlowerConfig[] = [
  {
    id: 'rose',
    name: 'Crimson Rose',
    colorName: '#ff4d6d',
    meaning: 'A symbol of courage, warmth, and a deep affection that withstands the coldest nights.',
    x: 20,
    y: 35,
  },
  {
    id: 'tulip',
    name: 'Coral Tulip',
    colorName: '#ff70a6',
    meaning: 'Represents fresh beginnings, cheerful hope, and a promise of sunny skies ahead.',
    x: 45,
    y: 65,
  },
  {
    id: 'lily',
    name: 'Luminous Lily',
    colorName: '#ffb3c1',
    meaning: 'Expresses pure devotion, sincerity, and the quiet comfort of an everlasting friendship.',
    x: 75,
    y: 40,
  },
  {
    id: 'daisy',
    name: 'Sun-Gold Daisy',
    colorName: '#ffd166',
    meaning: 'Stands for simple joys, loyal love, and finding happiness in the little things.',
    x: 15,
    y: 65,
  },
  {
    id: 'orchid',
    name: 'Royal Orchid',
    colorName: '#9d4edd',
    meaning: 'A symbol of rare beauty, quiet strength, and a unique, refined spirit.',
    x: 65,
    y: 25,
  },
  {
    id: 'lavender',
    name: 'Amethyst Lavender',
    colorName: '#dec9e9',
    meaning: 'Whispers of tranquility, grace, and the peaceful warmth of sharing silent moments.',
    x: 35,
    y: 28,
  },
  {
    id: 'sunflower',
    name: 'Golden Sunflower',
    colorName: '#ffe300',
    meaning: 'A token of adoration, loyalty, and radiating warmth like sunshine in a cloudy sky.',
    x: 82,
    y: 68,
  },
];

export const LostGarden: React.FC<LostGardenProps> = ({ onComplete }) => {
  const [collected, setCollected] = useState<FlowerType[]>([]);

  const isCollected = (id: FlowerType) => collected.includes(id);

  const handleCollect = (id: FlowerType) => {
    if (!collected.includes(id)) {
      setCollected((prev) => [...prev, id]);
    }
  };

  const handleWeave = () => {
    if (collected.length === FLOWERS.length) {
      onComplete(collected);
    }
  };

  // Calculate the color restoration level based on collection progress
  const grayscalePercent = Math.max(0, 100 - collected.length * 14.3);
  const colorOpacity = collected.length / FLOWERS.length;

  return (
    <div className="relative w-full min-h-screen overflow-y-auto bg-black select-none flex flex-col justify-between py-6 z-20">
      {/* Background canvas effects: Fog & Fireflies */}
      <CanvasParticles mode="fog" densityModifier={0.8} />
      <CanvasParticles mode="fireflies" densityModifier={1.2} />

      {/* Grayscale Garden Background Layer */}
      <div
        className="absolute inset-0 transition-all duration-1000 z-0 bg-garden-gradient opacity-80"
        style={{
          filter: `grayscale(${grayscalePercent}%) brightness(${0.4 + colorOpacity * 0.3})`,
        }}
      />

      {/* Ambient background glowing circles corresponding to flowers */}
      {FLOWERS.map((flower) => {
        const gathered = isCollected(flower.id);
        return (
          <div
            key={`glow-${flower.id}`}
            className="absolute rounded-full pointer-events-none transition-all duration-1000 blur-3xl z-0"
            style={{
              left: `${flower.x}%`,
              top: `${flower.y}%`,
              width: gathered ? '20vw' : '0vw',
              height: gathered ? '20vw' : '0vw',
              backgroundColor: flower.colorName,
              opacity: gathered ? 0.15 : 0,
              transform: 'translate(-50%, -50%)',
            }}
          />
        );
      })}

      {/* HEADER BAR */}
      <div className="w-full p-6 flex flex-col items-center relative z-30">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glassmorphism py-2 px-6 rounded-full flex items-center gap-3 border border-gold/15"
        >
          <HelpCircle className="w-4 h-4 text-gold animate-pulse" />
          <p className="text-xs md:text-sm font-cinzel text-gold-light tracking-widest text-shadow-gold">
            {collected.length === FLOWERS.length
              ? "The garden blooms. Ready to weave the bouquet."
              : "Search the forgotten garden to awaken the sleeping flowers."}
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="w-64 h-[3px] bg-white/10 rounded-full mt-4 overflow-hidden relative border-none">
          <motion.div
            className="h-full bg-gradient-to-r from-gold-dark via-gold to-gold-light"
            animate={{ width: `${(collected.length / FLOWERS.length) * 100}%` }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </div>

      {/* INTERACTIVE GARDEN FLOWERS PLAYGROUND */}
      <div className="flex-1 w-full relative z-20 flex items-center justify-center px-4">
        <div className="relative w-full h-[52vh] max-w-4xl mx-auto">
          {FLOWERS.map((flower) => {
            const gathered = isCollected(flower.id);

            return (
              <motion.div
                key={flower.id}
                className="absolute group cursor-pointer"
                style={{
                  left: `${flower.x}%`,
                  top: `${flower.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                whileHover={{ scale: 1.15 }}
                onClick={() => handleCollect(flower.id)}
              >
                {/* Click Indicator Outer Glowing Rings */}
                {!gathered && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full border border-gold/25 animate-ping [animation-duration:2.5s]" />
                )}
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full transition-all duration-500 flex items-center justify-center ${gathered
                      ? 'bg-transparent'
                      : 'bg-black/60 border border-gold/45 group-hover:border-gold shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                    }`}
                >
                  {!gathered && <Sparkles className="w-3 h-3 md:w-3.5 md:h-3.5 text-gold/60 group-hover:text-gold" />}
                </div>

                {/* Flower SVG Element */}
                <div className="w-14 h-14 md:w-20 md:h-20 flex items-center justify-center relative">
                  <FlowerSVG
                    type={flower.id}
                    isGrayscale={!gathered}
                    animateGlow={gathered}
                  />
                </div>

                {/* Mini Label */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span className="font-cinzel text-[9px] md:text-[10px] text-gold-light bg-black/80 px-2 py-0.5 rounded border border-gold/20 tracking-wider">
                    {gathered ? flower.name : 'Sleeping Flower'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* BOTTOM DOCK: Bouquet Preview & CTA */}
      <div className="w-full p-4 md:p-6 flex flex-col items-center gap-3 md:gap-4 relative z-30 pb-6 md:pb-8">
        <AnimatePresence>
          {collected.length === FLOWERS.length && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={handleWeave}
              className="py-2.5 px-6 md:py-3 md:px-8 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black font-cinzel font-bold text-xs md:text-sm tracking-widest uppercase hover:scale-105 active:scale-[0.98] transition-all cursor-pointer shadow-[0_0_30px_rgba(212,175,55,0.4)] flex items-center gap-2 border-none"
            >
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4 fill-black" />
              Weave the Bouquet
            </motion.button>
          )}
        </AnimatePresence>

        {/* Bouquet Preview Container */}
        <div className="glassmorphism w-full max-w-sm md:max-w-md py-2 md:py-3 px-3 md:px-4 rounded-2xl flex items-center justify-between border border-gold/15 shadow-xl">
          <p className="font-cinzel text-[9px] md:text-xs text-gold/80 tracking-widest font-semibold pl-1 md:pl-2">
            BOUQUET ({collected.length}/{FLOWERS.length})
          </p>
          <div className="flex gap-1 md:gap-1.5 pr-1 md:pr-2">
            {FLOWERS.map((flower) => {
              const gathered = isCollected(flower.id);
              return (
                <div
                  key={`preview-${flower.id}`}
                  className={`w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center transition-all duration-500 ${gathered
                      ? 'bg-gold/10 border border-gold/30 shadow-[0_0_8px_rgba(212,175,55,0.15)]'
                      : 'bg-black/40 border border-white/5 opacity-40'
                    }`}
                  title={gathered ? flower.name : 'Not Collected'}
                >
                  <div className="w-4.5 h-4.5 md:w-5 md:h-5">
                    <FlowerSVG type={flower.id} isGrayscale={!gathered} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
