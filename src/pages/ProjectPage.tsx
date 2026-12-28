import { SolvedItems } from "@/components/SolvedList"
import { Button } from "@/components/ui/button"
import { resumePath } from "@/content/profile"
import { projectPath, projects, type Project } from "@/content/projects"
import { FlowDiagram } from "@/sections/work/FlowDiagram"
import { Layout } from "./Layout"

const heading = "display text-2xl md:text-3xl"

export function ProjectPage({ project }: { project: Project }) {
  const { title, context, dates, summary, facts, details, solved, stack, flow, resume, repo } = project
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <Layout>
      <article aria-labelledby="project-title">
        <header className="field py-10 md:py-20">
          <div className="wrap">
            <p>
              <a href="/#work" className="link inline-block py-1.5">
                All projects
              </a>
            </p>
            <h1 id="project-title" className="display mt-4 text-[clamp(2.25rem,6vw,4.5rem)] leading-none">
              {title}
            </h1>
            <p className="mt-4 text-xl font-semibold">{dates ? `${context}, ${dates}` : context}</p>
            <p className="mt-4 max-w-[58ch] text-lg text-field-muted">{summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="onField">
                <a href="#contact">Talk to me about this</a>
              </Button>
              <Button asChild size="lg" variant="onFieldOutline">
                <a href={resumePath(resume)} download>
                  Matching resume (PDF)
                </a>
              </Button>
              {repo && (
                <Button asChild size="lg" variant="onFieldOutline">
                  <a href={repo}>Code on GitHub</a>
                </Button>
              )}
            </div>
          </div>
        </header>

        <div className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-12 py-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-14 md:py-20">
          {/* The picture first on phones, beside the text on wide screens, where it stays in view. */}
          <div className="md:order-last md:self-stretch">
            <FlowDiagram title={title} flow={flow} />
          </div>
          <div className="space-y-12">
            <section>
              <h2 className={heading}>In short</h2>
              <Points items={facts} />
              <p className="mt-5 font-medium">
                <span className="sr-only">Built with: </span>
                {stack.join(" · ")}
              </p>
            </section>
            <section>
              <h2 className={heading}>Problems and how I solved them</h2>
              <SolvedItems items={solved} className="mt-5 space-y-5 text-lg" />
            </section>
            {details.map(({ heading: text, points }) => (
              <section key={text}>
                <h2 className={heading}>{text}</h2>
                <Points items={points} />
              </section>
            ))}
          </div>
        </div>
      </article>

      <nav aria-label="More projects" className="bg-wash py-10">
        <p className="wrap flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <span className="text-muted-foreground">Next project</span>
          <a href={projectPath(next.id)} className="link display py-1.5 text-xl">
            {next.title}
          </a>
        </p>
      </nav>
    </Layout>
  )
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 max-w-[66ch] list-disc space-y-2 pl-5 text-lg">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
