import { motion } from "framer-motion";
import { SiPython, SiJavascript, SiHtml5, SiReact, SiMysql, SiPhp, SiGit } from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { FaCss3Alt, FaServer } from "react-icons/fa";

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
    ]
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
    ]
  },
  {
    title: "Tools & Database",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "VS Code", icon: VscCode, color: "#007ACC" },
      { name: "XAMPP", icon: FaServer, color: "#FB7A24" },
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-black/20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary font-mono text-2xl mr-4">02.</span>
            Technical Skills
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-2xl border border-white/5"
            >
              <h3 className="text-xl font-bold text-foreground mb-6 font-mono">{category.title}</h3>
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col items-center justify-center p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group cursor-pointer">
                    <skill.icon 
                      className="w-10 h-10 mb-3 transition-transform group-hover:scale-110" 
                      style={{ color: skill.color }}
                    />
                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
