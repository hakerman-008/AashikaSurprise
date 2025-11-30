import { useEffect, useState, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function MusicPlayer() {
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Attempt autoplay on mount
    const playAudio = async () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.5;
        try {
          await audioRef.current.play();
        } catch (err) {
          console.log("Autoplay blocked by browser, waiting for interaction", err);
          // Fallback: Add a one-time click listener to document to start audio
          const handleInteraction = () => {
            audioRef.current?.play();
            document.removeEventListener('click', handleInteraction);
          };
          document.addEventListener('click', handleInteraction);
        }
      }
    };
    playAudio();
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed bottom-4 right-4 z-50"
    >
      <audio
        ref={audioRef}
        src="/audio/happy_birthday_song.mp3"
        loop
        autoPlay
      />

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 text-primary/50 hover:text-primary transition-all"
        onClick={toggleMute}
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
      </Button>
    </motion.div>
  );
}
