import type { ReactNode } from "react"

type SectionProps = {
  id: string
  title: string
  children: ReactNode
  className?: string
}

/** A landmark with its heading, so every section is named and spaced the same way. */
export function Section({ id, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 md:py-24 ${className}`}>
      <div className="wrap">
        <h2 id={`${id}-title`} className="display mb-10 text-3xl md:mb-14 md:text-5xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
