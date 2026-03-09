"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Calendar, Linkedin } from "lucide-react";

export function AboutContact() {
  return (
    <section id="about" className="py-32 bg-foreground text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl font-heading font-bold tracking-[0.1em]">THE <br />FOUNDATION</h2>
              <p className="text-lg font-light leading-relaxed text-white/70">
                I am a Data Analyst driven by the intersection of rigorous statistical modeling and minimalist communication. My work bridges the gap between raw complexity and strategic clarity.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-4">
                <p className="text-[10px] font-heading font-bold text-primary">CORE STACK</p>
                <ul className="text-sm font-light space-y-2 text-white/50">
                  <li>Python (Pandas/NumPy)</li>
                  <li>SQL Optimization</li>
                  <li>Tableau / D3.js</li>
                  <li>Machine Learning</li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] font-heading font-bold text-primary">STRATEGY</p>
                <ul className="text-sm font-light space-y-2 text-white/50">
                  <li>Hypothesis Testing</li>
                  <li>ETL Pipelines</li>
                  <li>A/B Testing</li>
                  <li>Predictive Modeling</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-6 pt-12">
              <a href="#" className="hover:text-primary transition-colors"><Mail className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Calendar className="h-5 w-5" /></a>
            </div>
          </div>

          <div id="contact" className="lg:col-span-7 bg-white/5 p-12 relative">
            <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-primary/40 pointer-events-none" />
            <h3 className="text-2xl font-heading font-bold mb-8">INITIATE COLLABORATION</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input placeholder="NAME" className="bg-transparent border-white/10 rounded-none h-14 font-heading text-[10px] placeholder:text-white/20 focus:border-primary transition-colors" />
                <Input type="email" placeholder="EMAIL" className="bg-transparent border-white/10 rounded-none h-14 font-heading text-[10px] placeholder:text-white/20 focus:border-primary transition-colors" />
              </div>
              <Textarea placeholder="OBJECTIVE / MESSAGE" className="bg-transparent border-white/10 rounded-none min-h-[150px] font-heading text-[10px] placeholder:text-white/20 focus:border-primary transition-colors" />
              <Button className="w-full h-14 bg-primary hover:bg-white hover:text-black rounded-none transition-all duration-300 font-heading text-xs tracking-[0.2em]">
                SEND INQUIRY
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
