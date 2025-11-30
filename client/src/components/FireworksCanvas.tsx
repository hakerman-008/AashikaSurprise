import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface Particle {
  x: number;
  y: number;
  angle: number;
  length: number;
  color: string;
  life: number;
}

interface FireworksCanvasProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FireworksCanvas({ isOpen, onClose }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  const colors = ["#ff4444", "#ffff00", "#4444ff", "#44ff44", "#ff44ff", "#ff8800", "#ff69b4"];

  useEffect(() => {
    if (!isOpen) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let particleList: Particle[] = [];

    const createFirework = (): Particle[] => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height * 0.6;
      const newParticles: Particle[] = [];

      for (let i = 0; i < 20; i++) {
        newParticles.push({
          x,
          y,
          angle: (Math.PI * 2 * i) / 20 + (Math.random() - 0.5),
          length: Math.random() * 100 + 50,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
        });
      }

      return newParticles;
    };

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particleList = particleList.filter((p: Particle) => p.life > 0);

      particleList.forEach((particle: Particle) => {
        particle.life -= 0.02;

        const opacity = particle.life;
        ctx.strokeStyle = particle.color;
        ctx.globalAlpha = opacity;
        ctx.lineWidth = 2;

        const endX = particle.x + Math.cos(particle.angle) * particle.length * (1 - particle.life);
        const endY = particle.y + Math.sin(particle.angle) * particle.length * (1 - particle.life);

        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      });

      ctx.globalAlpha = 1;

      if (Math.random() < 0.3) {
        particleList = [...particleList, ...createFirework()];
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50"
          onClick={onClose}
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full cursor-pointer"
          />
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
