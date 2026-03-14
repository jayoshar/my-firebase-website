"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, Cell, CartesianGrid } from "recharts";
import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";

/**
 * @fileOverview Data Dynamics interactive section.
 * Standardized layout: section-padding (80px), section-container (1200px), gap-6 (24px).
 */

const DATA = [
  { name: 'JAN', value: 400, trend: 240 },
  { name: 'FEB', value: 300, trend: 139 },
  { name: 'MAR', value: 200, trend: 980 },
  { name: 'APR', value: 278, trend: 390 },
  { name: 'MAY', value: 189, trend: 480 },
  { name: 'JUN', value: 239, trend: 380 },
];

export function InteractiveDemo() {
  const [chartType, setChartType] = useState<'bar' | 'area'>('bar');

  return (
    <section id="demo" className="section-padding bg-foreground/5 relative overflow-hidden border-y border-white/[0.03]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:60px_60px] opacity-[0.03] pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50, filter: "blur(15px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-primary">
                <Activity className="h-4 w-4" />
                <span className="text-[10px] font-mono font-bold tracking-[0.3em] uppercase">DYNAMIC ANALYTICS</span>
              </div>
              <h2 className="h2-section">
                <span className="inline-block px-8 pb-4">DATA</span> <br /><span className="text-spectrum italic font-light inline-block px-8 pb-4">DYNAMICS</span>
              </h2>
              <p className="text-white/40 font-light leading-[1.2] text-lg max-w-sm px-8">
                High-fidelity volatility modeling. This dashboard demonstrates the bridge between raw telemetry and strategic awareness.
              </p>
            </div>
            
            <div className="flex gap-2 p-1 bg-background liquid-glass w-fit border border-foreground/5 shadow-xl ml-8">
              <Button 
                onClick={() => setChartType('bar')}
                variant={chartType === 'bar' ? 'default' : 'ghost'}
                size="sm"
                className="font-mono text-[10px] tracking-[0.2em]"
              >
                DISTRIBUTION
              </Button>
              <Button 
                onClick={() => setChartType('area')}
                variant={chartType === 'area' ? 'default' : 'ghost'}
                size="sm"
                className="font-mono text-[10px] tracking-[0.2em]"
              >
                TRENDLINE
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 liquid-glass p-8 md:p-12 h-[450px] relative overflow-hidden group border border-foreground/10 bg-background/40 shadow-2xl backdrop-blur-3xl"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />
            
            <AnimatePresence mode="wait">
              {chartType === 'bar' ? (
                <motion.div
                  key="bar"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="w-full h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DATA}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(136, 136, 136, 0.1)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: 'currentColor', opacity: 0.4}} dy={15} />
                      <YAxis hide />
                      <Tooltip 
                        cursor={{fill: 'currentColor', opacity: 0.05}}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-background border border-foreground/10 p-4 shadow-2xl rounded-[8px] font-mono text-[10px]">
                                <p className="text-primary mb-1 tracking-widest">{payload[0].payload.name}</p>
                                <p className="text-2xl font-black tracking-tighter">{payload[0].value}</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                        {DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index % 2 === 0 ? 'hsl(var(--primary))' : 'hsl(var(--foreground))'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              ) : (
                <motion.div
                  key="area"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="w-full h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={DATA}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(136, 136, 136, 0.1)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: 'currentColor', opacity: 0.4}} dy={15} />
                      <YAxis hide />
                      <Tooltip 
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-background border border-foreground/10 p-4 shadow-2xl rounded-[8px] font-mono text-[10px]">
                                <p className="text-primary mb-1 tracking-widest">{payload[0].payload.name}</p>
                                <p className="text-2xl font-black tracking-tighter">{payload[0].value}</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="trend" 
                        stroke="hsl(var(--primary))" 
                        fill="hsl(var(--primary))" 
                        fillOpacity={0.15} 
                        strokeWidth={4} 
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}