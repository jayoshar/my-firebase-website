"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Calendar, Linkedin, ArrowUpRight, ShieldCheck, Globe } from "lucide-react";

const STACK = [
  "Python (Pandas/NumPy)",
  "SQL Optimization",
  "Tableau / D3.js",
  "Machine Learning"
];

const STRATEGY = [
  "Hypothesis Testing",
  "ETL Pipelines",
  "A/B Testing",
  "Predictive Modeling"
];

export function AboutContact() {
  return (
    <section id="about" className="py-40 bg-[#050505] text-white relative overflow-hidden border-t border-white/5">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[40%] h-full bg-primary/5 -skew-x-12 translate-x-1/4 pointer-events-none blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Content Column */}
          <div className="lg:col-span-5 space-y-20">
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 text-primary"
              >
                <div className="h-[1px] w-12 bg-primary" />
                <span className="text-[10px] font-heading font-bold tracking-[0.5em] uppercase">The Foundation</span>
              </motion.div>
              
              <div className="space-y-8">
                <h2 className="text-6xl md:text-[10rem] font-heading font-black tracking-tighter leading-[0.8] uppercase select-none luxury-text-gradient bg-gradient-to-br from-white to-white/30 bg-clip-text text-transparent">
                  ANALYTICAL <br />
                  <span className="text-primary italic relative">
                    PRECISION.
                    <motion.span 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      className="absolute -bottom-2 left-0 h-2 md:h-4 bg-primary/20 -z-10"
                    />
                  </span>
                </h2>
                
                <p className="text-xl font-light leading-relaxed text-white/50 max-w-md border-l border-white/10 pl-8">
                  I am a Data Analyst driven by the intersection of rigorous statistical modeling and minimalist communication. My work bridges the gap between raw complexity and strategic clarity.
                </p>
              </div>
            </div>

            {/* Matrix Section */}
            <div className="grid grid-cols-2 gap-12 pt-12 border-t border-white/5">
              <div className="space-y-8">
                <div className="flex items-center gap-2">
                  <Globe className="h-3 w-3 text-primary" />
                  <p className="text-[10px] font-heading font-bold text-primary tracking-[0.3em] uppercase">Core Stack</p>
                </div>
                <ul className="space-y-5">
                  {STACK.map((item) => (
                    <li key={item} className="text-[11px] font-light text-white/40 flex items-center gap-3 group cursor-default">
                      <div className="h-[1px] w-3 bg-white/10 group-hover:w-6 group-hover:bg-primary transition-all duration-300" />
                      <span className="group-hover:text-white transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-3 w-3 text-primary" />
                  <p className="text-[10px] font-heading font-bold text-primary tracking-[0.3em] uppercase">Strategy</p>
                </div>
                <ul className="space-y-5">
                  {STRATEGY.map((item) => (
                    <li key={item} className="text-[11px] font-light text-white/40 flex items-center gap-3 group cursor-default">
                      <div className="h-[1px] w-3 bg-white/10 group-hover:w-6 group-hover:bg-primary transition-all duration-300" />
                      <span className="group-hover:text-white transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-10 pt-4">
              {[
                { icon: Mail, label: "EMAIL", href: "mailto:hello@jaysharma.dev" },
                { icon: Linkedin, label: "LINKEDIN", href: "#" },
                { icon: Calendar, label: "SYNC", href: "#" }
              ].map((social) => (
                <a 
                  key={social.label}
                  href={social.href} 
                  className="flex items-center gap-3 text-white/20 hover:text-primary transition-all group"
                >
                  <social.icon className="h-4 w-4" />
                  <span className="text-[9px] font-heading font-bold tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity uppercase">{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Form Column */}
          <div id="contact" className="lg:col-span-7 bg-white/[0.01] border border-white/5 p-10 md:p-16 lg:p-24 relative backdrop-blur-3xl group overflow-hidden">
            {/* Corner Accents */}
            <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-primary/20 pointer-events-none transition-all group-hover:w-32 group-hover:h-32" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border-b border-l border-white/5 pointer-events-none" />
            
            <div className="space-y-12 relative z-10">
              <div className="space-y-4">
                <h3 className="text-4xl font-heading font-black tracking-tight uppercase">Initiate <br />Collaboration</h3>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-[9px] font-heading font-medium tracking-[0.3em] text-white/30 uppercase">Secure Transmission Active</p>
                </div>
              </div>

              <form className="space-y-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-[9px] font-heading font-bold text-primary tracking-[0.4em] uppercase opacity-60">Identity_Name</label>
                    <Input 
                      placeholder="ENTER FULL NAME" 
                      className="bg-transparent border-white/10 border-x-0 border-t-0 rounded-none h-12 px-0 font-heading text-[10px] placeholder:text-white/10 focus:border-primary transition-all focus:ring-0" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[9px] font-heading font-bold text-primary tracking-[0.4em] uppercase opacity-60">Comm_Link</label>
                    <Input 
                      type="email" 
                      placeholder="ENTER EMAIL ADDRESS" 
                      className="bg-transparent border-white/10 border-x-0 border-t-0 rounded-none h-12 px-0 font-heading text-[10px] placeholder:text-white/10 focus:border-primary transition-all focus:ring-0" 
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[9px] font-heading font-bold text-primary tracking-[0.4em] uppercase opacity-60">Objective_Statement</label>
                  <Textarea 
                    placeholder="DESCRIBE PROJECT PARAMETERS" 
                    className="bg-transparent border-white/10 border-x-0 border-t-0 rounded-none min-h-[140px] px-0 font-heading text-[10px] placeholder:text-white/10 focus:border-primary transition-all focus:ring-0 resize-none" 
                  />
                </div>

                <Button className="w-full h-18 bg-white text-black hover:bg-primary hover:text-white rounded-none transition-all duration-700 font-heading text-[11px] tracking-[0.5em] font-black group/btn">
                  SEND INQUIRY
                  <ArrowUpRight className="ml-3 h-4 w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                </Button>
              </form>

              <div className="pt-12 border-t border-white/5 flex justify-between items-center text-[8px] font-heading tracking-[0.3em] text-white/20 uppercase">
                <span>Ref_071_Contact_Mod</span>
                <span>Operational_Status: Optimal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
