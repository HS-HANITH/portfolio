import { motion } from "framer-motion";
import { Terminal, Lightbulb, Users } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary font-mono text-2xl mr-4">01.</span>
            About Me
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              I am an MCA student with a robust foundation in computer science and a relentless curiosity for how things work under the hood. My journey in tech started with a simple HTML page, but it quickly evolved into a passion for building full-stack applications and exploring intelligent systems.
            </p>
            <p>
              Currently, I'm deep-diving into <span className="text-primary font-medium">Web Development</span> and <span className="text-secondary font-medium">AI/ML</span>. I believe in writing clean, maintainable code and solving complex problems with elegant solutions.
            </p>
            <p>
              Whether it's optimizing a database query, crafting a pixel-perfect UI, or training a machine learning model, I approach every challenge with adaptability and a hunger to learn.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="glass-card p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors group">
              <Terminal className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-foreground mb-2">Technical Core</h3>
              <p className="text-sm text-muted-foreground">Strong fundamentals in algorithms, data structures, and modern frameworks.</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl border border-white/5 hover:border-secondary/50 transition-colors group">
              <Lightbulb className="w-10 h-10 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-foreground mb-2">Problem Solving</h3>
              <p className="text-sm text-muted-foreground">Analytical thinker adept at breaking down complex issues into logical steps.</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors group sm:col-span-2">
              <Users className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-foreground mb-2">Team & Adaptability</h3>
              <p className="text-sm text-muted-foreground">Collaborative team player who thrives in dynamic environments and embraces new technologies rapidly.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
