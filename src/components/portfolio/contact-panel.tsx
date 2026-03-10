"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle2, Mail, MapPin } from "lucide-react";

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
    <section id="contact" className="py-32 scroll-mt-32">
      <div className="section-container">
        <div className="max-w-5xl mx-auto rounded-[12px] overflow-hidden bg-white/[0.02] border border-white/5">
          <div className="grid lg:grid-cols-5">
            <div className="lg:col-span-2 p-12 bg-primary/5 space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-white">Let's connect.</h2>
                <p className="text-muted-foreground font-light">
                  Have a project in mind? Reach out and let's build something amazing together.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Email</p>
                    <p className="font-bold text-white">hello@jaysharma.dev</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Location</p>
                    <p className="font-bold text-white">Mumbai, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 p-12 relative">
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
                        <label className="text-sm font-medium text-white/60" htmlFor="name">Name</label>
                        <Input id="name" placeholder="Your Name" className="bg-white/5 border-white/10 text-white placeholder:text-white/20" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-white/60" htmlFor="email">Email</label>
                        <Input id="email" type="email" placeholder="email@example.com" className="bg-white/5 border-white/10 text-white placeholder:text-white/20" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/60" htmlFor="message">Message</label>
                      <Textarea id="message" placeholder="How can I help you?" className="min-h-[150px] rounded-[8px] bg-white/5 border-white/10 text-white placeholder:text-white/20" required />
                    </div>
                    <Button 
                      type="submit" 
                      disabled={loading}
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold"
                    >
                      {loading ? "Sending..." : "Send Message"}
                      <Send className="ml-2 h-5 w-5" />
                    </Button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
                  >
                    <div className="h-20 w-20 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center text-green-500">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <h3 className="text-3xl font-bold text-white">Message Sent!</h3>
                    <p className="text-muted-foreground max-w-xs mx-auto">
                      Thanks for reaching out. I'll get back to you as soon as possible.
                    </p>
                    <Button variant="outline" onClick={() => setIsSubmitted(false)}>Send Another</Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}