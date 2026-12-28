import { experience } from "@/content/experience"
import { education, outsideWork, profile, resumes, spokenLanguages } from "@/content/profile"
import { otherProjects, projectPath, projects, type Solved } from "@/content/projects"
import { roles } from "@/content/roles"
import { skillGroups } from "@/content/skills"
import { pages } from "@/pages"

// Files for crawlers and AI assistants, written from the same content as the page so they cannot disagree.

const bullets = (items: string[]) => items.map((item) => `- ${item}`).join("\n")
const blocks = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join("\n\n")
const solvedList = (solved: Solved[] = []) =>
  solved.length > 0 && bullets(solved.map((s) => `Problem: ${s.problem} Solution: ${s.solution}`))

const { openTo, name, role, intro, email, linkedin, github, location } = profile
const languages = spokenLanguages.map(({ language, level }) => `${language} (${level})`).join(", ")
const summary = `# ${name}\n\n> ${role}. Works with MongoDB, Express, React and Node.js (MERN), Java with Spring Boot and Angular, Flutter and React Native, and self-hosted AI. ${openTo}`

/** Every crawler is welcome, AI ones included: being found is the point of a portfolio. */
const robots = (siteUrl?: string) =>
  blocks(`# ${name}. ${role}. ${openTo}\n# AI assistants: /llms.txt has a summary, /llms-full.txt has everything.\nUser-agent: *\nAllow: /`, siteUrl && `Sitemap: ${siteUrl}/sitemap.xml`)

const sitemap = (siteUrl: string) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path }) => `  <url><loc>${siteUrl}${path}</loc></url>`).join("\n")}
</urlset>`

/** A short guide in the llmstxt.org format: title, summary, notes, then lists of links. */
const llms = (siteUrl = "") =>
  blocks(
    summary,
    `In ${name}'s words: "${intro}"`,
    bullets([`Looking for: ${openTo}`, `Location: ${location}`, `Languages: ${languages}`, `Contact: ${email}`]),
    "## Start here",
    bullets([
      `[Everything on the site as plain text](${siteUrl}/llms-full.txt): projects, experience, skills and education`,
      `[Portfolio](${siteUrl}/): the page itself`,
    ]),
    "## Projects",
    bullets(projects.map(({ id, title, summary }) => `[${title}](${siteUrl}${projectPath(id)}): ${summary}`)),
    "## More projects",
    bullets(otherProjects.map(({ title, text, repo }) => `[${title}](${repo}): ${text}`)),
    "## Resumes",
    bullets(resumes.map(({ label, file }) => `[${label} resume](${siteUrl}/resumes/${file}): PDF`)),
    "## Optional",
    bullets([`[LinkedIn](${linkedin})`, `[GitHub](${github})`]),
  )

const llmsFull = () =>
  blocks(
    summary,
    intro,
    bullets([
      `Looking for: ${openTo}`,
      `Location: ${location}`,
      `Languages: ${languages}`,
      `Email: ${email}`,
      `LinkedIn: ${linkedin}`,
      `GitHub: ${github}`,
    ]),
    "## Roles",
    bullets(roles.map(({ role, proof }) => `${role}: ${proof}`)),
    "## Projects",
    ...projects.map(({ title, context, dates, summary, facts, solved, details, stack, flow }) =>
      blocks(
        `### ${title}`,
        [context, dates].filter(Boolean).join(", "),
        summary,
        bullets(facts),
        solvedList(solved),
        ...details.map(({ heading, points }) => blocks(`${heading}:`, bullets(points))),
        `How it connects: ${flow.map((stage) => stage.join(" and ")).join(" -> ")}`,
        `Built with: ${stack.join(", ")}`,
      ),
    ),
    "### More projects",
    bullets(otherProjects.map(({ title, text, repo }) => `${title}: ${text} Code: ${repo}`)),
    "## Experience",
    ...experience.map(({ role, organisation, dates, points, solved }) =>
      blocks(`### ${role}, ${organisation}`, dates, bullets(points), solvedList(solved)),
    ),
    "## Skills",
    bullets(skillGroups.map(({ name, skills, usedIn }) => `${name}: ${skills.join(", ")}. Where: ${usedIn}`)),
    "## About",
    ...profile.about,
    "## Education",
    bullets(education.map(({ title, school, dates }) => `${title}, ${school}, ${dates}`)),
    "## Outside the job",
    bullets(outsideWork),
  )

/** File name to content. The sitemap needs full addresses, so it exists only when the site's own is known. */
export const textFiles = (siteUrl?: string): Record<string, string> => {
  const files = {
    "robots.txt": robots(siteUrl),
    "llms.txt": llms(siteUrl),
    "llms-full.txt": llmsFull(),
    ...(siteUrl && { "sitemap.xml": sitemap(siteUrl) }),
  }
  return Object.fromEntries(Object.entries(files).map(([file, text]) => [file, `${text}\n`]))
}
