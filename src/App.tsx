import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ExperienceSection } from "./components/ExperienceSection";
import { SkillsGrid } from "./components/SkillsGrid";
import { ContactSection } from "./components/ContactSection";
import { FloatingNav } from "./components/FloatingNav";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { ScrollProgress } from "./components/ScrollProgress";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <ScrollProgress />
      <AnimatedBackground />
      <FloatingNav />
      <Hero />
      <About />
      <ExperienceSection />
      <SkillsGrid />
      <ContactSection />
    </div>
  );
}