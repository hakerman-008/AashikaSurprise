import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CakeCutGame() {
  const [cut, setCut] = useState(false);

  const handleCut = () => {
    setCut(true);
    confetti({
      particleCount: 40,
      spread: 80,
      origin: { y: 0.4 },
      colors: ['#ffb7b2', '#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea']
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff5f7] to-[#ffe0e6] flex flex-col items-center justify-center px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">Cut the Cake!</h1>
        <p className="text-lg text-gray-600">Make a wish and cut the cake!</p>
      </div>

      <div className="relative w-full max-w-md h-80 flex items-center justify-center">
        <motion.div
          animate={cut ? { rotate: 10 } : { rotate: 0 }}
          transition={{ duration: 0.5 }}
          className="w-64 h-40 relative"
        >
          {/* Cake */}
          <div className="absolute inset-0 bg-gradient-to-b from-red-400 to-red-600 rounded-b-3xl flex items-center justify-center shadow-2xl">
            {/* Candles */}
            <div className="absolute top-0 flex gap-8">
              {[1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  animate={cut ? { scale: 0 } : { y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  className="w-1 h-8 bg-yellow-300 rounded-full"
                >
                  <div className="w-full h-2 bg-orange-400 rounded-full" />
                </motion.div>
              ))}
            </div>
            {/* Frosting */}
            <div className="text-4xl">🍰</div>
          </div>

          {/* Knife */}
          <motion.div
            animate={cut ? { rotate: 45, x: 50, y: -20 } : { rotate: -30, x: 0, y: 0 }}
            transition={{ duration: 0.6 }}
            onClick={handleCut}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer w-32 h-2 bg-gray-400 rounded-full shadow-lg hover:shadow-xl"
          />
        </motion.div>
      </div>

      <div className="mt-12 text-center text-gray-600">
        {!cut && <p className="text-lg">Click the knife to cut! 🔪</p>}
      </div>

      {cut && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-16 text-center max-w-2xl"
        >
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border-2 border-primary">
            <h2 className="font-display text-4xl text-primary mb-6">Cheers to You! 🎂</h2>
            <p className="font-serif text-xl text-gray-700 mb-4">
              May every slice of your life be as sweet as this cake!
            </p>
            <p className="font-serif text-lg text-gray-600">
              Here's to health, happiness, and all your dreams coming true!
            </p>
          </div>

          <Link href="/game5">
            <Button className="mt-8 px-8 py-6 bg-primary hover:bg-primary/90 text-white rounded-full text-lg">
              Final Surprise →
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
