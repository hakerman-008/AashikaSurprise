import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function FireworksGame() {
  const [clicked, setClicked] = useState(false);

  const triggerFireworks = () => {
    setClicked(true);
    
    // Multiple bursts of confetti
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        confetti({
          particleCount: 50,
          spread: 100,
          origin: { x: Math.random(), y: Math.random() * 0.5 },
          colors: ['#ffb7b2', '#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea', '#ff69b4']
        });
      }, i * 300);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff5f7] to-[#ffe0e6] flex flex-col items-center justify-center px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">Final Fireworks!</h1>
        <p className="text-lg text-gray-600">Click to celebrate! 🎆</p>
      </div>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={triggerFireworks}
        className="mb-16 text-8xl hover:scale-110 transition-transform"
      >
        🎆
      </motion.button>

      {clicked && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-3xl"
        >
          <div className="bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-xl border-2 border-primary mb-8">
            <h2 className="font-display text-4xl md:text-5xl text-primary mb-8">Happy Birthday, Aashika! 🎉</h2>
            
            <div className="space-y-4 mb-8">
              <p className="font-serif text-lg md:text-xl text-gray-700">
                Today we celebrate YOU! Your kindness, your smile, your beautiful heart.
              </p>
              <p className="font-serif text-lg md:text-xl text-gray-700">
                May this day be as special as you are to all of us.
              </p>
              <p className="font-serif text-lg md:text-xl text-gray-700">
                Here's to another year of laughter, adventures, and unforgettable memories!
              </p>
            </div>

            <p className="font-display text-3xl text-primary">
              Wishing you all the best! 💕
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="px-8 py-6 bg-primary hover:bg-primary/90 text-white rounded-full text-lg">
                Back to Home 🏠
              </Button>
            </Link>
            <Link href="/game1">
              <Button variant="outline" className="px-8 py-6 border-primary text-primary rounded-full text-lg hover:bg-pink-50">
                Play Again 🎮
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
