import { Section } from "@/components/Section"
import { education, outsideWork, profile, spokenLanguages } from "@/content/profile"

export function About() {
  return (
    <Section id="about" title="About me" className="bg-wash">
      <div className="mb-14 max-w-[62ch] space-y-4 text-lg">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="display text-xl">Education</h3>
          <ul className="mt-5 space-y-5">
            {education.map(({ title, school, dates }) => (
              <li key={title}>
                <p className="font-semibold">{title}</p>
                <p className="text-muted-foreground">
                  {school}, {dates}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="display text-xl">Outside the job</h3>
          <ul className="mt-5 max-w-[62ch] space-y-3">
            {outsideWork.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-5">
            <span className="font-semibold">Languages:</span> {spokenLanguages.map(({ language, level }) => `${language} (${level})`).join(", ")}
          </p>
        </div>
      </div>
    </Section>
  )
}
