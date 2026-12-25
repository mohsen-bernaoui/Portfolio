import { Section } from "@/components/Section"
import { SolvedList } from "@/components/SolvedList"
import { experience } from "@/content/experience"
import { projectPath } from "@/content/projects"

export function Experience() {
  return (
    <Section id="experience" title="Experience" className="bg-wash">
      <ol>
        {experience.map(({ role, organisation, dates, points, solved, work }) => (
          <li
            key={`${organisation}-${dates}`}
            className="grid gap-2 border-t py-7 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10"
          >
            <p className="text-sm font-semibold text-muted-foreground md:pt-1">{dates}</p>
            <div className="max-w-[70ch]">
              <h3 className="display text-xl">{role}</h3>
              <p className="font-medium text-muted-foreground">{organisation}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {work && (
                <p className="mt-3 flex flex-wrap gap-x-6">
                  {work.map(({ project, label }) => (
                    <a key={project} href={projectPath(project)} className="link py-1.5">
                      {label}
                    </a>
                  ))}
                </p>
              )}
              {solved && <SolvedList items={solved} about={organisation} />}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
