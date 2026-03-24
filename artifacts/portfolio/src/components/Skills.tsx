import { motion } from "framer-motion";
import { Terminal, Code, Database, FileCode2, Globe, Layout, Bot, Award } from "lucide-react";

const SKILLS = [
  { name: "C", icon: Terminal, level: 85, color: "from-blue-400 to-blue-600" },
  { name: "C++", icon: Code, level: 80, color: "from-indigo-400 to-indigo-600" },
  { name: "Python Full Stack", icon: Bot, level: 90, color: "from-yellow-400 to-yellow-600" },
  { name: "Java (Basics)", icon: Database, level: 60, color: "from-red-400 to-red-600" },
  { name: "HTML", icon: Globe, level: 95, color: "from-orange-400 to-orange-600" },
  { name: "CSS", icon: Layout, level: 90, color: "from-sky-400 to-sky-600" },
];

const CERTIFICATIONS = [
  { title: "Gen AI", issuer: "TATA", date: "2024" },
  { title: "Python Demonstration", issuer: "Udemy", date: "2023" },
  { title: "PowerBI", issuer: "Simplilearn", date: "2023" },
  { title: "Data Analytics", issuer: "Deloitte Australia", date: "2024" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Technical Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-24"
        >
          {SKILLS.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div key={skill.name} variants={itemVariants} className="group cursor-pointer">
                <div className="glass-panel rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${skill.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="font-medium text-foreground text-center">{skill.name}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
            Licenses & <span className="text-gradient">Certifications</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-primary/10 rounded-full blur-xl group-hover:bg-primary/20 transition-colors" />
              <Award className="w-8 h-8 text-primary mb-4" />
              <h4 className="text-lg font-bold text-foreground mb-1">{cert.title}</h4>
              <p className="text-muted-foreground text-sm">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
