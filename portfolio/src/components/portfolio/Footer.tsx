import { SiHackerrank } from "react-icons/si";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-white/5 py-8 bg-background relative z-10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <a href="#hero" className="text-xl font-bold font-mono tracking-tighter inline-block mb-2">
            <span className="text-primary">&lt;</span>
            <span className="text-foreground">HK</span>
            <span className="text-primary">/&gt;</span>
          </a>
          <p className="text-sm text-muted-foreground">
            © {currentYear} Hanith Kumar. All rights reserved.
          </p>
        </div>
        
        <div className="flex gap-4">
          <a href="https://www.linkedin.com/in/hanith-salian" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <FaLinkedin className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="https://github.com/HS-HANITH" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <FaGithub className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://www.hackerrank.com/hanithsalian5" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <SiHackerrank className="w-5 h-5" />
            <span className="sr-only">HackerRank</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
