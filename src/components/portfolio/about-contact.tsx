"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ArrowRight } from "lucide-react";

export function AboutContact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="luxury-glass p-12 md:p-24 relative overflow-hidden text-center space-y-12">
          {/* Decorative background grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[size:20px_20px] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]" />
          
          <div className="space-y-6 relative z-10">
            <p className="font-mono text-[10px] text-primary tracking-[0.4em] uppercase">Initiate Transmission</p>
            <h2 className="text-4xl md:text-6xl font-headline font-black tracking-tighter uppercase leading-[0.9] text-white">
              Ready to turn your <br />complexity into clarity?
            </h2>
            <p className="text-white/60 text-lg font-light tracking-tight max-w-xl mx-auto">
              I am currently accepting new analytical projects and strategic collaborations. Let's build something rigorously precise.
            </p>
          </div>

          <div className="flex flex-col items-center gap-8 relative z-10">
            <Button size="lg" className="h-16 px-12 text-sm font-bold tracking-[0.2em] uppercase group" asChild>
              <a href="mailto:hello@jaysharma.dev">
                LET'S TALK <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>

            <div className="flex gap-12 pt-8 border-t border-white/5 w-full justify-center">
              {[
                { icon: Mail, label: "EMAIL", href: "mailto:hello@jaysharma.dev" },
                { icon: Linkedin, label: "LINKEDIN", href: "#" },
                { icon: Github, label: "GITHUB", href: "#" }
              ].map((link) => (
                <a 
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-3 text-white/40 hover:text-primary transition-all group"
                >
                  <link.icon className="h-5 w-5" />
                  <span className="font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
