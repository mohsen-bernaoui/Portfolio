import { Section } from "@/components/Section"
import { otherProjects, projects } from "@/content/projects"
import { ProjectEntry } from "./ProjectEntry"

export function Work() {
  return (
    <Section id="work" title="Selected work">
      {projects.map((project) => (
        <ProjectEntry key={project.id} project={project} />
      ))}
      <div className="border-t pt-10">
        <h3 className="display text-xl">More projects</h3>
        <ul className="mt-6 grid gap-x-12 gap-y-5 md:grid-cols-2">
          {otherProjects.map(({ title, text, repo }) => (
            <li key={title}>
              <p className="font-semibold">
                <a className="inline-block py-0.5 underline underline-offset-4" href={repo}>
                  {title}
                </a>
              </p>
              <p className="max-w-[58ch] text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
