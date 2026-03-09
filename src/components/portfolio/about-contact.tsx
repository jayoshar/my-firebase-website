
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Calendar, Linkedin, ArrowUpRight } from "lucide-react";

export function AboutContact() {
  return (
    <section id="about" className="py-40 bg-[#050505] text-white relative overflow-hidden">
      {/* Strategic Background Element */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-primary/5 -skew-x-12 translate-x-1/4 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-24 items-start">
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 text-primary"
              >
                <div className="h-px w-8 bg-primary" />
                <span className="text-[10px] font-heading font-bold tracking-[0.4em] uppercase">The Foundation</span>
              </motion.div>
              
              <h2 className="text-6xl md:text-7xl font-heading font-black tracking-tighter leading-[0.9]">
                ANALYTICAL <br />
                <span className="text-primary italic">PRECISION.</span>
              </h2>
              
              <p className="text-lg font-light leading-relaxed text-white/60 max-w-md">
                I am a Data Analyst driven by the intersection of rigorous statistical modeling and minimalist communication. My work bridges the gap between raw complexity and strategic clarity.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-12 pt-8 border-t border-white/10">
              <div className="space-y-4">
                <p className="text-[10px] font-heading font-bold text-primary tracking-[0.2em] uppercase">Core Stack</p>
                <ul className="text-sm font-light space-y-3 text-white/40">
                  <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                    <div className="h-1 w-1 rounded-full bg-primary" /> Python (Pandas/NumPy)
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                    <div className="h-1 w-1 rounded-full bg-primary" /> SQL Optimization
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                    <div className="h-1 w-1 rounded-full bg-primary" /> Tableau / D3.js
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                    <div className="h-1 w-1 rounded-full bg-primary" /> Machine Learning
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] font-heading font-bold text-primary tracking-[0.2em] uppercase">Strategy</p>
                <ul className="text-sm font-light space-y-3 text-white/40">
                  <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                    <div className="h-1 w-1 rounded-full bg-primary" /> Hypothesis Testing
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                    <div className="h-1 w-1 rounded-full bg-primary" /> ETL Pipelines
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                    <div className="h-1 w-1 rounded-full bg-primary" /> A/B Testing
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                    <div className="h-1 w-1 rounded-full bg-primary" /> Predictive Modeling
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex gap-8 pt-12">
              <a href="mailto:hello@jaysharma.dev" className="text-white/40 hover:text-primary transition-all hover:-translate-y-1">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-primary transition-all hover:-translate-y-1">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-primary transition-all hover:-translate-y-1">
                <Calendar className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div id="contact" className="lg:col-span-7 bg-white/[0.02] border border-white/5 p-12 md:p-20 relative backdrop-blur-3xl group">
            <div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-primary/20 pointer-events-none transition-all group-hover:w-40 group-hover:h-40" />
            
            <div className="space-y-10">
              <div className="space-y-4">
                <h3 className="text-3xl font-heading font-bold tracking-tight">INITIATE COLLABORATION</h3>
                <p className="text-xs font-heading font-medium tracking-[0.2em] text-white/30 uppercase">Secure Transmission Protocol Enabled</p>
              </div>

              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[8px] font-heading font-bold text-primary tracking-[0.3em] uppercase ml-1">Identity_Name</label>
                    <Input 
                      placeholder="ENTER FULL NAME" 
                      className="bg-transparent border-white/10 rounded-none h-14 font-heading text-[10px] placeholder:text-white/10 focus:border-primary transition-all focus:ring-0 focus:bg-white/[0.02]" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[8px] font-heading font-bold text-primary tracking-[0.3em] uppercase ml-1">Comm_Link</label>
                    <Input 
                      type="email" 
                      placeholder="ENTER EMAIL ADDRESS" 
                      className="bg-transparent border-white/10 rounded-none h-14 font-heading text-[10px] placeholder:text-white/10 focus:border-primary transition-all focus:ring-0 focus:bg-white/[0.02]" 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[8px] font-heading font-bold text-primary tracking-[0.3em] uppercase ml-1">Objective_Statement</label>
                  <Textarea 
                    placeholder="DESCRIBE PROJECT PARAMETERS" 
                    className="bg-transparent border-white/10 rounded-none min-h-[160px] font-heading text-[10px] placeholder:text-white/10 focus:border-primary transition-all focus:ring-0 focus:bg-white/[0.02] resize-none" 
                  />
                </div>

                <Button className="w-full h-16 bg-primary hover:bg-white hover:text-black rounded-none transition-all duration-500 font-heading text-xs tracking-[0.4em] group/btn">
                  SEND INQUIRY
                  <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                </Button>
              </form>

              <div className="pt-12 border-t border-white/5 flex justify-between items-center text-[8px] font-heading tracking-[0.2em] text-white/20">
                <span>REF_071_CONTACT_MOD</span>
                <span>AVAILABILITY_SYNC: 98.4%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
