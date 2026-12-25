import { About } from "@/sections/About"
import { Experience } from "@/sections/Experience"
import { Hero } from "@/sections/Hero"
import { Roles } from "@/sections/Roles"
import { Skills } from "@/sections/Skills"
import { Work } from "@/sections/work/Work"
import { Layout } from "./Layout"

export function HomePage() {
  return (
    <Layout>
      <Hero />
      <Roles />
      <Work />
      <Experience />
      <Skills />
      <About />
    </Layout>
  )
}
