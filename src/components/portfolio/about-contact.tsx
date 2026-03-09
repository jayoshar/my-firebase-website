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
    <section id="about" className="py-32 bg-[#050505] text-white relative overflow-hidden border-t border-white/5">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[40%] h-full bg-primary/5 -skew-x-12 translate-x-1/4 pointer-events-none blur-3xl" />
      
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Content Column */}
          <div className="lg:col-span-6 space-y-16">
            <div className="space-y-8">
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
                <h2 className="text-5xl md:text-8xl font-heading font-black tracking-tighter leading-[0.85] uppercase">
                  <span className="text-white/30 block">ANALYTICAL</span>
                  <span className="text-white block">PRECISION.</span>
                </h2>
                
                <p className="text-lg font-light leading-relaxed text-white/50 max-w-lg border-l border-white/10 pl-8">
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
                <ul className="space-y-4">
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
                <ul className="space-y-4">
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
            <div className="flex gap-8 pt-4">
              {[
                { icon: Mail, label: "EMAIL", href: "mailto:hello@jaysharma.dev" },
                { icon: Linkedin, label: "LINKEDIN", href: "#" },
                { icon: Calendar, label: "SYNC", href: "#" }
              ].map((social) => (
                <a 
                  key={social.label}
                  href={social.href} 
                  className="flex items-center gap-3 text-white/20 hover:text-primary transition-all group"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                  <span className="text-[9px] font-heading font-bold tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity uppercase">{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Form Column */}
          <div id="contact" className="lg:col-span-6 bg-white/[0.02] border border-white/5 p-10 md:p-16 relative backdrop-blur-3xl group rounded-[12px] overflow-hidden">
            <div className="space-y-12 relative z-10">
              <div className="space-y-4">
                <h3 className="text-4xl font-heading font-black tracking-tight uppercase">Initiate <br />Collaboration</h3>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-[9px] font-heading font-medium tracking-[0.3em] text-white/30 uppercase">Secure Transmission Protocol Enabled</p>
                </div>
              </div>

              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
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

                <Button size="lg" className="w-full group/btn">
                  SEND INQUIRY
                  <ArrowUpRight className="ml-3 h-4 w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                </Button>
              </form>

              <div className="pt-8 border-t border-white/5 flex justify-between items-center text-[8px] font-heading tracking-[0.3em] text-white/20 uppercase">
                <span>Ref_071_Contact_Mod</span>
                <span>AVAILABILITY_SYNC: 98.4%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}