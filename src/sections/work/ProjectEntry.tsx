import type { Project } from "@/content/projects"
import { FlowDiagram } from "./FlowDiagram"

export function ProjectEntry({ project }: { project: Project }) {
  const { title, context, dates, summary, facts, stack, flow } = project

  return (
    <article className="grid grid-cols-[minmax(0,1fr)] gap-8 border-t py-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-14 md:py-14">
      <div>
        <h3 className="display text-2xl md:text-3xl">{title}</h3>
        <p className="mt-2 text-sm font-semibold text-muted-foreground">
          {dates ? `${context}, ${dates}` : context}
        </p>
        <p className="mt-4 max-w-[62ch] text-lg">{summary}</p>
        <ul className="mt-4 max-w-[66ch] list-disc space-y-2 pl-5 text-muted-foreground">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <p className="mt-5 text-sm font-medium">
          <span className="sr-only">Built with: </span>
          {stack.join(" · ")}
        </p>
      </div>
      <FlowDiagram title={title} flow={flow} />
    </article>
  )
}
