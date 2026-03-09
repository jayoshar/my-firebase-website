
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle2, Mail, MapPin, Linkedin, Github } from "lucide-react";

export function ContactPanel() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="glass-card overflow-hidden grid lg:grid-cols-2">
          <div className="p-12 lg:p-16 bg-primary/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <Send className="h-64 w-64 -rotate-12" />
            </div>
            
            <h2 className="text-4xl font-headline font-bold mb-8">Let's Synthesize <br /><span className="text-primary">New Insights</span></h2>
            <p className="text-muted-foreground mb-12 text-lg">
              Open for consulting, permanent roles, or speaking engagements regarding data architecture and analytics.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email Me</p>
                  <p className="font-medium">contact@dataconduit.ai</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">New York City, NY</p>
                </div>
              </div>
            </div>

            <div className="mt-16 flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 transition-all text-muted-foreground hover:text-primary">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 transition-all text-muted-foreground hover:text-primary">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="p-12 lg:p-16 relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                    <Input placeholder="John Doe" className="glass-input h-12 rounded-xl" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                    <Input type="email" placeholder="john@company.com" className="glass-input h-12 rounded-xl" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Your Message</label>
                    <Textarea placeholder="How can I help you with your data needs?" className="glass-input min-h-[150px] rounded-xl" required />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full h-14 bg-primary hover:bg-primary/90 rounded-xl text-lg font-bold shadow-[0_0_20px_rgba(79,124,255,0.3)]"
                  >
                    {loading ? "Transmitting..." : "Send Transmission"}
                    <Send className="ml-2 h-5 w-5" />
                  </Button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-6"
                >
                  <div className="h-24 w-24 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center text-accent animate-bounce">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <h3 className="text-3xl font-headline font-bold">Transmission Received</h3>
                  <p className="text-muted-foreground max-w-xs">
                    Insights have been logged. I'll reach out within one business cycle.
                  </p>
                  <Button variant="outline" onClick={() => setIsSubmitted(false)} className="glass-card">Send Another</Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
