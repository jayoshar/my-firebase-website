"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { Haptics } from "@/lib/haptics";
import { Badge } from "@/components/ui/badge";
import { 
  Database, 
  Code2, 
  LineChart, 
  BrainCircuit, 
  Activity, 
  Cpu, 
  Zap, 
  Network, 
  Cloud, 
  Server, 
  TrendingUp, 
  Workflow 
} from "lucide-react";
import { Aircraft3D } from "./aircraft-3d";

/**
 * @fileOverview Technical Desegmentation section.
 * Optimized for multi-device compatibility with adaptive orbit logic.
 */

const SKILL_BADGES = [
  { 
    name: "Python", 
    angleOffset: 0, 
    icon: Code2,
    description: "Advanced data processing, automation, and statistical modeling using Scikit-learn, Pandas, and NumPy.",
    details: ["Machine Learning Pipelines", "Automated Reporting", "Scripting & Tooling"]
  },
  { 
    name: "SQL", 
    angleOffset: 30, 
    icon: Database,
    description: "Complex query optimization, relational database design, and large-scale data extraction from distributed systems.",
    details: ["BigQuery & Snowflake", "Window Functions", "Schema Architecture"]
  },
  { 
    name: "Bayesian Models", 
    angleOffset: 60, 
    icon: BrainCircuit,
    description: "Probabilistic programming for predictive analytics, uncertainty quantification, and risk assessment.",
    details: ["PyMC3 / Stan", "A/B Testing Rigor", "Markov Chain Monte Carlo"]
  },
  { 
    name: "Tableau", 
    angleOffset: 90, 
    icon: LineChart,
    description: "High-fidelity interactive dashboards and strategic visual storytelling for executive decision-making.",
    details: ["LOD Expressions", "Interactive Mapping", "Performance Tuning"]
  },
  { 
    name: "Data Dynamics", 
    angleOffset: 120, 
    icon: Activity,
    description: "Real-time telemetry processing and high-velocity streaming data analysis for tactical awareness.",
    details: ["Stream Processing", "Event-Driven Logic", "Low-Latency Viz"]
  },
  { 
    name: "R Stats", 
    angleOffset: 150, 
    icon: Cpu,
    description: "Rigorous statistical computing, hypothesis testing, and academic-grade data research and modeling.",
    details: ["Tidyverse Ecosystem", "Regression Analysis", "Data Mining"]
  },
  { 
    name: "Machine Learning", 
    angleOffset: 180, 
    icon: BrainCircuit,
    description: "Deep learning frameworks and algorithmic optimization for predictive accuracy and complex pattern recognition.",
    details: ["TensorFlow & PyTorch", "Feature Engineering", "Model Quantization"]
  },
  { 
    name: "BigQuery", 
    angleOffset: 210, 
    icon: Server,
    description: "Enterprise-grade data warehousing and petabyte-scale analysis using Google Cloud Platform.",
    details: ["Serverless Analytics", "GIS Data Analysis", "ML in BigQuery"]
  },
  { 
    name: "PySpark", 
    angleOffset: 240, 
    icon: Zap,
    description: "Distributed computing for high-volume data transformation and scalable analytical workloads.",
    details: ["Cluster Optimization", "Resilient Datasets", "ETL at Scale"]
  },
  { 
    name: "Cloud Analytics", 
    angleOffset: 270, 
    icon: Cloud,
    description: "Architecting cloud-native data solutions for high availability and global-scale analytical processing.",
    details: ["GCP & AWS Stack", "Infrastructure as Data", "Scalable Pipelines"]
  },
  { 
    name: "Neural Nets", 
    angleOffset: 300, 
    icon: Network,
    description: "Designing and tuning complex neural architectures for specialized data synthesis and forecasting.",
    details: ["Transformers & RNNs", "Hyperparameter Tuning", "Latent Space Analysis"]
  },
  { 
    name: "Workflow Auto", 
    angleOffset: 330, 
    icon: Workflow,
    description: "Engineering autonomous data pipelines and self-healing analytical workflows for 24/7 strategic monitoring.",
    details: ["Airflow DAGs", "CI/CD for Data", "Automated Validation"]
  },
];

export function AircraftDesegmentation() {
  const [mounted, setMounted] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<typeof SKILL_BADGES[0] | null>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const requestRef = useRef<number>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });
  
  const globalRotationRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);

    const animate = () => {
      if (!isInView) {
        requestRef.current = requestAnimationFrame(animate);
        return;
      }

      const BASE_SPEED = 0.0018; 
      globalRotationRef.current += BASE_SPEED;

      const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
      const isMobile = screenWidth < 768;
      const isTablet = screenWidth >= 768 && screenWidth < 1024;
      
      // Adaptive Orbit Logic to prevent cropping
      const distanceX = isMobile ? (screenWidth * 0.45) : isTablet ? 380 : 460;
      const distanceY = isMobile ? (screenWidth * 0.18) : isTablet ? 180 : 220;

      badgeRefs.current.forEach((badge, index) => {
        if (!badge) return;
        const skill = SKILL_BADGES[index];
        if (!skill) return;

        // Simplify for mobile to avoid visual clutter
        if (isMobile && index % 2 !== 0) {
          badge.style.display = 'none';
          return;
        } else {
          badge.style.display = 'block';
        }

        const angle = globalRotationRef.current + (skill.angleOffset * Math.PI) / 180;
        const x = Math.cos(angle) * distanceX;
        const y = Math.sin(angle) * distanceY;
        const z = Math.sin(angle); 

        const scale = 1 + (z * 0.22); 
        const opacity = z > 0 ? 1 : 0.15; 
        const zIndex = z > 0 ? 30 : 1; 

        badge.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${isMobile ? scale * 0.65 : scale})`;
        badge.style.opacity = opacity.toString();
        badge.style.zIndex = zIndex.toString();
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current); };
  }, [isInView]);

  const handleSkillClick = (skill: typeof SKILL_BADGES[0]) => {
    Haptics.solidClick();
    setSelectedSkill(skill);
  };

  return (
    <section id="engineering" ref={sectionRef} className="section-padding relative overflow-hidden bg-[#080808] border-y border-white/5 emerging-section">
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 50, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 space-y-6 text-center"
        >
          <div className="tech-label">
            Stealth Analytics // Technical_Desegmentation
          </div>
          <h2 className="h2-section text-center">
            <span className="inline-block px-4 pb-2">STEALTH</span> <br /><span className="text-spectrum italic font-light inline-block px-4 pb-2">ANALYTICS</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-sm md:text-lg font-light leading-relaxed text-center px-4">
            Technical competencies orbit the core analytical field. Click any node to initiate a deep-dive data extraction.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-square lg:aspect-[16/7] w-full overflow-hidden flex items-center justify-center p-4 md:p-8 will-change-transform"
        >
          <div className="absolute inset-0 z-10 flex items-center justify-center opacity-40">
            <div className="w-full h-full max-w-2xl">
              <Aircraft3D />
            </div>
          </div>

          <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
            {mounted && SKILL_BADGES.map((skill, index) => (
              <div
                key={skill.name}
                ref={el => { badgeRefs.current[index] = el; }}
                className="absolute pointer-events-auto cursor-pointer will-change-transform"
                onClick={() => handleSkillClick(skill)}
                onMouseEnter={() => Haptics.lightTap()}
                style={{
                  zIndex: 1,
                  transition: 'opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                  willChange: 'transform, opacity'
                }}
              >
                <div className="dark-glass-badge px-4 md:px-6 py-2 md:py-2.5 rounded-full whitespace-nowrap hover:border-primary/60 transition-colors group">
                  <span className="font-mono text-[8px] md:text-[10px] font-bold text-white tracking-[0.2em] md:tracking-[0.3em] uppercase group-hover:text-primary transition-colors block text-shadow-sm">
                    {skill.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <Dialog open={!!selectedSkill} onOpenChange={() => setSelectedSkill(null)}>
        <DialogContent className="liquid-glass border-primary/20 bg-[#080808]/95 backdrop-blur-[60px] text-white w-[calc(100%-2rem)] max-w-md rounded-[24px]">
          <DialogHeader>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                {selectedSkill && <selectedSkill.icon className="h-5 w-5 md:h-6 md:w-6" />}
              </div>
              <div>
                <DialogTitle className="text-xl md:text-2xl font-black tracking-tighter uppercase text-white">
                  <span className="inline-block px-4 pb-1">{selectedSkill?.name}</span>
                </DialogTitle>
                <Badge variant="outline" className="border-primary/20 text-primary text-[8px] md:text-[9px] font-mono tracking-widest uppercase mt-1">
                  Core Technical Stack
                </Badge>
              </div>
            </div>
            <DialogDescription className="text-white/60 font-light leading-relaxed text-sm md:text-base pt-2">
              {selectedSkill?.description}
            </DialogDescription>
          </DialogHeader>
          
          <div className="pt-6 space-y-4">
            <p className="font-mono text-[9px] text-primary/40 tracking-[0.3em] uppercase px-4 pb-1">Core Competencies</p>
            <div className="grid gap-2">
              {selectedSkill?.details.map((detail, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/[0.03] hover:bg-white/[0.08] transition-colors"
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="text-xs md:text-sm font-medium text-white/80">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}