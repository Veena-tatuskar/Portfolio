import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-background/50 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-center md:text-left">
          <span className="font-display font-bold text-xl tracking-tight text-foreground">
            Veena.
          </span>
          <p className="text-muted-foreground text-sm mt-2">
            © {currentYear} Veena Tatuskar. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-white hover:bg-primary/20 transition-all">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-white hover:bg-secondary/20 transition-all">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-white hover:bg-primary/20 transition-all">
            <Twitter className="w-5 h-5" />
          </a>
        </div>
        
      </div>
    </footer>
  );
}
