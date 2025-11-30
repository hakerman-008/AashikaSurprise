import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface Balloon {
  id: number;
  x: number;
  y: number;
  color: string;
  popped: boolean;
}

export default function BalloonPopGame() {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  useEffect(() => {
    const colors = ['#ffb7b2', '#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea', '#ff69b4'];
    const newBalloons = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 70 + 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      popped: false,
    }));
    setBalloons(newBalloons);
  }, []);

  const handlePop = (id: number) => {
    setBalloons(balloons.map(b => b.id === id ? { ...b, popped: true } : b));
    setPoppedCount(prev => {
      const newCount = prev + 1;
      if (newCount === balloons.length) {
        setGameComplete(true);
        confetti({
          particleCount: 50,
          spread: 100,
          colors: ['#ffb7b2', '#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea']
        });
      }
      return newCount;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff5f7] to-[#ffe0e6] flex flex-col items-center justify-center px-4 py-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-4">Pop the Balloons!</h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-gray-600"
        >
          {gameComplete ? "🎉 All balloons popped!" : `Balloons: ${poppedCount}/${balloons.length}`}
        </motion.p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative w-full max-w-2xl h-96 bg-white/40 backdrop-blur-sm rounded-3xl border-2 border-primary/20 overflow-hidden"
      >
        {balloons.map(balloon => (
          !balloon.popped && (
            <motion.div
              key={balloon.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: 1,
                scale: 1,
                y: [0, -20, 0],
              }}
              transition={{ 
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 0.5
              }}
              style={{
                position: 'absolute',
                left: `${balloon.x}%`,
                top: `${balloon.y}%`,
              }}
              className="cursor-pointer"
              onClick={() => handlePop(balloon.id)}
            >
              <motion.div
                whileTap={{ scale: 0 }}
                transition={{ duration: 0.3 }}
                className="w-16 h-20 rounded-full flex items-end justify-center relative"
                style={{ backgroundColor: balloon.color }}
              >
                <div className="w-1 h-4 bg-gray-400" />
              </motion.div>
            </motion.div>
          )
        ))}
      </motion.div>

      <AnimatePresence>
        {gameComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-16 text-center max-w-2xl"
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
                Fantastic! 🎈
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-serif text-xl text-gray-700"
              >
                You popped all the balloons! Each one carries a wish for your beautiful birthday!
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8"
            >
              <Link href="/game3">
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
