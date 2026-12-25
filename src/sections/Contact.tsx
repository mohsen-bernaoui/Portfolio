import { ResumeLinks } from "@/components/ResumeLinks"
import { Section } from "@/components/Section"
import { Button } from "@/components/ui/button"
import { profile } from "@/content/profile"

export function Contact() {
  const { email, linkedin, github, location } = profile

  return (
    <Section id="contact" title="Get in touch" className="field">
      <p className="max-w-[52ch] text-lg text-field-muted">
        Tell me what you are building or hiring for. English, French or Arabic all work.
      </p>
      <p className="mt-6">
        <a
          href={`mailto:${email}`}
          className="link display inline-block py-1 text-[clamp(1rem,5vw,2.5rem)] [overflow-wrap:anywhere]"
        >
          {email}
        </a>
      </p>
      {/* Shown by src/copy-email.ts, for visitors whose browser has no mail app behind mailto links. */}
      <Button hidden data-copy={email} size="lg" variant="onFieldOutline" className="mt-5 min-w-40">
        Copy address
      </Button>
      <p role="status" className="sr-only" id="copy-status" />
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
      <div className="mt-8">
        <ResumeLinks />
      </div>
      <p className="mt-12 text-sm text-field-muted">{location}</p>
    </Section>
  )
}
