import { About } from "@/sections/About"
import { Contact } from "@/sections/Contact"
import { Experience } from "@/sections/Experience"
import { Hero } from "@/sections/Hero"
import { SiteHeader } from "@/sections/SiteHeader"
import { Skills } from "@/sections/Skills"
import { Work } from "@/sections/work/Work"

// The page has no interactive state: it is rendered to HTML at build time (see src/render.tsx)
// and React is not sent to the browser. Adding state or event handlers would need hydration.
export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <span id="top" />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  )
}
