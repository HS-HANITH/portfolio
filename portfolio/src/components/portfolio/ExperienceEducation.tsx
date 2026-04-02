import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Mic } from "lucide-react";

export function ExperienceEducation() {
  return (
    <section id="experience" className="py-24 relative bg-black/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Experience Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3 mb-4">
                <Briefcase className="text-primary w-8 h-8" />
                Experience
              </h2>
              <div className="h-1 w-20 bg-primary rounded-full"></div>
            </motion.div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 neon-box">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-xl border border-white/5 group-hover:border-primary/30 transition-colors">
                  <div className="flex flex-col mb-2">
                    <span className="text-primary font-mono text-sm">Internship</span>
                    <h3 className="font-bold text-lg text-foreground">Web Development Intern</h3>
                  </div>
                  <p className="text-muted-foreground font-medium text-sm mb-3">Accolade Tech Solution Pvt Ltd</p>
                  <p className="text-sm text-muted-foreground/80">Developed responsive web interfaces and assisted in backend integration using modern web technologies.</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-secondary bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-xl border border-white/5 group-hover:border-secondary/30 transition-colors">
                  <div className="flex flex-col mb-2">
                    <span className="text-secondary font-mono text-sm">Internship</span>
                    <h3 className="font-bold text-lg text-foreground">AI/ML Intern</h3>
                  </div>
                  <p className="text-muted-foreground font-medium text-sm mb-3">ERA Foundation</p>
                  <p className="text-sm text-muted-foreground/80">Explored machine learning algorithms and assisted in data preprocessing and model evaluation tasks.</p>
                </div>
              </motion.div>

            </div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-16"
            >
              <h2 className="text-2xl font-bold flex items-center gap-3 mb-6">
                <Award className="text-primary w-6 h-6" />
                Achievements & Activities
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 glass-card p-4 rounded-lg border border-white/5 hover:border-primary/30 transition-colors">
                  <div className="mt-1 shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mic className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-bold text-foreground text-sm">TEDxSJEC — Speaker Event Attendee</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary">Dec 2024</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Attended <span className="text-foreground/80 font-medium">"Life: Explore What's Worth Living"</span> — a TEDx event hosted at St. Joseph Engineering College exploring perspectives on purpose, growth, and what makes life meaningful. The talk sparked deeper reflection on building a life driven by curiosity and impact.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 glass-card p-4 rounded-lg border border-white/5">
                  <div className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground text-sm">IT Club Participant</h4>
                    <p className="text-xs text-muted-foreground">Active member engaging in technical discussions and collaborative projects.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 glass-card p-4 rounded-lg border border-white/5">
                  <div className="mt-1 w-2 h-2 rounded-full bg-secondary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground text-sm">Google IT Head – Techno Fusion</h4>
                    <p className="text-xs text-muted-foreground">Led technical coordination and managed IT infrastructure for the flagship event.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 glass-card p-4 rounded-lg border border-white/5">
                  <div className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground text-sm">Workshops & Competitions</h4>
                    <p className="text-xs text-muted-foreground">Regularly participated in coding contests and skill-building workshops to stay sharp.</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Education Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3 mb-4">
                <GraduationCap className="text-secondary w-8 h-8" />
                Education
              </h2>
              <div className="h-1 w-20 bg-secondary rounded-full"></div>
            </motion.div>

            <div className="space-y-6">
              {[
                { degree: "Master of Computer Applications (MCA)", score: "7.36 CGPA", year: "Present" },
                { degree: "Bachelor of Computer Applications (BCA)", score: "6.96 CGPA", year: "Completed" },
                { degree: "12th Standard", score: "65%", year: "Completed" },
                { degree: "10th Standard", score: "70.4%", year: "Completed" },
              ].map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-xl border border-white/5 hover:border-secondary/30 transition-colors relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <GraduationCap className="w-24 h-24 text-secondary" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-foreground pr-8">{edu.degree}</h3>
                    </div>
                    <div className="flex items-center gap-4 mt-4">
                      <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full">
                        Score: {edu.score}
                      </span>
                      <span className="text-xs text-muted-foreground font-mono">
                        {edu.year}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
