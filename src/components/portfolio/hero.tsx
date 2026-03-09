"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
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
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1200px] relative z-10 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase">Hello, I'm</p>
          <h1 className="text-6xl md:text-9xl font-poppins font-black tracking-tight leading-none text-white">
            JAY SHARMA
          </h1>
          <div className="h-12 flex items-center justify-center">
            <p className="text-xl md:text-3xl font-light text-white/60 tracking-tight typing-cursor">
              {text}
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6 justify-center pt-8"
        >
          <Button 
            size="lg" 
            className="h-14 px-12 text-[11px] font-bold tracking-[0.2em] uppercase rounded-none bg-primary hover:bg-primary/90"
            asChild
          >
            <a href="#analyses">Explore Work</a>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="h-14 px-12 text-[11px] font-bold tracking-[0.2em] uppercase rounded-none border-white/20 hover:bg-white/5"
            asChild
          >
            <a href="#identity">Identity Profile</a>
          </Button>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/20 to-transparent" />
        <span className="text-[9px] font-mono tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}