import { About } from "./app/Version 1/about";
import { Contact } from "./app/Version 1/Contact/Contact";
import { Experience } from "./app/Version 1/experience";
import { Hero } from "./app/Version 1/hero";
import { Navigation } from "./app/Version 1/navigation";
import { Projects } from "./app/Version 1/projects";
import { SkillsAndCompetencies } from "./app/Version 1/Skills and Competencies/index";
import { ScrollProgress } from "./components/magicui/scroll-progress";
import { Analytics } from "@vercel/analytics/react";
export default function App() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <SkillsAndCompetencies />
      <Contact />
      <ScrollProgress />
      <Analytics />
    </main>
  );
}
