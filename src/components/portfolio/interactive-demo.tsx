"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, Cell } from "recharts";
import { Button } from "@/components/ui/button";

const DATA = [
  { name: 'Jan', value: 400, trend: 240 },
  { name: 'Feb', value: 300, trend: 139 },
  { name: 'Mar', value: 200, trend: 980 },
  { name: 'Apr', value: 278, trend: 390 },
  { name: 'May', value: 189, trend: 480 },
  { name: 'Jun', value: 239, trend: 380 },
];

export function InteractiveDemo() {
  const [chartType, setChartType] = useState<'bar' | 'area'>('bar');

  return (
    <section id="demo" className="py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-heading font-bold">LIVE <br />DEMO</h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                Exploring market volatility through interactive metrics. This visualization demonstrates my ability to handle real-time datasets with visual clarity.
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button 
                onClick={() => setChartType('bar')}
                variant={chartType === 'bar' ? 'default' : 'outline'}
                className="rounded-none h-10 px-6 font-heading text-[10px]"
              >
                DISTRIBUTION
              </Button>
              <Button 
                onClick={() => setChartType('area')}
                variant={chartType === 'area' ? 'default' : 'outline'}
                className="rounded-none h-10 px-6 font-heading text-[10px]"
              >
                TRENDLINE
              </Button>
            </div>

            <div className="p-6 bg-card border border-black/5 space-y-2">
              <p className="text-[10px] font-heading font-bold text-primary">PROVENANCE</p>
              <p className="text-xs font-light text-muted-foreground italic">Standard & Poor's Synthetic Volatility Index (2024)</p>
            </div>
          </div>

          <div className="lg:col-span-8 bg-card border border-black/5 p-8 h-[400px] relative">
            <AnimatePresence mode="wait">
              {chartType === 'bar' ? (
                <motion.div
                  key="bar"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DATA}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#666'}} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{backgroundColor: '#fff', borderRadius: '0', border: '1px solid #eee', fontSize: '10px'}}
                        cursor={{fill: '#f0f0f0'}}
                      />
                      <Bar dataKey="value" radius={[0, 0, 0, 0]}>
                        {DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#FF5C00' : '#1A1A1A'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              ) : (
                <motion.div
                  key="area"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={DATA}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#666'}} />
                      <YAxis hide />
                      <Tooltip contentStyle={{backgroundColor: '#fff', borderRadius: '0', border: '1px solid #eee', fontSize: '10px'}} />
                      <Area type="monotone" dataKey="trend" stroke="#FF5C00" fill="#FF5C00" fillOpacity={0.1} strokeWidth={2} />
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
