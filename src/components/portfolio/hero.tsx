"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "./magnetic-button";
import { useEffect, useState } from "react";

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
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#050505] scroll-mt-0">
      <div className="container mx-auto px-6 max-w-[1200px] relative z-10 text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <p className="text-primary font-mono text-sm tracking-[0.4em] uppercase opacity-70">Hello, I'm</p>
          <h1 className="text-7xl md:text-[11rem] font-headline font-black tracking-[-0.05em] leading-[0.85] text-white">
            JAY SHARMA
          </h1>
          <div className="h-16 flex items-center justify-center">
            <p className="text-2xl md:text-4xl font-light text-white/50 tracking-tight typing-cursor">
              {text}
            </p>
          </div>
        </motion.div>

        <div className="flex flex-col items-center gap-16 pt-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-8 justify-center"
          >
            <MagneticButton className="w-full sm:w-64">
              <a 
                href="#analyses" 
                className="h-16 w-full flex items-center justify-center text-[12px] font-bold tracking-[0.3em] uppercase rounded-[8px] bg-primary text-white shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] transition-all duration-500"
              >
                Explore Work
              </a>
            </MagneticButton>
            
            <MagneticButton className="w-full sm:w-64">
              <a 
                href="#identity" 
                className="h-16 w-full flex items-center justify-center text-[12px] font-bold tracking-[0.3em] uppercase rounded-[8px] border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-500"
              >
                Identity Profile
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 15, 0] }}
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
      </div>
    </section>
  );
}
