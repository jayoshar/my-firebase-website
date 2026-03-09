
"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layout, Smartphone, Globe, Cpu } from "lucide-react";

const SKILLS = [
  { name: "Frontend", icon: Layout, techs: ["React", "Next.js", "Tailwind", "TypeScript"] },
  { name: "Backend", icon: Database, techs: ["Node.js", "Express", "PostgreSQL", "Firebase"] },
  { name: "Mobile", icon: Smartphone, iconColor: "text-blue-400", techs: ["React Native", "Expo", "Fastlane"] },
  { name: "DevOps", icon: Cpu, techs: ["Docker", "AWS", "CI/CD", "Vercel"] },
  { name: "Languages", icon: Code2, techs: ["JavaScript", "Python", "Go", "Ruby"] },
  { name: "Other", icon: Globe, techs: ["GraphQL", "REST", "Socket.io", "Redis"] },
];

export function SkillsDashboard() {
  return (
    <section id="skills" className="py-20 scroll-mt-32">
      <div className="text-center space-y-4 mb-20">
        <h4 className="text-primary font-bold uppercase tracking-widest text-sm">Expertise</h4>
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Technical Toolbox</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS.map((skill, idx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-primary/30 transition-all group"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <skill.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">{skill.name}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {skill.techs.map(tech => (
                <span key={tech} className="px-3 py-1.5 rounded-lg bg-white/5 text-xs text-white/60 font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
