import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] mix-blend-screen opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Available for Opportunities
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6">
              Hi, I'm <br />
              <span className="text-gradient">Veena Tatuskar</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground mb-4 font-medium">
              Computer Science & Design Student
            </p>
            
            <p className="text-lg text-muted-foreground/80 max-w-lg mb-10 leading-relaxed">
              Blending Logic with Creativity to build impactful digital experiences. Specialized in Python, Machine Learning, and Web Technologies.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white bg-gradient-to-r from-primary to-secondary rounded-full overflow-hidden shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative">View Projects</span>
                <ArrowRight className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-foreground glass-panel rounded-full hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Image/Visual Graphic */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-[600px] mx-auto rounded-3xl overflow-hidden glass-panel p-2">
              <img
                src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
                alt="Abstract Tech Visual"
                className="w-full h-full object-cover rounded-2xl opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce"
      >
        <span className="text-xs tracking-widest uppercase">SCROLL</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
