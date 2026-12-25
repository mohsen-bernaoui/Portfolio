import type { Solved } from "@/content/projects"

type SolvedListProps = {
  items: Solved[]
  /** What the problems belong to. Screen readers hear it, so repeated labels stay distinct. */
  about: string
}

export function SolvedItems({ items, className }: { items: Solved[]; className?: string }) {
  return (
    <dl className={className}>
      {items.map(({ problem, solution }) => (
        <div key={problem}>
          <dt className="font-medium">{problem}</dt>
          <dd className="mt-0.5 max-w-[62ch] text-muted-foreground">{solution}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Native disclosure: works without JavaScript and stays findable by search engines. */
export function SolvedList({ items, about }: SolvedListProps) {
  return (
    <details className="solved mt-6 border-y">
      <summary className="flex items-center justify-between gap-4 py-3 font-semibold">
        <span>
          {items.length} problems and how I solved them<span className="sr-only"> in {about}</span>
        </span>
        <svg aria-hidden="true" viewBox="0 0 16 16" className="chevron size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m3 6 5 5 5-5" />
        </svg>
      </summary>
      <SolvedItems items={items} className="space-y-4 pt-1 pb-5" />
    </details>
  )
}
