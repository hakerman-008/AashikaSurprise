import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { X } from "lucide-react";

interface FireworksNightSkyProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FireworksNightSky({ isOpen, onClose }: FireworksNightSkyProps) {
  useEffect(() => {
    if (!isOpen) return;

    // Launch fireworks immediately when modal opens
    const launchFirework = () => {
      const colors = ['#ff1744', '#f50057', '#d500f9', '#2979f3', '#00b0ff', '#1de9b6', '#ffea00'];
      
      confetti({
        particleCount: 40,
        spread: 90,
        startVelocity: 35,
        gravity: 0.6,
        origin: { x: 0.3 + Math.random() * 0.4, y: 0.2 },
        colors: colors,
        scalar: 1,
      });
    };

    // Initial firework
    launchFirework();

    // Launch every 2.5 seconds
    const interval = setInterval(launchFirework, 2500);

    return () => clearInterval(interval);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50"
          style={{
            background: 'linear-gradient(to bottom, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
          }}
        >
          {/* Stars - simplified */}
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div
              key={`star-${i}`}
              animate={{ opacity: [0.3, 0.9, 0.3] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 50}%`,
              }}
            />
          ))}

          {/* Moon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute top-12 right-12 w-20 h-20 rounded-full"
            style={{
              background: 'radial-gradient(circle at 30% 30%, #fef3c7, #fcd34d)',
              boxShadow: '0 0 40px rgba(253, 224, 71, 0.4)',
            }}
          />

          {/* Fireworks launching text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-center"
            >
              <div className="text-5xl mb-3">🎆</div>
              <p className="text-white text-lg font-light">Fireworks launching...</p>
            </motion.div>
          </div>

          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.15 }}
            onClick={onClose}
            className="absolute top-6 right-6 z-50 text-white hover:text-yellow-300 transition-colors"
          >
            <X size={28} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
