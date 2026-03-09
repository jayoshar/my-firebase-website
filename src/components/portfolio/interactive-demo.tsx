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
    <section id="demo" className="py-32 bg-foreground/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-primary">
                <Activity className="h-4 w-4" />
                <span className="text-[10px] font-heading font-bold tracking-[0.3em]">INTERACTIVE MODULE</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-heading font-bold tracking-tighter">DATA <br /><span className="text-primary">DYNAMICS</span></h2>
              <p className="text-muted-foreground font-light leading-relaxed text-lg">
                High-fidelity volatility modeling. This dashboard demonstrates the bridge between raw telemetry and real-time strategic awareness.
              </p>
            </div>
            
            <div className="flex gap-4 p-1 bg-background luxury-glass w-fit">
              <Button 
                onClick={() => setChartType('bar')}
                variant={chartType === 'bar' ? 'default' : 'ghost'}
                className="rounded-none h-10 px-8 font-heading text-[10px] tracking-[0.2em]"
              >
                DISTRIBUTION
              </Button>
              <Button 
                onClick={() => setChartType('area')}
                variant={chartType === 'area' ? 'default' : 'ghost'}
                className="rounded-none h-10 px-8 font-heading text-[10px] tracking-[0.2em]"
              >
                TRENDLINE
              </Button>
            </div>

            <div className="p-8 luxury-glass space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-[10px] font-heading font-bold text-primary">PROVENANCE_ID</p>
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              <p className="text-xs font-light text-muted-foreground italic leading-relaxed">
                Aggregated S&P Synthetic Index. <br />Timestamp: {new Date().toLocaleDateString()} // UTC
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 luxury-glass p-12 h-[500px] relative overflow-hidden group">
            {/* Chart Grid Lines Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
            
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
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: 'currentColor', opacity: 0.5}} dy={10} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{backgroundColor: 'hsl(var(--background))', borderRadius: '0', border: '1px solid hsl(var(--foreground)/0.1)', fontSize: '10px'}}
                        cursor={{fill: 'currentColor', opacity: 0.05}}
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
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="w-full h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={DATA}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(136, 136, 136, 0.1)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: 'currentColor', opacity: 0.5}} dy={10} />
                      <YAxis hide />
                      <Tooltip contentStyle={{backgroundColor: 'hsl(var(--background))', borderRadius: '0', border: '1px solid hsl(var(--foreground)/0.1)', fontSize: '10px'}} />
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
