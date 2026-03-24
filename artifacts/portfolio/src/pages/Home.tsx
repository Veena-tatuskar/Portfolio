import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30">
      {/* Global Background ambient glow */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] mix-blend-screen opacity-30" />
        <div className="absolute bottom-0 left-[10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] mix-blend-screen opacity-20" />
      </div>

      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
