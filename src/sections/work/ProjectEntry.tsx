import { projectPath, type Project } from "@/content/projects"
import { FlowDiagram } from "./FlowDiagram"

/** A project on the home page: enough to judge it, with the full story on its own page. */
export function ProjectEntry({ project }: { project: Project }) {
  const { id, title, context, dates, summary, facts, solved, stack, flow, repo } = project

  return (
    <article
      id={id}
      className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 border-t py-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-14 md:py-14"
    >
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
        <p className="mt-5 flex flex-wrap gap-x-8">
          <a href={projectPath(id)} className="link inline-block py-1.5 text-lg font-semibold">
            {solved.length} problems and how I solved them<span className="sr-only"> in {title}</span>
          </a>
          {repo && (
            <a href={repo} className="link inline-block py-1.5 text-lg font-semibold">
              Code on GitHub<span className="sr-only"> for {title}</span>
            </a>
          )}
        </p>
      </div>
      <FlowDiagram title={title} flow={flow} />
    </article>
  )
}
