import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, Gift, Music, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MusicPlayer } from "@/components/MusicPlayer";

const photos = [
  { src: "/attached_assets/IMG_20251010_151838_708_1764490581794.jpg", alt: "Aashika Saree Portrait", span: "col-span-1 row-span-2" },
  { src: "/attached_assets/IMG-20251115-WA0001_1764490563975.jpg", alt: "Aashika Standing", span: "col-span-1 row-span-1" },
  { src: "/attached_assets/IMG_20251115_091609_805_1764490564024.jpg", alt: "Aashika Close up", span: "col-span-1 row-span-1" },
  { src: "/attached_assets/IMG-20250704-WA0018_1764490564057.jpg", alt: "Aashika Saree Full", span: "col-span-2 row-span-2" },
  { src: "/attached_assets/IMG_20251010_151853_727_1764490581647.jpg", alt: "Aashika Shadow", span: "col-span-1 row-span-1" },
  { src: "/attached_assets/IMG-20251115-WA0005_1764490563847.jpg", alt: "Aashika Pose", span: "col-span-1 row-span-1" },
  { src: "/attached_assets/IMG_20251119_210919_828_1764490523577.jpg", alt: "Aashika Mood", span: "col-span-1 row-span-1" },
];

export default function BirthdayPage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  
  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ffb7b2', '#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ffb7b2', '#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <div className="min-h-screen bg-[#fff5f7] overflow-x-hidden font-sans selection:bg-primary/20">
      <MusicPlayer />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Abstract Background Shapes */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-r from-pink-200/30 to-rose-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-l from-pink-200/30 to-purple-200/30 rounded-full blur-3xl animate-float-delayed" />
        
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center md:text-left order-2 md:order-1"
          >
            <div className="inline-block px-4 py-1 rounded-full bg-white/50 backdrop-blur-sm border border-pink-100 text-primary text-sm font-medium mb-6 tracking-wide uppercase">
              <span className="mr-2">✨</span> It's a Special Day
            </div>
            <h1 className="font-serif text-6xl md:text-8xl leading-none text-gray-800 mb-6">
              Happy <br/>
              <span className="font-display text-primary italic">Birthday</span> <br/>
              Aashika
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-md leading-relaxed">
              To the most beautiful soul, Aashika Younjann. May your day be filled with as much joy, laughter, and magic as you bring into the world.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <Button 
                size="lg" 
                className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 shadow-lg shadow-pink-200/50 transition-all hover:scale-105"
                onClick={triggerConfetti}
              >
                <Gift className="mr-2 h-5 w-5" /> Surprise Me
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full border-primary/30 text-primary hover:bg-pink-50"
                onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Gallery
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative order-1 md:order-2"
          >
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white/50">
              <img 
                src="/attached_assets/IMG_20251010_151838_708_1764490581794.jpg" 
                alt="Aashika Main Portrait" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 max-w-[200px]"
            >
              <div className="bg-pink-100 p-2 rounded-full text-pink-500">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold">Date</p>
                <p className="text-sm font-medium text-gray-800">November 30th</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-12 -right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg"
            >
              <Heart className="text-primary fill-primary" size={24} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-4 container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-gray-800 mb-4">Captured Moments</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px]">
          {photos.map((photo, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 ${photo.span}`}
            >
              <img 
                src={photo.src} 
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Message Section */}
      <section className="py-24 px-4 bg-white relative overflow-hidden">
        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <Sparkles className="mx-auto text-primary mb-6 h-8 w-8" />
          <h2 className="font-serif text-4xl md:text-5xl text-gray-800 mb-8">A Little Note</h2>
          <Card className="p-8 md:p-12 bg-[#fffcfd] border-pink-100 shadow-xl relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-200 via-rose-300 to-pink-200" />
            <p className="font-serif text-xl md:text-2xl text-gray-600 leading-relaxed italic">
              "Wishing you a day filled with the same joy you bring to everyone around you. You are truly special, and today is all about celebrating you, Aashika."
            </p>
            <div className="mt-8 font-display text-3xl text-primary">
              With Love ❤️
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 text-sm">
        <p>Made with ❤️ for Aashika Younjann</p>
      </footer>
    </div>
  );
}
