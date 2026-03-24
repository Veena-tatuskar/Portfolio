import { motion } from "framer-motion";
import { GraduationCap, MapPin, Star } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-8 md:p-10 rounded-3xl">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I am a passionate 20-year-old developer focused on the intersection of computer science and intuitive design. My journey is driven by an insatiable curiosity for how things work and a desire to build solutions that are not only functional but visually compelling.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Currently pursuing my degree, I immerse myself in coding, data analysis, and exploring the capabilities of AI and Machine Learning. When I'm not coding, I'm likely exploring new design paradigms or participating in hackathons.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 hover:border-primary/30 transition-colors">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-foreground font-semibold text-lg">Education</h4>
                <p className="text-muted-foreground mt-1">Computer Science & Design</p>
                <p className="text-sm text-muted-foreground">Tontadarya College of Engineering, Gadag</p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 hover:border-secondary/30 transition-colors">
              <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-foreground font-semibold text-lg">Academic Excellence</h4>
                <p className="text-muted-foreground mt-1">CGPA: 8.0</p>
                <p className="text-sm text-muted-foreground">Consistent performer with strong fundamentals.</p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 hover:border-primary/30 transition-colors">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-foreground font-semibold text-lg">Location</h4>
                <p className="text-muted-foreground mt-1">Koppal, India</p>
                <p className="text-sm text-muted-foreground">Open to remote & relocation opportunities.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
