import { motion } from "framer-motion";
import { Briefcase, Calendar, CodeSquare, ShieldAlert } from "lucide-react";

const INTERNSHIPS = [
  {
    role: "AI/ML Intern",
    company: "BrainWave Matrix",
    duration: "2024 - Present",
    description: "Developed machine learning models and assisted in building AI-driven solutions.",
  },
  {
    role: "Python Development Intern",
    company: "Cognifyz",
    duration: "2023 - 2024",
    description: "Built scalable backend services using Python and participated in code reviews and architecture planning.",
  },
  {
    role: "Web Development Intern",
    company: "Saiket Systems",
    duration: "2023",
    description: "Designed and implemented responsive frontend interfaces using modern web technologies.",
  }
];

const ADDITIONAL = [
  {
    title: "Blockchain Workshop",
    issuer: "Hedera",
    icon: ShieldAlert,
    description: "Participated in an intensive workshop focusing on DLT and smart contracts. (Certified)"
  },
  {
    title: "6-Hour Hackathon",
    issuer: "College Tech Fest",
    icon: CodeSquare,
    description: "Collaborated in a fast-paced environment to build a working prototype addressing local traffic issues."
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Work Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-display font-bold mb-10 flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-primary" />
              Internship <span className="text-gradient">Experience</span>
            </h2>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-secondary before:to-transparent">
              {INTERNSHIPS.map((job, index) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-6 rounded-2xl group-hover:border-primary/50 transition-colors">
                    <div className="flex flex-col mb-2">
                      <h4 className="text-xl font-bold text-foreground">{job.role}</h4>
                      <span className="text-sm font-medium text-primary mt-1">{job.company}</span>
                    </div>
                    <time className="text-xs text-muted-foreground mb-3 block uppercase tracking-wider font-semibold">{job.duration}</time>
                    <p className="text-muted-foreground text-sm leading-relaxed">{job.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Additional Experience */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-display font-bold mb-10 flex items-center gap-3">
              <Star className="w-8 h-8 text-secondary" />
              Additional <span className="text-gradient">Activities</span>
            </h2>

            <div className="flex flex-col gap-6">
              {ADDITIONAL.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="glass-panel p-8 rounded-2xl group hover:bg-white/5 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="p-4 bg-secondary/10 rounded-xl text-secondary group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-foreground mb-1">{item.title}</h4>
                        <p className="text-sm font-medium text-secondary mb-3">{item.issuer}</p>
                        <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

// Importing Star for icon fallback
import { Star } from "lucide-react";
