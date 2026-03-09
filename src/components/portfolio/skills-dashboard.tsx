"use client";

import { motion } from "framer-motion";
import { 
  BarChart, Bar, ResponsiveContainer, XAxis, YAxis, 
  Tooltip, Cell, PieChart, Pie, AreaChart, Area 
} from "recharts";
import { Database, Code, LineChart, PieChart as PieIcon, Cpu, Calculator } from "lucide-react";

const SKILLS = [
  { name: "Python", icon: Code, level: 90, color: "#2563eb", type: "bar", data: [{ v: 40 }, { v: 70 }, { v: 90 }] },
  { name: "SQL", icon: Database, level: 95, color: "#3b82f6", type: "area", data: [{ v: 30 }, { v: 60 }, { v: 95 }] },
  { name: "ML Models", icon: Cpu, level: 85, color: "#f97316", type: "pie", data: [{ name: "A", value: 85 }, { name: "B", value: 15 }] },
  { name: "Statistics", icon: Calculator, level: 80, color: "#2563eb", type: "bar", data: [{ v: 50 }, { v: 60 }, { v: 80 }] },
  { name: "Viz Tooling", icon: LineChart, level: 92, color: "#3b82f6", type: "area", data: [{ v: 20 }, { v: 55 }, { v: 92 }] },
  { name: "Automation", icon: Zap, level: 88, color: "#f97316", type: "pie", data: [{ name: "A", value: 88 }, { name: "B", value: 12 }] },
];

import { Zap } from "lucide-react";

export function SkillsDashboard() {
  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-20 space-y-4">
          <div className="tech-label">Capabilities Dashboard</div>
          <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter">
            THE <span className="text-muted-foreground">ENGINE</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="cmf-border p-10 group"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="space-y-1">
                  <skill.icon className="h-5 w-5 text-primary mb-4" />
                  <h3 className="text-sm font-bold uppercase tracking-widest">{skill.name}</h3>
                </div>
                <span className="font-code text-xs text-muted-foreground">{skill.level}%</span>
              </div>

              <div className="h-24 w-full grayscale group-hover:grayscale-0 transition-all duration-500 opacity-50 group-hover:opacity-100">
                <ResponsiveContainer width="100%" height="100%">
                  {skill.type === 'bar' ? (
                    <BarChart data={skill.data}>
                      <Bar dataKey="v" fill={skill.color} radius={0} />
                    </BarChart>
                  ) : skill.type === 'area' ? (
                    <AreaChart data={skill.data}>
                      <Area type="monotone" dataKey="v" stroke={skill.color} fill={skill.color} fillOpacity={0.2} strokeWidth={2} />
                    </AreaChart>
                  ) : (
                    <PieChart>
                      <Pie
                        data={skill.data}
                        innerRadius={25}
                        outerRadius={35}
                        paddingAngle={0}
                        dataKey="value"
                        stroke="none"
                      >
                        <Cell fill={skill.color} />
                        <Cell fill="rgba(255,255,255,0.05)" />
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