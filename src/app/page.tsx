
import { BackgroundEffects } from "@/components/portfolio/background-effects";
import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { AboutStory } from "@/components/portfolio/about-story";
import { SkillsDashboard } from "@/components/portfolio/skills-dashboard";
import { ProjectsGrid } from "@/components/portfolio/projects-grid";
import { ContactPanel } from "@/components/portfolio/contact-panel";
import { Github, Linkedin, Twitter, Code2 } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-primary/30">
      <BackgroundEffects />
      <Navbar />
      
      <Hero />
      <div className="container mx-auto px-6 space-y-32 pb-32">
        <AboutStory />
        <SkillsDashboard />
        <ProjectsGrid />
        <ContactPanel />
      </div>

      <footer className="py-20 border-t border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30">
              <Code2 className="h-5 w-5 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight">JAY<span className="text-primary">SHARMA</span></span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="h-5 w-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
          </div>

          <p className="text-xs text-muted-foreground uppercase tracking-widest">
            © {new Date().getFullYear()} JAY SHARMA. DESIGNED FOR EXCELLENCE.
          </p>
        </div>
      </footer>
    </main>
  );
}
