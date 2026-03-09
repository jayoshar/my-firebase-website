
import { BackgroundEffects } from "@/components/portfolio/background-effects";
import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { AboutStory } from "@/components/portfolio/about-story";
import { AircraftDesegmentation } from "@/components/portfolio/aircraft-desegmentation";
import { SkillsDashboard } from "@/components/portfolio/skills-dashboard";
import { ProjectsGrid } from "@/components/portfolio/projects-grid";
import { ContactPanel } from "@/components/portfolio/contact-panel";
import { Database, Github, Linkedin, Twitter } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-accent/30">
      <BackgroundEffects />
      <Navbar />
      
      <Hero />
      <AboutStory />
      <AircraftDesegmentation />
      <SkillsDashboard />
      <ProjectsGrid />
      <ContactPanel />

      <footer className="py-24 px-6 border-t border-white/5 relative bg-black/40 backdrop-blur-md">
        <div className="container mx-auto grid md:grid-cols-4 gap-16">
          <div className="md:col-span-2 space-y-8">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                <Database className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-headline font-bold tracking-tight">DATA<span className="text-primary">CONDUIT</span></span>
            </div>
            <p className="text-muted-foreground max-w-sm text-lg font-light leading-relaxed">
              Architecting high-fidelity data structures and visualization layers with the precision of industrial design.
            </p>
            <div className="flex gap-6">
              <a href="#" className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 transition-all group">
                <Github className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
              <a href="#" className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 transition-all group">
                <Linkedin className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
              <a href="#" className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 transition-all group">
                <Twitter className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-8 uppercase text-[10px] tracking-[0.4em] text-accent">Exploration</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-white transition-colors">Origins</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#skills" className="hover:text-white transition-colors">Methodologies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Insights Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-8 uppercase text-[10px] tracking-[0.4em] text-accent">Legal</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Synthesis</a></li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6 items-center">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} DATA CONDUIT // FORGED IN PRECISION.
          </p>
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
            <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            System Status: Optimal
          </div>
        </div>
      </footer>
    </main>
  );
}
