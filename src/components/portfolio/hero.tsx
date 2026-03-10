"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "./magnetic-button";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Haptics } from "@/lib/haptics";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);

  const phrases = ["Data Analyst", "Statistical Modeler", "Data Storyteller"];

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setIsAnimationComplete(true);
    }, 1200);

    return () => clearTimeout(startTimeout);
  }, []);

  useEffect(() => {
    if (!isAnimationComplete) return;

    const handleTyping = () => {
      const i = loopNum % phrases.length;
      const fullText = phrases[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 75 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, isAnimationComplete]);

  const handleCTA = () => {
    Haptics.solidClick();
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center bg-transparent overflow-hidden"
    >
      <div className="section-container relative z-10 text-center flex flex-col items-center gap-12">
        <div className="space-y-4">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-primary font-mono text-sm tracking-[0.5em] uppercase"
          >
            Tactical // Strategic Clarity
          </motion.p>
          
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ opacity: 0, y: -150 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1.4, 
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1
              }}
              className="h1-hero text-white"
            >
              JAY SHARMA
            </motion.h1>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="h-10 flex items-center justify-center"
          >
            <p className="text-xl md:text-3xl font-light text-white/40 tracking-tight typing-cursor">
              {text}
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-8 justify-center w-full max-w-xl"
        >
          <MagneticButton className="flex-1">
            <Button 
              size="lg" 
              className="w-full h-[56px] haptic-click rounded-[8px] relative overflow-hidden group bg-primary hover:bg-primary/90" 
              onClick={handleCTA}
              asChild
            >
              <a href="#analyses">
                <span className="relative z-10 text-sm font-black tracking-[0.2em] uppercase">Explore Output</span>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </a>
            </Button>
          </MagneticButton>
          
          <MagneticButton className="flex-1">
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full h-[56px] haptic-click rounded-[8px] border-white/10" 
              onClick={handleCTA}
              asChild
            >
              <a href="#identity" className="text-sm font-black tracking-[0.2em] uppercase">Identity Profile</a>
            </Button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Absolute Viewport Locked Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <a 
          href="#identity" 
          className="flex flex-col items-center gap-3 group haptic-click"
          onClick={() => Haptics.lightTap()}
          aria-label="Scroll to identity profile"
        >
          <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/20 group-hover:text-primary transition-colors duration-300">
            Scanning_Profile
          </span>
          <div className="mouse-icon">
            <div className="mouse-wheel" />
          </div>
          <ChevronDown className="h-4 w-4 text-white/10 group-hover:text-primary transition-colors duration-300 chevron-bounce" />
        </a>
      </motion.div>
    </section>
  );
}