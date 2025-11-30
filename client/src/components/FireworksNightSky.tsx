import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { X } from "lucide-react";

interface FireworksNightSkyProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FireworksNightSky({ isOpen, onClose }: FireworksNightSkyProps) {
  const [fireworksCount, setFireworksCount] = useState(0);

  const triggerFireworks = () => {
    setFireworksCount(prev => prev + 1);
    
    // Multiple bursts for realistic effect
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        confetti({
          particleCount: 80,
          spread: 120,
          startVelocity: 45,
          gravity: 0.8,
          origin: { 
            x: Math.random() * 0.6 + 0.2, 
            y: Math.random() * 0.4 + 0.1 
          },
          colors: ['#ff1744', '#f50057', '#d500f9', '#2979f3', '#00b0ff', '#00e5ff', '#1de9b6', '#00e676', '#ffea00', '#ffd600', '#ffb300', '#ff6d00', '#ff3d00', '#ffd54f'],
          shapes: ['circle'],
          scalar: 1.2,
          decay: 0.95,
        });

        confetti({
          particleCount: 50,
          spread: 100,
          startVelocity: 35,
          gravity: 0.9,
          origin: { 
            x: Math.random() * 0.6 + 0.2, 
            y: Math.random() * 0.4 + 0.1 
          },
          colors: ['#fff8e1', '#fffde7', '#fffff0', '#ffff8d', '#ffff00'],
          shapes: ['circle'],
          scalar: 0.8,
          decay: 0.98,
        });
      }, i * 400);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 overflow-hidden"
          onClick={onClose}
        >
          {/* Night Sky Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
            {/* Stars */}
            <div className="absolute inset-0">
              {Array.from({ length: 100 }).map((_, i) => (
                <motion.div
                  key={`star-${i}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 3,
                  }}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 70}%`,
                  }}
                />
              ))}
            </div>

            {/* Moon */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute top-20 right-20 w-32 h-32 rounded-full bg-yellow-100 shadow-2xl"
            >
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-yellow-50 to-yellow-200 shadow-inner opacity-80" />
              {/* Moon craters */}
              <div className="absolute top-6 left-8 w-3 h-3 bg-gray-400 rounded-full opacity-40" />
              <div className="absolute top-16 right-6 w-4 h-4 bg-gray-400 rounded-full opacity-40" />
              <div className="absolute bottom-8 left-10 w-2 h-2 bg-gray-400 rounded-full opacity-40" />
            </motion.div>

            {/* Fireworks Zone */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                onClick={(e) => {
                  e.stopPropagation();
                  triggerFireworks();
                }}
                className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-lg rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 relative z-10"
              >
                🎆 Launch Fireworks
              </motion.button>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-50 text-white hover:text-pink-300 transition-colors"
          >
            <X size={32} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
