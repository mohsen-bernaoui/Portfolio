import { Section } from "@/components/Section"
import { skillGroups } from "@/content/skills"

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-12 md:grid-cols-2">
        {skillGroups.map(({ name, skills, usedIn }) => (
          <div key={name} className="border-t py-5">
            <dt className="display text-lg">{name}</dt>
            <dd className="mt-1 max-w-[60ch]">{skills.join(", ")}</dd>
            <dd className="mt-1 max-w-[60ch] text-muted-foreground">{usedIn}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
