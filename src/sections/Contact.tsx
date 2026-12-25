import { ResumeLinks } from "@/components/ResumeLinks"
import { Section } from "@/components/Section"
import { profile } from "@/content/profile"

export function Contact() {
  const { email, linkedin, github, location } = profile

  return (
    <Section id="contact" title="Get in touch" className="field">
      <p className="max-w-[52ch] text-lg text-field-muted">
        Email is the quickest way to reach me about a role or a project.
      </p>
      <p className="mt-6">
        <a href={`mailto:${email}`} className="link display inline-block text-[clamp(1rem,5vw,2.5rem)] [overflow-wrap:anywhere]">
          {email}
        </a>
      </p>
      <ul className="mt-6 flex flex-wrap gap-x-8 text-lg">
        <li>
          <a href={linkedin} target="_blank" rel="noreferrer" className="link inline-block py-1.5">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={github} target="_blank" rel="noreferrer" className="link inline-block py-1.5">
            GitHub
          </a>
        </li>
      </ul>
      <div className="mt-10">
        <ResumeLinks />
      </div>
      <p className="mt-12 text-sm text-field-muted">{location}</p>
    </Section>
  )
}
