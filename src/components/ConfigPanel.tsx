import React, { useState } from 'react';
import { Settings, Copy, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface CustomConfig {
  name: string;
  sender: string;
  message: string;
  videoUrl?: string;
}

interface ConfigPanelProps {
  config: CustomConfig;
  onUpdateConfig: (newConfig: CustomConfig) => void;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({
  config,
  onUpdateConfig,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState(config.name);
  const [sender, setSender] = useState(config.sender);
  const [message, setMessage] = useState(config.message);
  const [videoUrl, setVideoUrl] = useState(config.videoUrl || '');
  const [copied, setCopied] = useState(false);

  const handleGenerateLink = () => {
    const updatedConfig = { name, sender, message, videoUrl };
    onUpdateConfig(updatedConfig);

    // Encode to base64 safely supporting Unicode/Emojis
    try {
      const jsonStr = JSON.stringify(updatedConfig);
      const utf8Bytes = new TextEncoder().encode(jsonStr);
      let binary = '';
      const len = utf8Bytes.byteLength;
      for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(utf8Bytes[i]);
      }
      const base64 = btoa(binary);
      const shareUrl = `${window.location.origin}${window.location.pathname}?c=${base64}`;

      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    } catch (err) {
      console.error('Failed to generate link:', err);
    }
  };

  return (
    <>
      {/* Settings Button (Top Left) */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="w-10 h-10 rounded-full glassmorphism flex items-center justify-center text-gold hover:text-gold-light hover:scale-105 transition-all duration-300 border border-gold/30 hover:border-gold-light/60 shadow-lg cursor-pointer"
          title="Customize Birthday Message"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-lg glassmorphism p-6 rounded-2xl relative border border-gold/30 shadow-2xl flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gold/15 pb-4">
                <h3 className="font-cinzel text-xl text-gold text-shadow-gold font-bold">
                  Magical Customizer
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gold-light/70 font-semibold mb-1.5">
                    Friend's Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sophia"
                    className="w-full px-4 py-2.5 rounded-lg bg-black/40 border border-gold/20 text-white focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-all font-sans placeholder-gray-600 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gold-light/70 font-semibold mb-1.5">
                    Sender Name
                  </label>
                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="Your Twin"
                    className="w-full px-4 py-2.5 rounded-lg bg-black/40 border border-gold/20 text-white focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-all font-sans placeholder-gray-600 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gold-light/70 font-semibold mb-1.5">
                    Birthday Letter Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    placeholder="Type your heartfelt birthday wishes here..."
                    className="w-full px-4 py-2.5 rounded-lg bg-black/40 border border-gold/20 text-white focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-all font-sans placeholder-gray-600 text-sm resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gold-light/70 font-semibold mb-1.5">
                    Video URL (YouTube or MP4 link)
                  </label>
                  <input
                    type="text"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=... or /video.mp4"
                    className="w-full px-4 py-2.5 rounded-lg bg-black/40 border border-gold/20 text-white focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-all font-sans placeholder-gray-600 text-sm"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 pt-2">
                <button
                  onClick={handleGenerateLink}
                  className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black font-bold text-sm tracking-wider flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer shadow-lg"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Link Copied to Clipboard!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Generate & Copy Magical Link
                    </>
                  )}
                </button>
                <p className="text-center text-[10px] text-gray-400">
                  Share this generated link with your twin. They will see your custom name and letter message during the experience!
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
