
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutStory() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile')?.imageUrl;

  return (
    <section id="about" className="py-20 scroll-mt-32">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-square max-w-md mx-auto lg:mx-0"
        >
          <div className="absolute inset-0 bg-primary/20 rounded-3xl rotate-6 -z-10" />
          <div className="relative h-full w-full rounded-3xl overflow-hidden border border-white/10">
            {profileImage && (
              <Image 
                src={profileImage} 
                alt="Jay Sharma" 
                fill 
                className="object-cover"
                data-ai-hint="smiling man portrait"
              />
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h4 className="text-primary font-bold uppercase tracking-widest text-sm">My Story</h4>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Crafting code with <br />passion and precision.
            </h2>
          </div>
          
          <div className="space-y-6 text-muted-foreground text-lg font-light leading-relaxed">
            <p>
              I'm a developer who loves the challenge of turning complex problems into simple, beautiful digital solutions. With a background in computer science and a keen eye for design, I bridge the gap between aesthetics and functionality.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing my journey through technical writing. I believe in continuous learning and the power of collaboration.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-4">
            <div>
              <h3 className="text-3xl font-bold text-white">4+</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Years Exp.</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white">50+</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Projects</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white">20+</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Clients</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
