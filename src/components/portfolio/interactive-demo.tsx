"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, Cell, CartesianGrid } from "recharts";
import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";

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
    <section id="demo" className="py-32 bg-foreground/5 relative overflow-hidden">
      {/* Background Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:60px_60px] opacity-[0.03] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-primary">
                <Activity className="h-4 w-4" />
                <span className="text-[10px] font-heading font-bold tracking-[0.3em]">DYNAMIC ANALYTICS</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-heading font-bold tracking-tighter leading-[0.9]">
                DATA <br /><span className="text-primary italic">DYNAMICS</span>
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed text-lg max-w-sm">
                High-fidelity volatility modeling. This dashboard demonstrates the bridge between raw telemetry and strategic awareness.
              </p>
            </div>
            
            <div className="flex gap-4 p-1 bg-background luxury-glass w-fit border border-foreground/5 shadow-xl">
              <Button 
                onClick={() => setChartType('bar')}
                variant={chartType === 'bar' ? 'default' : 'ghost'}
                className="rounded-none h-12 px-8 font-heading text-[10px] tracking-[0.2em] transition-all duration-300"
              >
                DISTRIBUTION
              </Button>
              <Button 
                onClick={() => setChartType('area')}
                variant={chartType === 'area' ? 'default' : 'ghost'}
                className="rounded-none h-12 px-8 font-heading text-[10px] tracking-[0.2em] transition-all duration-300"
              >
                TRENDLINE
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 luxury-glass p-12 h-[500px] relative overflow-hidden group border border-foreground/10 bg-background/40 shadow-2xl backdrop-blur-3xl">
            {/* Chart Grid Lines Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />
            
            <AnimatePresence mode="wait">
              {chartType === 'bar' ? (
                <motion.div
                  key="bar"
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.02, y: -10 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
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
                              <div className="bg-background border border-foreground/10 p-4 shadow-2xl rounded-none font-heading text-[10px]">
                                <p className="text-primary mb-1 tracking-widest">{payload[0].payload.name}</p>
                                <p className="text-2xl font-black tracking-tighter">{payload[0].value}</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar dataKey="value" radius={[0, 0, 0, 0]} barSize={40}>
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
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.02, y: -10 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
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
                              <div className="bg-background border border-foreground/10 p-4 shadow-2xl rounded-none font-heading text-[10px]">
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
          </div>
        </div>
      </div>
    </section>
  );
}
