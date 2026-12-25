import type { ReactNode } from "react"
import { Contact } from "@/sections/Contact"
import { SiteHeader } from "@/sections/SiteHeader"

// Pages have no interactive state: they are rendered to HTML at build time (see src/render.tsx)
// and React is not sent to the browser. Adding state or event handlers would need hydration.
export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <span id="top" />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
        <Contact />
      </main>
    </>
  )
}
