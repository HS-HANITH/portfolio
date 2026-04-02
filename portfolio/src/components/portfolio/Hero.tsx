import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, ArrowRight, Mail } from "lucide-react";

export function Hero() {
  const words = ["Web Developer", "AI/ML Enthusiast", "Problem Solver"];
  const [currentWord, setCurrentWord] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer = setTimeout(() => {
      handleType();
    }, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentWord, isDeleting]);

  const handleType = () => {
    const i = loopNum % words.length;
    const fullText = words[i];

    if (isDeleting) {
      setCurrentWord(fullText.substring(0, currentWord.length - 1));
      setTypingSpeed(50);
    } else {
      setCurrentWord(fullText.substring(0, currentWord.length + 1));
      setTypingSpeed(150);
    }

    if (!isDeleting && currentWord === fullText) {
      setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentWord === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full border border-primary/30 bg-primary/5 text-primary font-mono text-sm uppercase tracking-wider"
          >
            MCA Student
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            Hi, I'm <br className="hidden md:block" />
            <span className="gradient-text">Hanith Kumar</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-medium text-muted-foreground mb-6 h-10 flex items-center"
          >
            <span>I'm a&nbsp;</span>
            <span className="text-foreground neon-text">{currentWord}</span>
            <span className="animate-pulse text-primary ml-1">|</span>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed"
          >
            Building smart and scalable digital solutions. Passionate about crafting exceptional web experiences and exploring the frontiers of AI/ML.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#projects" className="group flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all neon-box">
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a href="/resume.pdf" download="Hanith_Kumar_Resume.pdf" className="flex items-center gap-2 px-6 py-3 bg-card border border-white/10 text-foreground font-semibold rounded-lg hover:bg-white/5 transition-all">
              <FileText className="w-4 h-4 text-secondary" />
              Download Resume
            </a>
            
            <a href="#contact" className="flex items-center gap-2 px-6 py-3 bg-transparent border border-white/10 text-foreground font-semibold rounded-lg hover:bg-white/5 transition-all">
              <Mail className="w-4 h-4 text-primary" />
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
