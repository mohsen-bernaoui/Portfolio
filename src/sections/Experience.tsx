import { Section } from "@/components/Section"
import { experience } from "@/content/experience"

export function Experience() {
  return (
    <Section id="experience" title="Experience" className="bg-wash">
      <ol>
        {experience.map(({ role, organisation, dates, points }) => (
          <li
            key={`${organisation}-${dates}`}
            className="grid gap-2 border-t py-7 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10"
          >
            <p className="text-sm font-semibold text-muted-foreground md:pt-1">{dates}</p>
            <div>
              <h3 className="display text-xl">{role}</h3>
              <p className="font-medium text-muted-foreground">{organisation}</p>
              <ul className="mt-3 max-w-[70ch] list-disc space-y-1.5 pl-5">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
