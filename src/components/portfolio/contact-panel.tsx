"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle2, Mail, MapPin } from "lucide-react";

/**
 * @fileOverview High-fidelity Contact Panel with GPU-accelerated materialization.
 */

export function ContactPanel() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // VETERAN_LOGIC: Simulate network latency for kinetic feedback
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding scroll-mt-32 overflow-hidden bg-[#080808]">
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.98, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto rounded-[24px] overflow-hidden liquid-glass !shadow-none will-change-transform emerging-section"
        >
          <div className="grid lg:grid-cols-5">
            <div className="lg:col-span-2 p-10 bg-white/5 space-y-10 border-r border-white/10">
              <div className="space-y-4">
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter inline-block px-8 pb-4">
                  Let's connect.
                </h2>
                <p className="text-white/40 font-light leading-relaxed px-8">
                  Have a project in mind? Reach out and let's build something rigorously precise together.
                </p>
              </div>

              <div className="space-y-6 px-8">
                <div className="flex items-center gap-4 group">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Email</p>
                    <p className="font-bold text-white text-sm">me.jayy611@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Location</p>
                    <p className="font-bold text-white text-sm">Dublin, Ireland</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 p-10 relative bg-[#0a0a0a]/40 backdrop-blur-md">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest px-2" htmlFor="name">Name</label>
                        <Input id="name" placeholder="Your Name" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:bg-white/10 h-12 rounded-xl" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest px-2" htmlFor="email">Email</label>
                        <Input id="email" type="email" placeholder="email@example.com" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:bg-white/10 h-12 rounded-xl" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest px-2" htmlFor="message">Message</label>
                      <Textarea id="message" placeholder="How can I help you?" className="min-h-[120px] rounded-xl bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:bg-white/10" required />
                    </div>
                    <Button 
                      type="submit" 
                      disabled={loading}
                      size="lg"
                      className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-[0_10px_30px_rgba(59,130,246,0.3)] transition-all active:scale-[0.98]"
                    >
                      {loading ? "Sending..." : "Send Message"}
                      <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-6 py-8"
                  >
                    <div className="h-16 w-16 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center text-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter inline-block px-8 pb-4">Message Sent!</h3>
                    <p className="text-white/40 max-w-xs mx-auto text-sm leading-relaxed font-light">
                      Transmission received. I will analyze your request and provide a strategic response shortly.
                    </p>
                    <Button variant="outline" onClick={() => setIsSubmitted(false)} className="rounded-xl h-12 px-8 font-bold tracking-widest uppercase text-[10px]">
                      Send Another
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
