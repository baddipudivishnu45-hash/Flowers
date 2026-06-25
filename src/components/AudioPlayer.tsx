import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  isPlaying,
  setIsPlaying,
}) => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  
  // Pentatonic scale frequencies (C Major Pentatonic: C4, D4, E4, G4, A4, C5, D5, E5, G5)
  const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99];

  const playAmbientNote = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state === 'suspended') return;

    // Pick random notes
    const freq1 = scale[Math.floor(Math.random() * scale.length)];
    const freq2 = scale[Math.floor(Math.random() * scale.length)];

    // Play note 1 (Bell / Tine)
    createTone(freq1, 0.08, 0.5, 4.0);
    
    // Play note 2 (Soft Pad chord, lower octave) with a delay
    setTimeout(() => {
      if (ctx.state !== 'suspended') {
        createTone(freq2 / 2, 0.05, 1.5, 5.0);
      }
    }, 1500);
  };

  const createTone = (freq: number, volume: number, attack: number, release: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine'; // Pure warm tone
    osc.frequency.value = freq;

    // Lowpass filter to make it sound warm and magical
    filter.type = 'lowpass';
    filter.frequency.value = 800;

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    // Linear attack
    gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + attack);
    // Exponential release
    gainNode.gain.setValueAtTime(volume, ctx.currentTime + attack + 0.5);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + attack + release);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + attack + release + 0.5);
  };

  useEffect(() => {
    if (isPlaying) {
      if (!audioCtxRef.current) {
        // Create context
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Play notes periodically
      playAmbientNote(); // Play immediately
      const interval = setInterval(playAmbientNote, 4000);
      timerRef.current = interval as any;

    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        audioCtxRef.current.suspend();
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying]);

  const toggleAudio = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
      {isPlaying && (
        <div className="flex items-end gap-[3px] h-3 px-1">
          <span className="w-[2px] bg-gold h-full animate-bounce [animation-duration:0.6s]"></span>
          <span className="w-[2px] bg-gold h-2/3 animate-bounce [animation-duration:0.8s] [animation-delay:0.1s]"></span>
          <span className="w-[2px] bg-gold h-4/5 animate-bounce [animation-duration:0.5s] [animation-delay:0.2s]"></span>
          <span className="w-[2px] bg-gold h-1/2 animate-bounce [animation-duration:0.7s] [animation-delay:0.3s]"></span>
        </div>
      )}
      <button
        onClick={toggleAudio}
        className="w-10 h-10 rounded-full glassmorphism flex items-center justify-center text-gold hover:text-gold-light hover:scale-105 transition-all duration-300 border border-gold/30 hover:border-gold-light/60 shadow-lg cursor-pointer"
        title={isPlaying ? "Mute Ambient Music" : "Play Ambient Music"}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 animate-pulse" />
        ) : (
          <VolumeX className="w-5 h-5 text-gray-400" />
        )}
      </button>
    </div>
  );
};
