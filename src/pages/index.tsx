import type { ReactNode } from "react"
import { education, profile, spokenLanguages } from "@/content/profile"
import { projectPath, projects } from "@/content/projects"
import { skillGroups } from "@/content/skills"
import { HomePage } from "./HomePage"
import { ProjectPage } from "./ProjectPage"

export type Page = {
  /** Starts and ends with a slash. */
  path: string
  title: string
  description: string
  content: ReactNode
  /** schema.org data. The site address is empty when unknown. */
  schema: (siteUrl?: string) => object
}

const person = (siteUrl?: string) => ({
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-stack developer",
  url: siteUrl && `${siteUrl}/`,
  sameAs: [profile.linkedin, profile.github],
})

const home: Page = {
  path: "/",
  title: `${profile.name}, full-stack developer in Tunis`,
  description:
    `Full-stack developer in Tunis working with React, Node.js, Java, mobile and self-hosted AI. ${projects.length} projects explained: problems, solutions and how the parts connect.`,
  content: <HomePage />,
  schema: (siteUrl) => ({
    "@type": "ProfilePage",
    mainEntity: {
      ...person(siteUrl),
      description: profile.intro,
      image: siteUrl && siteUrl + profile.photo.src,
      address: { "@type": "PostalAddress", addressLocality: "Tunis", addressCountry: "TN" },
      alumniOf: education.map(({ school }) => ({ "@type": "CollegeOrUniversity", name: school })),
      knowsLanguage: spokenLanguages.map(({ language }) => language),
      knowsAbout: skillGroups.flatMap(({ skills }) => skills),
    },
  }),
}

export const pages: Page[] = [
  home,
  ...projects.map((project) => ({
    path: projectPath(project.id),
    title: `${project.title}: case study by ${profile.name}`,
    description: project.description,
    content: <ProjectPage project={project} />,
    schema: (siteUrl?: string) => ({
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      url: siteUrl && siteUrl + projectPath(project.id),
      keywords: project.stack.join(", "),
      creator: person(siteUrl),
    }),
  })),
]
