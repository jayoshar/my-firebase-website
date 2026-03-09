"use client";

import { motion } from "framer-motion";
import { 
  BarChart, Bar, ResponsiveContainer, XAxis, YAxis, 
  Tooltip, Cell, PieChart, Pie, AreaChart, Area 
} from "recharts";
import { Database, Code, LineChart, Cpu, Calculator, Zap } from "lucide-react";

const SKILLS = [
  { name: "Python", icon: Code, level: 90, color: "#eab308", type: "bar", data: [{ v: 40 }, { v: 70 }, { v: 90 }] },
  { name: "SQL", icon: Database, level: 95, color: "#fbbf24", type: "area", data: [{ v: 30 }, { v: 60 }, { v: 95 }] },
  { name: "ML Models", icon: Cpu, level: 85, color: "#d97706", type: "pie", data: [{ name: "A", value: 85 }, { name: "B", value: 15 }] },
  { name: "Statistics", icon: Calculator, level: 80, color: "#eab308", type: "bar", data: [{ v: 50 }, { v: 60 }, { v: 80 }] },
  { name: "Viz Tooling", icon: LineChart, level: 92, color: "#fbbf24", type: "area", data: [{ v: 20 }, { v: 55 }, { v: 92 }] },
  { name: "Automation", icon: Zap, level: 88, color: "#d97706", type: "pie", data: [{ name: "A", value: 88 }, { name: "B", value: 12 }] },
];

export function SkillsDashboard() {
  return (
    <section id="skills" className="py-40 px-6 relative bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-24 space-y-6">
          <div className="tech-label opacity-60">System Capabilities // Core Engine</div>
          <h2 className="text-5xl md:text-7xl font-headline font-bold tracking-[-0.05em] luxury-text-gradient">
            TECHNICAL <br /><span className="text-accent/80">MASTERY</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="luxury-card p-12 group hover:bg-white/[0.04]"
            >
              <div className="flex justify-between items-start mb-16">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-2xl bg-white/[0.03] flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-500">
                    <skill.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/90">{skill.name}</h3>
                </div>
                <span className="font-code text-[10px] text-accent/60 font-medium">{skill.level}%</span>
              </div>

              <div className="h-28 w-full grayscale group-hover:grayscale-0 transition-all duration-700 opacity-30 group-hover:opacity-100">
                <ResponsiveContainer width="100%" height="100%">
                  {skill.type === 'bar' ? (
                    <BarChart data={skill.data}>
                      <Bar dataKey="v" fill={skill.color} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  ) : skill.type === 'area' ? (
                    <AreaChart data={skill.data}>
                      <defs>
                        <linearGradient id={`grad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={skill.color} stopOpacity={0.3}/>
                          <stop offset="95%" stopColor={skill.color} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="v" stroke={skill.color} fill={`url(#grad-${idx})`} strokeWidth={1} />
                    </AreaChart>
                  ) : (
                    <PieChart>
                      <Pie
                        data={skill.data}
                        innerRadius={30}
                        outerRadius={45}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        <Cell fill={skill.color} />
                        <Cell fill="rgba(255,255,255,0.03)" />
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