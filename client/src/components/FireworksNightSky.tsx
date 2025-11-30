import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { X } from "lucide-react";

interface FireworksNightSkyProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FireworksNightSky({ isOpen, onClose }: FireworksNightSkyProps) {
  const [canLaunch, setCanLaunch] = useState(true);

  const triggerFireworks = () => {
    if (!canLaunch) return;
    setCanLaunch(false);

    const colors = ['#ff1744', '#f50057', '#d500f9', '#2979f3', '#00b0ff', '#1de9b6', '#ffea00', '#ffd600', '#ffb300', '#ff6d00'];
    
    // Single powerful burst
    confetti({
      particleCount: 60,
      spread: 100,
      startVelocity: 40,
      gravity: 0.7,
      origin: { x: Math.random() * 0.4 + 0.3, y: 0.3 },
      colors: colors,
      scalar: 1.2,
      decay: 0.92,
    });

    setTimeout(() => setCanLaunch(true), 600);
  };

  // Auto-launch fireworks periodically when modal is open
  useEffect(() => {
    if (!isOpen) return;
    
    const interval = setInterval(() => {
      triggerFireworks();
    }, 2000);

    return () => clearInterval(interval);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900"
          onClick={onClose}
        >
          {/* Stars */}
          <div className="absolute inset-0">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={`star-${i}`}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 2 + Math.random() * 1.5,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
                className="absolute w-0.5 h-0.5 bg-white rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 60}%`,
                  boxShadow: '0 0 3px rgba(255,255,255,0.8)',
                }}
              />
            ))}
          </div>

          {/* Moon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute top-16 right-16 w-24 h-24 rounded-full bg-yellow-100 shadow-2xl"
            style={{
              boxShadow: '0 0 50px rgba(253, 224, 71, 0.5)',
            }}
          >
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-yellow-50 to-yellow-200 opacity-70" />
          </motion.div>

          {/* Click prompt */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-center text-white"
            >
              <div className="text-6xl mb-4">🎆</div>
              <p className="text-sm font-light">Fireworks launching...</p>
            </motion.div>
          </div>

          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            onClick={onClose}
            className="absolute top-6 right-6 z-50 text-white hover:text-yellow-300 transition-colors"
          >
            <X size={32} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
