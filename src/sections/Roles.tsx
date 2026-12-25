import { Section } from "@/components/Section"
import { resumePath } from "@/content/profile"
import { projectPath } from "@/content/projects"
import { roles } from "@/content/roles"

export function Roles() {
  return (
    <Section id="roles" title="Hiring for one of these?" className="pb-0 md:pb-4">
      <ul>
        {roles.map(({ role, proof, work, resume }) => (
            <li
              key={role}
              className="grid gap-x-10 gap-y-2 border-t py-6 md:grid-cols-[15rem_minmax(0,1fr)_auto] md:items-baseline"
            >
              <h3 className="display text-xl">{role}</h3>
              <p className="max-w-[56ch] text-lg text-muted-foreground">{proof}</p>
              <p className="flex flex-wrap gap-x-6 md:w-56 md:flex-col">
                <a href={projectPath(work.project)} className="link w-fit py-1.5">
                  {work.label}
                </a>
                <a href={resumePath(resume)} download className="link w-fit py-1.5">
                  Resume<span className="sr-only"> for {role}</span> (PDF)
                </a>
              </p>
            </li>
        ))}
      </ul>
    </Section>
  )
}
