import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FireworksNightSky } from "@/components/FireworksNightSky";

// Updated paths to point to public/images
const photos = [
  { src: "/images/IMG_20251010_151838_708_1764490581794.jpg", span: "col-span-1 row-span-2" },
  { src: "/images/IMG-20251115-WA0001_1764490563975.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/IMG_20251115_091609_805_1764490564024.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/IMG-20250704-WA0018_1764490564057.jpg", span: "col-span-2 row-span-2" },
  { src: "/images/IMG_20251010_151853_727_1764490581647.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/IMG-20251115-WA0005_1764490563847.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/IMG_20251119_210919_828_1764490523577.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/IMG-20251115-WA0012_1764491276360.jpg", span: "col-span-1 row-span-1" },
];

function FallingSnow() {
  // Creating a sparse, gentle snow/petal effect
  const particles = Array.from({ length: 20 }); // Reduced count for "lil less"
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            y: -20, 
            x: Math.random() * window.innerWidth, 
            opacity: 0,
            rotate: 0
          }}
          animate={{ 
            y: window.innerHeight + 20, 
            x: `calc(${Math.random() * 100}vw + ${Math.random() * 50 - 25}px)`,
            opacity: [0, 0.8, 0],
            rotate: 360
          }}
          transition={{ 
            duration: 10 + Math.random() * 10, 
            repeat: Infinity, 
            delay: Math.random() * 10,
            ease: "linear"
          }}
          className="absolute text-pink-200/40"
        >
          {i % 3 === 0 ? <Heart size={12} fill="currentColor" /> : <div className="w-2 h-2 bg-white rounded-full blur-[1px]" />}
        </motion.div>
      ))}
    </div>
  );
}

export default function BirthdayPage() {
  const { scrollYProgress } = useScroll();
  const [showFireworks, setShowFireworks] = useState(false);
  
  return (
    <div className="min-h-screen bg-[#fff5f7] overflow-x-hidden font-sans selection:bg-primary/20">
      <FireworksNightSky isOpen={showFireworks} onClose={() => setShowFireworks(false)} />
      <FallingSnow />
      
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
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full border-primary/30 text-primary hover:bg-pink-50 px-8"
              onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Gallery
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative order-1 md:order-2"
          >
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white/50">
              <img 
                src="/images/IMG_20251010_151838_708_1764490581794.jpg" 
                alt="Aashika" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Elements */}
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
                alt=""
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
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

      {/* Click Here Button Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-pink-50 relative overflow-hidden">
        <div className="container mx-auto text-center">
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFireworks(true)}
            className="px-12 py-4 bg-gradient-to-r from-primary via-rose-400 to-pink-500 text-white font-bold text-lg md:text-xl rounded-full shadow-2xl hover:shadow-3xl transform transition-all duration-300 mb-6"
          >
            ✨ Click Here ✨
          </motion.button>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm mt-4"
          >
            Launch fireworks to celebrate!
          </motion.p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 text-sm bg-white">
        <p>Made with ❤️ for Aashika Younjann</p>
      </footer>
    </div>
  );
}
