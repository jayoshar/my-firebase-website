"use client";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="legal" className="bg-[#0a0a0a] border-t border-white/5 py-12">
      <div className="container mx-auto px-6 max-w-[1200px] flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-[10px] font-mono text-white/30 tracking-[0.2em] uppercase">
          © {currentYear} JAY SHARMA. ALL RIGHTS RESERVED.
        </div>
        
        <div className="flex gap-10">
          <a href="#" className="text-[10px] font-mono text-white/30 tracking-[0.2em] uppercase hover:text-primary transition-colors">
            LEGAL
          </a>
          <a href="#" className="text-[10px] font-mono text-white/30 tracking-[0.2em] uppercase hover:text-primary transition-colors">
            PRIVACY
          </a>
        </div>
      </div>
    </footer>
  );
}