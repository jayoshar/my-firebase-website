"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ArrowRight } from "lucide-react";

/**
 * @fileOverview Secondary Contact CTA with sophisticated dark glassmorphism.
 */

export function AboutContact() {
  return (
    <section id="contact-cta" className="py-32 relative overflow-hidden bg-[#050505]">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <motion.div 
          initial={{ opacity: 0, y: 50, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass p-12 md:p-24 relative overflow-hidden text-center space-y-12 rounded-[32px] border-white/5 emerging-section"
        >
          {/* Decorative background grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[size:20px_20px] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]" />
          
          <div className="space-y-6 relative z-10">
            <p className="font-mono text-[10px] text-primary tracking-[0.4em] uppercase inline-block px-8 pb-4">
              Initiate Transmission
            </p>
            <h2 className="text-4xl md:text-6xl font-headline font-black tracking-tighter uppercase leading-[0.9] text-white">
              <span className="inline-block px-8 pb-4">Ready to turn your</span> <br /> 
              <span className="text-spectrum italic inline-block px-8 pb-4">Complexity into Clarity?</span>
            </h2>
            <p className="text-white/60 text-lg font-light tracking-tight max-w-xl mx-auto px-8">
              I am currently accepting new analytical projects and strategic collaborations. Let's build something rigorously precise.
            </p>
          </div>

          <div className="flex flex-col items-center gap-8 relative z-10">
            <Button size="lg" className="h-16 px-12 text-[11px] font-bold tracking-[0.2em] uppercase group rounded-xl shadow-[0_10px_30px_rgba(59,130,246,0.3)]" asChild>
              <a href="mailto:me.jayy611@gmail.com">
                LET'S TALK <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>

            <div className="flex gap-12 pt-8 border-t border-white/5 w-full justify-center">
              {[
                { icon: Mail, label: "EMAIL", href: "mailto:me.jayy611@gmail.com" },
                { icon: Linkedin, label: "LINKEDIN", href: "#" },
                { icon: Github, label: "GITHUB", href: "#" }
              ].map((link) => (
                <a 
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-3 text-white/40 hover:text-primary transition-all group"
                >
                  <link.icon className="h-5 w-5" />
                  <span className="font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity tracking-widest uppercase">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
