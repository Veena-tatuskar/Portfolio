import { motion } from "framer-motion";
import { Github, ExternalLink, Activity, Car, Database as DbIcon } from "lucide-react";

const PROJECTS = [
  {
    title: "Credit Card Fraud Detection",
    description: "Machine learning model to identify fraudulent credit card transactions accurately. Utilizes advanced anomaly detection techniques to minimize false positives.",
    tags: ["Python", "Machine Learning", "Scikit-learn", "Pandas"],
    icon: ShieldAlert,
    github: "#",
    live: "#"
  },
  {
    title: "Traffic Prediction System",
    description: "Deep learning application that predicts urban traffic patterns to optimize routing and reduce congestion during peak hours.",
    tags: ["Python", "Deep Learning", "TensorFlow", "Keras"],
    icon: Car,
    github: "#",
    live: "#"
  },
  {
    title: "Kaggle Dataset Analysis",
    description: "A collection of exploratory data analysis projects analyzing complex datasets, identifying trends, and presenting actionable insights via visualization.",
    tags: ["Python", "Data Analysis", "Matplotlib", "Jupyter"],
    icon: DbIcon,
    github: "#",
    live: "#"
  }
];

// Helper import
import { ShieldAlert } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            A selection of my recent work focusing on data analysis, machine learning, and problem-solving through code.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative h-full flex flex-col"
              >
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                
                <div className="relative h-full glass-panel p-8 rounded-3xl flex flex-col bg-card/90">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex gap-3">
                      <a href={project.github} className="text-muted-foreground hover:text-primary transition-colors" aria-label="Source code">
                        <Github className="w-5 h-5" />
                      </a>
                      <a href={project.live} className="text-muted-foreground hover:text-secondary transition-colors" aria-label="Live preview">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-8 flex-grow leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-3 py-1 bg-white/5 text-muted-foreground rounded-full border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
