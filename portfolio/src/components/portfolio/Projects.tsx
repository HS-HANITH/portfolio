import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { SiPhp, SiMysql, SiPython, SiFastapi, SiReact } from "react-icons/si";

const projects = [
  {
    title: "Cardiology Monitoring System",
    description: "A comprehensive web application designed for monitoring circulatory and respiratory health. Features real-time data visualization and patient history tracking.",
    tech: [
      { name: "PHP", icon: SiPhp },
      { name: "MySQL", icon: SiMysql },
    ],
    link: "#",
    github: "#"
  },
  {
    title: "Disaster Alert System",
    description: "Real-time disaster monitoring and alert system. Aggregates data from multiple sources to provide timely warnings and evacuation routes during emergencies.",
    tech: [
      { name: "Python", icon: SiPython },
      { name: "FastAPI", icon: SiFastapi },
      { name: "React", icon: SiReact },
    ],
    link: "#",
    github: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary font-mono text-2xl mr-4">03.</span>
            Featured Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Hover glow effect */}
              <div className="absolute -inset-px bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl blur-sm" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} className="text-muted-foreground hover:text-primary transition-colors">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href={project.link} className="text-muted-foreground hover:text-primary transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex gap-4 mt-auto pt-4 border-t border-white/5">
                  {project.tech.map((tech) => (
                    <div key={tech.name} className="flex items-center gap-2 text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                      <tech.icon className="w-4 h-4" />
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Placeholder for More on GitHub */}
          <motion.a
            href="#github"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: projects.length * 0.1 }}
            className="glass-card p-8 rounded-2xl border border-white/5 hover:border-secondary/50 transition-all duration-300 group hover:-translate-y-2 flex flex-col items-center justify-center text-center cursor-pointer min-h-[300px]"
          >
            <Github className="w-12 h-12 text-muted-foreground group-hover:text-secondary mb-4 transition-colors" />
            <h3 className="text-xl font-bold text-foreground group-hover:text-secondary transition-colors mb-2">More on GitHub</h3>
            <p className="text-sm text-muted-foreground">Explore my other repositories and open-source contributions.</p>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
