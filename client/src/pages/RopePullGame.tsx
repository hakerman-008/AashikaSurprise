import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function RopePullGame() {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    
    setTimeout(() => {
      // Confetti burst
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          confetti({
            particleCount: 30,
            spread: 70,
            origin: { y: 0.3 },
            colors: ['#ffb7b2', '#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea']
          });
        }, i * 200);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff5f7] to-[#ffe0e6] flex flex-col items-center justify-center px-4 py-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">Pull the Rope!</h1>
        <p className="text-lg text-gray-600">Let's see what surprise awaits...</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative w-full max-w-md h-96 flex flex-col items-center justify-start"
      >
        {/* Rope */}
        <motion.div
          animate={pulled ? { y: 100 } : { y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="absolute top-0 w-12 h-48 bg-gradient-to-b from-amber-700 to-amber-900 rounded-full cursor-grab active:cursor-grabbing"
          onClick={handlePull}
        >
          {/* Rope texture */}
          <div className="absolute inset-0 opacity-50">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="h-1 border-b border-amber-950 my-1" />
            ))}
          </div>
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-center text-white font-bold text-sm">
            PULL ME
          </div>
        </motion.div>

        {/* Gift box at bottom */}
        <div className="absolute bottom-0 w-32 h-32">
          <motion.div
            animate={pulled ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full bg-gradient-to-br from-primary to-rose-400 rounded-lg shadow-2xl flex items-center justify-center border-4 border-white"
          >
            <span className="text-4xl">🎁</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Wishes reveal - animated smoothly */}
      <AnimatePresence>
        {pulled && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-24 text-center max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border-2 border-primary"
            >
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-display text-4xl text-primary mb-6"
              >
                Surprise! 🎉
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-serif text-xl text-gray-700 mb-4"
              >
                May your birthday be as beautiful and special as you are!
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-serif text-lg text-gray-600"
              >
                Filled with laughter, joy, and unforgettable moments.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8"
            >
              <Link href="/game2">
                <Button className="px-8 py-6 bg-primary hover:bg-primary/90 text-white rounded-full text-lg">
                  Next Surprise →
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!pulled && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 text-lg">Click the rope to pull it! ⬆️</p>
        </motion.div>
      )}
    </div>
  );
}
