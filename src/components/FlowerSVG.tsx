import React from 'react';

export type FlowerType =
  | 'rose'
  | 'tulip'
  | 'lily'
  | 'daisy'
  | 'orchid'
  | 'lavender'
  | 'sunflower';

interface FlowerSVGProps {
  type: FlowerType;
  className?: string;
  isGrayscale?: boolean;
  animateGlow?: boolean;
}

export const FlowerSVG: React.FC<FlowerSVGProps> = ({
  type,
  className = '',
  isGrayscale = false,
  animateGlow = false,
}) => {
  const grayscaleStyle = isGrayscale
    ? { filter: 'grayscale(100%) brightness(0.4) contrast(1.1)' }
    : {};

  const glowClass = animateGlow && !isGrayscale ? 'filter drop-shadow-[0_0_12px_rgba(212,175,55,0.7)] animate-pulse' : '';

  // 1. ROSE
  const Rose = () => (
    <svg
      viewBox="0 0 100 100"
      className={`w-full h-full transition-all duration-700 ${glowClass}`}
      style={grayscaleStyle}
    >
      <defs>
        <radialGradient id="roseGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4d6d" />
          <stop offset="60%" stopColor="#c71585" />
          <stop offset="100%" stopColor="#4a0026" />
        </radialGradient>
        <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2d6a4f" />
          <stop offset="100%" stopColor="#1b4332" />
        </linearGradient>
      </defs>
      {/* Stem */}
      <path d="M 50,55 Q 48,75 50,90" fill="none" stroke="url(#stemGrad)" strokeWidth="3" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M 48,70 Q 32,68 38,58 Q 44,64 49,68" fill="url(#stemGrad)" />
      <path d="M 51,75 Q 68,74 62,64 Q 56,69 51,73" fill="url(#stemGrad)" />
      
      {/* Rose Head - Petals layered from outer to inner */}
      {/* Outer Petals */}
      <path d="M 30,42 Q 18,32 32,20 Q 50,22 50,35 Q 50,22 68,20 Q 82,32 70,42 Q 50,55 30,42 Z" fill="url(#roseGrad)" opacity="0.9" />
      <path d="M 24,35 Q 12,48 30,58 Q 50,65 70,58 Q 88,48 76,35 Q 50,42 24,35 Z" fill="url(#roseGrad)" opacity="0.95" />
      
      {/* Mid Petals */}
      <path d="M 32,36 Q 24,24 40,24 Q 50,26 50,35 Q 50,26 60,24 Q 76,24 68,36 Q 50,46 32,36 Z" fill="url(#roseGrad)" />
      <path d="M 34,44 Q 40,36 50,36 Q 60,36 66,44 Q 50,52 34,44 Z" fill="url(#roseGrad)" />
      
      {/* Inner Petals / Bud Center */}
      <path d="M 40,34 Q 50,28 60,34 Q 50,44 40,34 Z" fill="#ff758f" />
      <circle cx="50" cy="35" r="4" fill="#ffb3c1" />
    </svg>
  );

  // 2. TULIP
  const Tulip = () => (
    <svg
      viewBox="0 0 100 100"
      className={`w-full h-full transition-all duration-700 ${glowClass}`}
      style={grayscaleStyle}
    >
      <defs>
        <linearGradient id="tulipGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff70a6" />
          <stop offset="60%" stopColor="#ff9770" />
          <stop offset="100%" stopColor="#d62828" />
        </linearGradient>
        <linearGradient id="tulipStem" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4f772d" />
          <stop offset="100%" stopColor="#31572c" />
        </linearGradient>
      </defs>
      {/* Stem */}
      <path d="M 50,50 Q 52,70 48,90" fill="none" stroke="url(#tulipStem)" strokeWidth="3.5" strokeLinecap="round" />
      {/* Leaf */}
      <path d="M 49,80 Q 28,70 36,45 Q 43,62 49,72" fill="url(#tulipStem)" />
      
      {/* Tulip Bloom */}
      {/* Back petals */}
      <path d="M 32,45 C 24,18 42,12 50,30 C 58,12 76,18 68,45 C 62,56 38,56 32,45 Z" fill="url(#tulipGrad)" opacity="0.85" />
      {/* Side Petals */}
      <path d="M 30,42 C 26,18 46,25 46,46 C 46,46 32,54 30,42 Z" fill="url(#tulipGrad)" />
      <path d="M 70,42 C 74,18 54,25 54,46 C 54,46 68,54 70,42 Z" fill="url(#tulipGrad)" />
      {/* Center Petal */}
      <path d="M 40,48 C 42,24 58,24 60,48 C 54,55 46,55 40,48 Z" fill="#e63946" />
    </svg>
  );

  // 3. LILY
  const Lily = () => (
    <svg
      viewBox="0 0 100 100"
      className={`w-full h-full transition-all duration-700 ${glowClass}`}
      style={grayscaleStyle}
    >
      <defs>
        <linearGradient id="lilyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff0f5" />
          <stop offset="50%" stopColor="#ffb3c1" />
          <stop offset="100%" stopColor="#fae0e4" />
        </linearGradient>
        <linearGradient id="lilyStem" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#386641" />
          <stop offset="100%" stopColor="#1b4332" />
        </linearGradient>
      </defs>
      {/* Stem */}
      <path d="M 50,55 Q 46,75 52,90" fill="none" stroke="url(#lilyStem)" strokeWidth="3" />
      
      {/* Petals */}
      {/* Back 3 petals */}
      <path d="M 50,45 Q 15,35 30,15 Q 50,30 50,45" fill="url(#lilyGrad)" opacity="0.9" />
      <path d="M 50,45 Q 85,35 70,15 Q 50,30 50,45" fill="url(#lilyGrad)" opacity="0.9" />
      <path d="M 50,45 Q 50,75 50,85 Q 35,65 50,45" fill="url(#lilyGrad)" opacity="0.9" />

      {/* Front 3 petals */}
      <path d="M 50,45 Q 30,60 15,62 Q 25,40 50,45" fill="url(#lilyGrad)" />
      <path d="M 50,45 Q 70,60 85,62 Q 75,40 50,45" fill="url(#lilyGrad)" />
      <path d="M 50,45 Q 50,10 50,5 Q 60,25 50,45" fill="url(#lilyGrad)" />

      {/* Stamens */}
      <path d="M 50,45 Q 44,38 42,32" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
      <path d="M 50,45 Q 50,35 50,28" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
      <path d="M 50,45 Q 56,38 58,32" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
      <circle cx="42" cy="32" r="2" fill="#8b5a2b" />
      <circle cx="50" cy="28" r="2" fill="#8b5a2b" />
      <circle cx="58" cy="32" r="2" fill="#8b5a2b" />

      {/* Center glowing dot */}
      <circle cx="50" cy="45" r="4" fill="#ffe5ec" />
    </svg>
  );

  // 4. DAISY
  const Daisy = () => (
    <svg
      viewBox="0 0 100 100"
      className={`w-full h-full transition-all duration-700 ${glowClass}`}
      style={grayscaleStyle}
    >
      <defs>
        <radialGradient id="daisyCenter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd166" />
          <stop offset="70%" stopColor="#f7a800" />
          <stop offset="100%" stopColor="#cc5a01" />
        </radialGradient>
      </defs>
      {/* Stem */}
      <path d="M 50,50 Q 53,72 47,90" fill="none" stroke="#556b2f" strokeWidth="3" />

      {/* 16 White Petals radiating around 50,50 */}
      <g fill="#f8f9fa" stroke="#e9ecef" strokeWidth="0.5">
        <path d="M 50,50 Q 47,15 50,10 Q 53,15 50,50" />
        <path d="M 50,50 Q 65,18 70,15 Q 73,23 50,50" />
        <path d="M 50,50 Q 82,27 85,30 Q 82,38 50,50" />
        <path d="M 50,50 Q 85,47 90,50 Q 85,53 50,50" />
        <path d="M 50,50 Q 82,65 85,70 Q 77,73 50,50" />
        <path d="M 50,50 Q 65,82 70,85 Q 62,82 50,50" />
        <path d="M 50,50 Q 47,85 50,90 Q 53,85 50,50" />
        <path d="M 50,50 Q 35,82 30,85 Q 27,77 50,50" />
        <path d="M 50,50 Q 18,73 15,70 Q 18,62 50,50" />
        <path d="M 50,50 Q 15,53 10,50 Q 15,47 50,50" />
        <path d="M 50,50 Q 18,35 15,30 Q 23,27 50,50" />
        <path d="M 50,50 Q 35,18 30,15 Q 38,18 50,50" />
      </g>

      {/* Flower Center */}
      <circle cx="50" cy="50" r="16" fill="url(#daisyCenter)" />
      {/* Decorative details for seed texture */}
      <circle cx="47" cy="47" r="1" fill="#fff" opacity="0.3" />
      <circle cx="53" cy="52" r="1.5" fill="#fff" opacity="0.2" />
      <circle cx="51" cy="46" r="0.8" fill="#502" opacity="0.2" />
      <circle cx="46" cy="52" r="1" fill="#502" opacity="0.2" />
    </svg>
  );

  // 5. ORCHID
  const Orchid = () => (
    <svg
      viewBox="0 0 100 100"
      className={`w-full h-full transition-all duration-700 ${glowClass}`}
      style={grayscaleStyle}
    >
      <defs>
        <radialGradient id="orchidPetal" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e0aaff" />
          <stop offset="70%" stopColor="#9d4edd" />
          <stop offset="100%" stopColor="#3c096c" />
        </radialGradient>
        <linearGradient id="orchidCenter" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff007f" />
          <stop offset="60%" stopColor="#ffb703" />
          <stop offset="100%" stopColor="#d62828" />
        </linearGradient>
      </defs>
      {/* Stem */}
      <path d="M 50,60 Q 46,75 48,90" fill="none" stroke="#2d5a27" strokeWidth="2.5" />

      {/* Orchid structure: 3 sepals at back, 2 main petals, complex center lip */}
      {/* Sepals */}
      <path d="M 50,50 Q 50,15 50,12 Q 57,25 50,50" fill="url(#orchidPetal)" opacity="0.8" />
      <path d="M 50,50 Q 15,62 12,58 Q 28,45 50,50" fill="url(#orchidPetal)" opacity="0.8" />
      <path d="M 50,50 Q 85,62 88,58 Q 72,45 50,50" fill="url(#orchidPetal)" opacity="0.8" />

      {/* Main Flared Petals */}
      <path d="M 50,50 C 25,25 25,48 40,55 C 44,56 47,53 50,50" fill="url(#orchidPetal)" />
      <path d="M 50,50 C 75,25 75,48 60,55 C 56,56 53,53 50,50" fill="url(#orchidPetal)" />

      {/* Elegant Orchid center column/lip */}
      <path d="M 50,45 C 42,42 42,65 50,68 C 58,65 58,42 50,45 Z" fill="url(#orchidCenter)" />
      <path d="M 50,52 Q 44,60 50,62 Q 56,60 50,52" fill="#fff" opacity="0.9" />
      <circle cx="50" cy="49" r="2.5" fill="#ffd166" />
    </svg>
  );

  // 6. LAVENDER
  const Lavender = () => (
    <svg
      viewBox="0 0 100 100"
      className={`w-full h-full transition-all duration-700 ${glowClass}`}
      style={grayscaleStyle}
    >
      <defs>
        <linearGradient id="lavGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#dec9e9" />
          <stop offset="50%" stopColor="#7a5c8f" />
          <stop offset="100%" stopColor="#48305c" />
        </linearGradient>
      </defs>
      {/* Main Stem */}
      <path d="M 50,20 L 50,90" fill="none" stroke="#52796f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 50,75 Q 38,72 32,60" fill="none" stroke="#52796f" strokeWidth="1.5" />
      <path d="M 50,80 Q 62,78 68,68" fill="none" stroke="#52796f" strokeWidth="1.5" />

      {/* Flower Buds stacked vertically */}
      <g fill="url(#lavGrad)">
        {/* Node 1: Top */}
        <ellipse cx="50" cy="18" rx="3" ry="5" />
        {/* Node 2 */}
        <ellipse cx="46" cy="24" rx="4" ry="3" transform="rotate(-15 46 24)" />
        <ellipse cx="54" cy="24" rx="4" ry="3" transform="rotate(15 54 24)" />
        <ellipse cx="50" cy="23" rx="3" ry="4" />
        {/* Node 3 */}
        <ellipse cx="45" cy="30" rx="5" ry="3" transform="rotate(-20 45 30)" />
        <ellipse cx="55" cy="30" rx="5" ry="3" transform="rotate(20 55 30)" />
        <ellipse cx="50" cy="29" rx="3.5" ry="4.5" />
        {/* Node 4 */}
        <ellipse cx="44" cy="37" rx="5.5" ry="3.5" transform="rotate(-25 44 37)" />
        <ellipse cx="56" cy="37" rx="5.5" ry="3.5" transform="rotate(25 56 37)" />
        <ellipse cx="50" cy="36" rx="4" ry="5" />
        {/* Node 5 */}
        <ellipse cx="43" cy="45" rx="6" ry="4" transform="rotate(-30 43 45)" />
        <ellipse cx="57" cy="45" rx="6" ry="4" transform="rotate(30 57 45)" />
        <ellipse cx="50" cy="44" rx="4.5" ry="5" />
        {/* Node 6 */}
        <ellipse cx="43" cy="53" rx="5.5" ry="4" transform="rotate(-25 43 53)" />
        <ellipse cx="57" cy="53" rx="5.5" ry="4" transform="rotate(25 57 53)" />
        <ellipse cx="50" cy="52" rx="4.5" ry="5" />
        {/* Node 7 */}
        <ellipse cx="44" cy="61" rx="5" ry="3.5" transform="rotate(-20 44 61)" />
        <ellipse cx="56" cy="61" rx="5" ry="3.5" transform="rotate(20 56 61)" />
        <ellipse cx="50" cy="60" rx="4" ry="4.5" />
      </g>
    </svg>
  );

  // 7. SUNFLOWER
  const Sunflower = () => (
    <svg
      viewBox="0 0 100 100"
      className={`w-full h-full transition-all duration-700 ${glowClass}`}
      style={grayscaleStyle}
    >
      <defs>
        <linearGradient id="sunPetal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffe300" />
          <stop offset="70%" stopColor="#ff9900" />
          <stop offset="100%" stopColor="#cc6600" />
        </linearGradient>
        <radialGradient id="sunCenter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2c1a04" />
          <stop offset="75%" stopColor="#412505" />
          <stop offset="90%" stopColor="#6e400a" />
          <stop offset="100%" stopColor="#ffb703" />
        </radialGradient>
      </defs>
      {/* Stem */}
      <path d="M 50,50 Q 48,70 52,90" fill="none" stroke="#3a5a40" strokeWidth="4" />
      {/* Leaf */}
      <path d="M 51,70 Q 72,70 65,58 Q 58,62 51,68" fill="#3a5a40" />

      {/* Layered Petals (Double Ring for density) */}
      <g fill="url(#sunPetal)">
        {/* Outer Ring - 18 petals */}
        {Array.from({ length: 18 }).map((_, i) => {
          const angle = (i * 360) / 18;
          return (
            <path
              key={`out-${i}`}
              d="M 50,50 C 45,15 55,15 50,50"
              transform={`rotate(${angle} 50 50)`}
              opacity="0.9"
            />
          );
        })}
        {/* Inner Ring - rotated offset */}
        {Array.from({ length: 18 }).map((_, i) => {
          const angle = (i * 360) / 18 + 10;
          return (
            <path
              key={`in-${i}`}
              d="M 50,50 C 47,22 53,22 50,50"
              transform={`rotate(${angle} 50 50)`}
              scale="0.9"
            />
          );
        })}
      </g>

      {/* Large Center Disk */}
      <circle cx="50" cy="50" r="21" fill="url(#sunCenter)" />
      
      {/* Seed pattern dots */}
      <circle cx="50" cy="50" r="16" fill="none" stroke="#1c1002" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />
      <circle cx="50" cy="50" r="11" fill="none" stroke="#1c1002" strokeWidth="1" strokeDasharray="2,2" opacity="0.5" />
      <circle cx="50" cy="50" r="6" fill="none" stroke="#1c1002" strokeWidth="1" strokeDasharray="1,2" opacity="0.5" />
    </svg>
  );

  const flowersMap = {
    rose: <Rose />,
    tulip: <Tulip />,
    lily: <Lily />,
    daisy: <Daisy />,
    orchid: <Orchid />,
    lavender: <Lavender />,
    sunflower: <Sunflower />,
  };

  return (
    <div className={`w-full h-full relative flex items-center justify-center select-none ${className}`}>
      {flowersMap[type]}
    </div>
  );
};
