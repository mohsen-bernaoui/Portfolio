import type { CSSProperties } from "react"

/** A project's architecture as an ordered list, so screen readers get the same order as the picture. */
export function FlowDiagram({ title, flow }: { title: string; flow: string[][] }) {
  return (
    <figure className="rounded-lg bg-wash p-5 md:sticky md:top-20 md:p-8">
      <figcaption className="mb-4 text-sm font-semibold text-muted-foreground">How it connects</figcaption>
      <ol aria-label={`${title}: how it connects`} className="flow">
        {flow.map((stage, index) => (
          <li key={stage.join()} style={{ "--stage": index } as CSSProperties}>
            {/* Boxes move to a new row before a word would be split. */}
            <ul className="flex flex-wrap gap-2">
              {stage.map((node) => (
                <li
                  key={node}
                  className="node flex max-w-full flex-1 items-center justify-center rounded-md border bg-background px-2 py-3 text-center text-sm font-medium"
                >
                  {node}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </figure>
  )
}
