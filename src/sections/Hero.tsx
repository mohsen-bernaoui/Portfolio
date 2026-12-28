import { ResumeLinks } from "@/components/ResumeLinks"
import { Button } from "@/components/ui/button"
import { profile } from "@/content/profile"

export function Hero() {
  const { name, role, openTo, intro, email, photo } = profile

  return (
    <section aria-labelledby="hero-title" className="field py-8 md:py-20">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-16">
        <div className="md:order-1">
          <h1 id="hero-title" className="display text-[clamp(2.75rem,9vw,6rem)] leading-[0.95]">
            {name}
          </h1>
          <p className="mt-4 text-xl font-semibold md:text-2xl">{role}</p>
          <p className="mt-1 text-lg">{openTo}</p>
          <p className="mt-4 max-w-[52ch] text-lg text-field-muted">{intro}</p>
          <div className="enter mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="onField">
              <a href={`mailto:${email}`}>Email me</a>
            </Button>
            <Button asChild size="lg" variant="onFieldOutline">
              <a href="#work">See my work</a>
            </Button>
          </div>
          <div className="enter mt-10 [--step:1]">
            <ResumeLinks />
          </div>
        </div>
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.size}
          height={photo.size}
          fetchPriority="high"
          className="door order-first aspect-[4/5] w-28 rounded-t-full rounded-b-lg object-cover md:order-2 md:w-full md:max-w-sm md:justify-self-end"
        />
      </div>
    </section>
  )
}
