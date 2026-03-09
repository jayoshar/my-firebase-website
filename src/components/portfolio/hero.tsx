"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "./magnetic-button";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const phrases = ["Data Analyst", "Statistical Modeler", "Data Storyteller"];

  useEffect(() => {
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
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="home" className="relative h-screen flex flex-col items-center justify-center bg-[#050505] overflow-hidden">
      <div className="section-container relative z-10 text-center flex flex-col items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <p className="text-primary font-mono text-sm tracking-[0.4em] uppercase opacity-70">Hello, I'm</p>
          <h1 className="text-7xl md:text-[11rem] font-black tracking-[-0.05em] leading-[0.85] text-white">
            JAY SHARMA
          </h1>
          <div className="h-12 flex items-center justify-center">
            <p className="text-2xl md:text-4xl font-light text-white/50 tracking-tight typing-cursor">
              {text}
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-8 justify-center w-full max-w-2xl"
        >
          <MagneticButton className="flex-1">
            <Button size="lg" className="w-full h-[52px]" asChild>
              <a href="#analyses">Explore Work</a>
            </Button>
          </MagneticButton>
          
          <MagneticButton className="flex-1">
            <Button variant="outline" size="lg" className="w-full h-[52px]" asChild>
              <a href="#identity">Identity Profile</a>
            </Button>
          </MagneticButton>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 16, 0] }}
          transition={{ 
            opacity: { delay: 1, duration: 1 },
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
          className="text-white/20 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] font-mono tracking-[0.5em] uppercase opacity-50">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}