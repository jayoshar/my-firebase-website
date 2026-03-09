
"use client";

import { motion } from "framer-motion";
import { 
  BarChart, Bar, ResponsiveContainer, XAxis, YAxis, 
  Tooltip, Cell, PieChart, Pie, AreaChart, Area 
} from "recharts";
import { Database, Code, LineChart, PieChart as PieIcon, Cpu, Calculator } from "lucide-react";

const SKILLS = [
  { name: "Python", icon: Code, level: 90, color: "#4f7cff", type: "bar", data: [{ v: 40 }, { v: 70 }, { v: 90 }] },
  { name: "SQL", icon: Database, level: 95, color: "#7c4dff", type: "area", data: [{ v: 30 }, { v: 60 }, { v: 95 }] },
  { name: "ML Models", icon: Cpu, level: 85, color: "#2df3ff", type: "pie", data: [{ name: "A", value: 85 }, { name: "B", value: 15 }] },
  { name: "Statistics", icon: Calculator, level: 80, color: "#4f7cff", type: "bar", data: [{ v: 50 }, { v: 60 }, { v: 80 }] },
  { name: "Viz Tooling", icon: LineChart, level: 92, color: "#7c4dff", type: "area", data: [{ v: 20 }, { v: 55 }, { v: 92 }] },
  { name: "Excel", icon: PieIcon, level: 88, color: "#2df3ff", type: "pie", data: [{ name: "A", value: 88 }, { name: "B", value: 12 }] },
];

export function SkillsDashboard() {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-headline font-bold mb-4"
          >
            The Analytical <span className="text-primary">Engine</span>
          </motion.h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive suite of tools and methodologies leveraged to transform raw data into strategic intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 group hover:border-primary/50 transition-all cursor-default"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                  <skill.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="text-2xl font-bold text-foreground/80">{skill.level}%</span>
              </div>
              
              <h3 className="text-xl font-headline font-semibold mb-4">{skill.name}</h3>

              <div className="h-32 w-full opacity-60 group-hover:opacity-100 transition-opacity">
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
                      <Area type="monotone" dataKey="v" stroke={skill.color} fillOpacity={1} fill={`url(#grad-${idx})`} />
                    </AreaChart>
                  ) : (
                    <PieChart>
                      <Pie
                        data={skill.data}
                        innerRadius={30}
                        outerRadius={45}
                        paddingAngle={5}
                        dataKey="value"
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
