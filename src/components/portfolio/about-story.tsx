"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const TIMELINE = [
  { year: "2020", title: "M.Sc. Data Science", desc: "Specialized in Artificial Intelligence and Big Data Analytics." },
  { year: "2021", title: "Lead Data Analyst @ TechCorp", desc: "Optimized marketing spend by 40% through ML modeling." },
  { year: "2022", title: "Open Source Contributor", desc: "Built interactive Viz components for popular Python libraries." },
  { year: "2023", title: "Independent Consultant", desc: "Helping startups scale their data infrastructure." }
];

export function AboutStory() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile')?.imageUrl;

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-4 relative z-10">
               <div className="relative aspect-square overflow-hidden rounded-xl bg-white/5">
                  {profileImage && (
                    <Image 
                      src={profileImage} 
                      alt="Profile" 
                      fill 
                      className="object-cover" 
                      data-ai-hint="professional profile picture"
                    />
                  )}
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
               </div>
            </div>
            {/* Background Glows */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/30 rounded-full blur-[80px]" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/30 rounded-full blur-[80px]" />
            
            {/* Floating stats card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-6 -left-6 glass-card p-4 z-20"
            >
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Projects Completed</div>
            </motion.div>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-headline font-bold mb-6">Decoding the <span className="text-primary">Human Element</span></h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I believe data is more than just numbers; it's a narrative waiting to be told. With a background in Computer Science and a passion for behavioral economics, I specialize in bridging the gap between raw datasets and actionable human insights.
              </p>
            </motion.div>

            <div className="space-y-6 pt-6">
              <h3 className="text-xl font-headline font-bold text-accent">Journey Path</h3>
              <div className="space-y-12 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                {TIMELINE.map((item, idx) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="pl-10 relative"
                  >
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-[#0b0f1a] border-2 border-primary shadow-[0_0_10px_#4f7cff] z-10" />
                    <span className="text-xs font-bold text-primary mb-1 block">{item.year}</span>
                    <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
