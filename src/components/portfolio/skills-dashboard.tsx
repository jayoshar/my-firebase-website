"use client";

import { motion } from "framer-motion";
import { 
  BarChart, Bar, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from "recharts";
import { Database, Code, LineChart, Cpu, Calculator, Zap } from "lucide-react";

const SKILLS = [
  { name: "Python / AI", icon: Code, level: 94, color: "#fbbf24", type: "bar", data: [{ v: 30 }, { v: 60 }, { v: 94 }] },
  { name: "SQL Architecture", icon: Database, level: 98, color: "#f59e0b", type: "area", data: [{ v: 20 }, { v: 50 }, { v: 98 }] },
  { name: "Neural Modeling", icon: Cpu, level: 88, color: "#d97706", type: "pie", data: [{ name: "A", value: 88 }, { name: "B", value: 12 }] },
  { name: "Predictive Analytics", icon: Calculator, level: 92, color: "#fbbf24", type: "bar", data: [{ v: 40 }, { v: 70 }, { v: 92 }] },
  { name: "Visualization", icon: LineChart, level: 96, color: "#f59e0b", type: "area", data: [{ v: 30 }, { v: 65 }, { v: 96 }] },
  { name: "MLOps / DevOps", icon: Zap, level: 85, color: "#d97706", type: "pie", data: [{ name: "A", value: 85 }, { name: "B", value: 15 }] },
];

export function SkillsDashboard() {
  return (
    <section id="skills" className="py-48 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-32 flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="space-y-6">
            <div className="tech-label opacity-40">System Capabilities // Core Engine</div>
            <h2 className="text-6xl md:text-8xl font-headline font-bold tracking-[-0.05em] luxury-text-gradient">
              STRATEGIC <br /><span className="text-accent italic font-light">EXPERTISE</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-lg font-light leading-relaxed">
            Our technical stack is built for scale, resilience, and high-fidelity insights. Each component is a precision tool in our data arsenal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="luxury-card p-14 group"
            >
              <div className="flex justify-between items-start mb-20">
                <div className="space-y-4">
                  <div className="h-14 w-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-700">
                    <skill.icon className="h-6 w-6" />
                  </div>
                  <h3 className="tech-label text-white/90">{skill.name}</h3>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <span className="font-code text-xs text-accent/60">VAL_OUT</span>
                   <span className="font-headline text-3xl font-bold text-white">{skill.level}%</span>
                </div>
              </div>

              <div className="h-32 w-full grayscale group-hover:grayscale-0 transition-all duration-1000 opacity-20 group-hover:opacity-100">
                <ResponsiveContainer width="100%" height="100%">
                  {skill.type === 'bar' ? (
                    <BarChart data={skill.data}>
                      <Bar dataKey="v" fill={skill.color} radius={[2, 2, 0, 0]} />
                    </BarChart>
                  ) : skill.type === 'area' ? (
                    <AreaChart data={skill.data}>
                      <defs>
                        <linearGradient id={`grad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={skill.color} stopOpacity={0.4}/>
                          <stop offset="95%" stopColor={skill.color} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="v" stroke={skill.color} fill={`url(#grad-${idx})`} strokeWidth={1.5} />
                    </AreaChart>
                  ) : (
                    <PieChart>
                      <Pie
                        data={skill.data}
                        innerRadius={35}
                        outerRadius={50}
                        paddingAngle={8}
                        dataKey="value"
                        stroke="none"
                      >
                        <Cell fill={skill.color} />
                        <Cell fill="rgba(255,255,255,0.02)" />
                      </Pie>
                    </PieChart>
                  )}
                </ResponsiveContainer>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}