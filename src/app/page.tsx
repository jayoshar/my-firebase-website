
import { BackgroundEffects } from "@/components/portfolio/background-effects";
import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { AboutStory } from "@/components/portfolio/about-story";
import { SkillsDashboard } from "@/components/portfolio/skills-dashboard";
import { ProjectsGrid } from "@/components/portfolio/projects-grid";
import { ContactPanel } from "@/components/portfolio/contact-panel";
import { Database, Github, Linkedin, Twitter, MessageSquare } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <BackgroundEffects />
      <Navbar />
      
      <Hero />
      <AboutStory />
      <SkillsDashboard />
      <ProjectsGrid />
      <ContactPanel />

      <footer className="py-20 px-6 border-t border-white/5 relative bg-[#0b0f1a]/50">
        <div className="container mx-auto grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center">
                <Database className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-headline font-bold tracking-tight">DATA<span className="text-primary">CONDUIT</span></span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-8">
              Architecting data pipelines and visualization layers that drive the next generation of business intelligence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 transition-all group">
                <Github className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </a>
              <a href="#" className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 transition-all group">
                <Linkedin className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </a>
              <a href="#" className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 transition-all group">
                <Twitter className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Exploration</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-primary transition-colors">Origins</a></li>
              <li><a href="#work" className="hover:text-primary transition-colors">Case Studies</a></li>
              <li><a href="#skills" className="hover:text-primary transition-colors">Methodologies</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Insights Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Legal</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Synthesis</a></li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4 items-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Data Conduit. All rights reserved. Built for the future.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            System Status: Optimal
          </div>
        </div>
      </footer>
    </main>
  );
}
