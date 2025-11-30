import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface FireworksCanvasProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  alpha: number;
  glow: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  gravity: number;
  size: number;
  update: () => boolean;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

interface TextParticle {
  x: number;
  y: number;
  char: string;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  gravity: number;
  stableTime: number;
  update: () => boolean;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

interface Firework {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  speed: number;
  angle: number;
  distance: number;
  traveled: number;
  color: string;
  type: string;
  update: () => boolean;
  draw: (ctx: CanvasRenderingContext2D) => void;
  explode: (particles: Particle[], textParticles: TextParticle[], colors: string[]) => void;
}

export function FireworksCanvas({ isOpen, onClose }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const intervalRef = useRef<NodeJS.Timeout | undefined>(undefined);

  useEffect(() => {
    if (!isOpen) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let fireworks: Firework[] = [];
    let particles: Particle[] = [];
    let textParticles: TextParticle[] = [];
    let stars: Star[] = [];
    let time = 0;

    // Generate stars
    for (let i = 0; i < 100; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height / 2,
        size: Math.random() * 1 + 0.5,
        baseAlpha: Math.random() * 0.5 + 0.5,
        alpha: 0,
        glow: 0,
      });
    }

    const createParticle = (x: number, y: number, color: string): Particle => ({
      x,
      y,
      vx: (Math.random() - 0.5) * 15,
      vy: (Math.random() - 0.5) * 15,
      alpha: 1,
      color,
      gravity: 0.1,
      size: Math.random() * 3 + 2,
      update(this: Particle) {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.alpha -= 0.005;
        return this.alpha > 0;
      },
      draw(this: Particle, ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      },
    });

    const createTextParticle = (x: number, y: number, char: string, color: string): TextParticle => ({
      x,
      y,
      char,
      vx: (Math.random() - 0.5) * 1,
      vy: (Math.random() - 0.5) * 1,
      alpha: 1,
      color,
      gravity: 0.02,
      stableTime: 120,
      update(this: TextParticle) {
        if (this.stableTime > 0) {
          this.stableTime--;
          return true;
        }
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.alpha -= 0.002;
        return this.alpha > 0;
      },
      draw(this: TextParticle, ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 5;
        ctx.shadowColor = this.color;
        ctx.font = "16px Arial";
        ctx.fillText(this.char, this.x, this.y);
        ctx.restore();
      },
    });

    const createFirework = (x: number, y: number, targetX: number, targetY: number, type: string): Firework => {
      const angle = Math.atan2(targetY - y, targetX - x);
      const distance = Math.sqrt((targetX - x) ** 2 + (targetY - y) ** 2);
      return {
        x,
        y,
        targetX,
        targetY,
        speed: 2,
        angle,
        distance,
        traveled: 0,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
        type,
        update(this: Firework) {
          this.traveled += this.speed;
          if (this.traveled >= this.distance) {
            this.explode(particles, textParticles, [this.color]);
            return true;
          }
          this.x += Math.cos(this.angle) * this.speed;
          this.y += Math.sin(this.angle) * this.speed;
          return false;
        },
        draw(this: Firework, ctx: CanvasRenderingContext2D) {
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
          ctx.fill();
        },
        explode(this: Firework, particles: Particle[], textParticles: TextParticle[]) {
          const particleCount = this.type === "special" ? 100 : 80;
          for (let i = 0; i < particleCount; i++) {
            particles.push(createParticle(this.x, this.y, this.color));
          }
          if (this.type === "special") {
            const line1 = "Happy Birthday";
            const line2 = "Aashika";
            const lineHeight = 24;
            for (let i = 0; i < line1.length; i++) {
              textParticles.push(
                createTextParticle(
                  this.x + (i - line1.length / 2) * 15,
                  this.y,
                  line1[i],
                  this.color
                )
              );
            }
            for (let i = 0; i < line2.length; i++) {
              textParticles.push(
                createTextParticle(
                  this.x + (i - line2.length / 2) * 15,
                  this.y + lineHeight,
                  line2[i],
                  this.color
                )
              );
            }
          }
        },
      };
    };

    const drawStars = () => {
      time += 0.05;
      stars.forEach((star) => {
        star.alpha = star.baseAlpha + Math.sin(time + star.x * 0.01) * 0.3;
        star.glow = Math.sin(time + star.x * 0.01) * 5 + 5;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, star.alpha));
        ctx.fillStyle = "#fff";
        ctx.shadowBlur = star.glow;
        ctx.shadowColor = "#fff";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawStars();

      fireworks.forEach((fw, index) => {
        if (fw.update()) {
          fireworks.splice(index, 1);
        } else {
          fw.draw(ctx);
        }
      });

      particles.forEach((p, index) => {
        if (!p.update()) {
          particles.splice(index, 1);
        } else {
          p.draw(ctx);
        }
      });

      textParticles.forEach((tp, index) => {
        if (!tp.update()) {
          textParticles.splice(index, 1);
        } else {
          tp.draw(ctx);
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const launchFirework = () => {
      const x = Math.random() * canvas.width;
      const y = canvas.height;
      const targetX = Math.random() * canvas.width;
      const targetY = Math.random() * canvas.height / 2;
      const type = Math.random() > 0.5 ? "special" : "normal";
      fireworks.push(createFirework(x, y, targetX, targetY, type));
    };

    intervalRef.current = setInterval(launchFirework, 1200);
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
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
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
          style={{ background: "#000" }}
        >
          <div
            ref={moonRef}
            className="absolute"
            style={{
              top: "50px",
              right: "100px",
              width: "80px",
              height: "80px",
              background: "radial-gradient(circle, #ffff99, #cccc66)",
              borderRadius: "50%",
              boxShadow: "0 0 20px rgba(255, 255, 153, 0.5)",
              animation: "glow 3s ease-in-out infinite alternate",
            }}
          />
          <style>{`
            @keyframes glow {
              from { box-shadow: 0 0 20px rgba(255, 255, 153, 0.5); }
              to { box-shadow: 0 0 30px rgba(255, 255, 153, 0.8); }
            }
          `}</style>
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
