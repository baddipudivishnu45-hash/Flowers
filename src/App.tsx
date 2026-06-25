import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CustomConfig } from './components/ConfigPanel';
import { Introduction } from './scenes/Introduction';
import { LostGarden } from './scenes/LostGarden';
import { BouquetFormation } from './scenes/BouquetFormation';
import { SecretReveal } from './scenes/SecretReveal';
import { BirthdayLetter } from './scenes/BirthdayLetter';
import { Finale } from './scenes/Finale';
import type { FlowerType } from './components/FlowerSVG';
import './App.css';

const DEFAULT_CONFIG: CustomConfig = {
  name: 'Rakshiii🐥💗',
  sender: 'Your Twin',
  message: "Hey! Click that 'Light Up the Sky' button below to see something .........!",
  videoUrl: '/video.mp4',
};

type SceneIndex = 'INTRO' | 'GARDEN' | 'FORMATION' | 'REVEAL' | 'LETTER' | 'FINALE';

function App() {
  const [scene, setScene] = useState<SceneIndex>('INTRO');
  const [config, setConfig] = useState<CustomConfig>(DEFAULT_CONFIG);

  // URL Config Parser
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const encodedConfig = params.get('c');
    if (encodedConfig) {
      try {
        const binary = atob(encodedConfig);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const decodedStr = new TextDecoder().decode(bytes);
        const parsed = JSON.parse(decodedStr);

        if (parsed.name && parsed.sender && parsed.message) {
          setConfig({
            name: parsed.name,
            sender: parsed.sender,
            message: parsed.message,
            videoUrl: parsed.videoUrl || '/video.mp4',
          });
        }
      } catch (err) {
        console.error('Failed to parse sharing URL configuration:', err);
      }
    }
  }, []);

  const handleStart = () => {
    setScene('GARDEN');
  };

  const handleGardenComplete = (_flowers: FlowerType[]) => {
    setScene('FORMATION');
  };

  const handleFormationComplete = () => {
    setScene('REVEAL');
  };

  const handleRevealComplete = () => {
    setScene('LETTER');
  };

  const handleLetterComplete = () => {
    setScene('FINALE');
  };

  const handleReplay = () => {
    setScene('INTRO');
  };

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden font-sans text-gray-200">
      {/* Main Transitions Wrapper */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0 }}
          className="w-full h-full"
        >
          {scene === 'INTRO' && (
            <Introduction onStart={handleStart} />
          )}

          {scene === 'GARDEN' && (
            <LostGarden onComplete={handleGardenComplete} />
          )}

          {scene === 'FORMATION' && (
            <BouquetFormation
              onComplete={handleFormationComplete}
            />
          )}

          {scene === 'REVEAL' && (
            <SecretReveal
              onNext={handleRevealComplete}
            />
          )}

          {scene === 'LETTER' && (
            <BirthdayLetter
              recipientName={config.name}
              senderName={config.sender}
              message={config.message}
              onNext={handleLetterComplete}
            />
          )}

          {scene === 'FINALE' && (
            <Finale
              recipientName={config.name}
              videoUrl={config.videoUrl || '/video.mp4'}
              onReplay={handleReplay}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
