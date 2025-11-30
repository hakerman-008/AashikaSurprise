import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function GiftUnwrapGame() {
  const [unwrapped, setUnwrapped] = useState(false);

  const handleUnwrap = () => {
    setUnwrapped(true);
    confetti({
      particleCount: 50,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#ffb7b2', '#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea']
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff5f7] to-[#ffe0e6] flex flex-col items-center justify-center px-4 py-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">Unwrap Your Gift!</h1>
        <p className="text-lg text-gray-600">Click the gift to open it!</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleUnwrap}
        className="cursor-pointer mb-16"
      >
        <AnimatePresence mode="wait">
          {!unwrapped ? (
            <motion.div
              key="wrapped"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, rotate: [0, 5, -5, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-40 h-40 bg-gradient-to-br from-rose-400 to-rose-600 rounded-lg shadow-2xl flex items-center justify-center text-6xl relative border-4 border-yellow-300"
            >
              🎁
              <motion.div
                className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-yellow-300 rounded"
                animate={{ rotate: -10 }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="unwrapped"
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: "backOut" }}
              className="w-40 h-40 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg shadow-2xl flex items-center justify-center text-6xl relative overflow-hidden"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2 }}
                className="text-6xl"
              >
                ✨
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {unwrapped && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border-2 border-primary mb-8"
            >
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-display text-4xl text-primary mb-6"
              >
                Happy Birthday! 🎂
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-serif text-xl text-gray-700 mb-4"
              >
                May this year bring you endless blessings and beautiful moments!
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-serif text-lg text-gray-600"
              >
                You deserve all the happiness in the world, Aashika!
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Link href="/game4">
                <Button className="px-8 py-6 bg-primary hover:bg-primary/90 text-white rounded-full text-lg">
                  Next Surprise →
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
