import type { Solved } from "./projects"

export type Job = {
  role: string
  organisation: string
  dates: string
  points: string[]
  solved?: Solved[]
  /** Projects that came out of the job. */
  work?: { project: string; label: string }[]
}

export const experience: Job[] = [
  {
    role: "Freelance software engineer",
    organisation: "Remote, Tunisia",
    dates: "Jul 2025 to now",
    points: [
      "Delivered 5+ full-stack applications with React, TypeScript, Node.js and MongoDB.",
      "Built REST and GraphQL APIs with JWT, OAuth 2.0 and role-based access control.",
      "Built dashboards that reduced clients' manual reporting; deployed with Docker and Vercel.",
    ],
  },
  {
    role: "Software engineer intern",
    organisation: "ESG Analytics Platform, Tunis",
    dates: "Jan to Jul 2025",
    points: [
      "Architected the reporting platform and led its move to containerized services.",
      "Built JWT authentication, rate limiting, API logging and error handling.",
      "Improved front-end performance by 30%.",
    ],
    work: [
      { project: "esg", label: "ESG reporting platform" },
      { project: "esg-ai", label: "Self-hosted AI" },
    ],
  },
  {
    role: "Software engineering intern",
    organisation: "GA4 integration and live metrics, Tunis",
    dates: "Jun to Jul 2024",
    points: [
      "Built OAuth 2.0 authentication and Google sign-in.",
      "Moved core website reports to Google Analytics 4 and built custom charts, reducing manual analytics effort by 20%.",
    ],
    solved: [
      {
        problem: "Google replaced its old analytics with GA4, which organizes data differently.",
        solution: "Find each client's properties through the Admin API, then query the Data API property by property.",
      },
      {
        problem: "Reports need access to client accounts long after sign-in.",
        solution: "A refresh token is kept for each connected account.",
      },
      {
        problem: "Syncing the same day twice would double the numbers.",
        solution: "Match on platform, property and day before writing.",
      },
    ],
  },
  {
    role: "Freelance developer",
    organisation: "Horizon Formation",
    dates: "Jun to Jul 2024",
    points: [
      "Built a training-centre system: enrolment, scheduling, grades, diplomas, invoicing and salaries.",
      "About 120 API routes and 17 data models, with Recharts dashboards for 3 departments.",
    ],
    solved: [
      {
        problem: "Staff members need different rights.",
        solution: "Permissions such as “add student” or “edit teacher”, granted to each account.",
      },
      {
        problem: "The owner wants to see what staff change.",
        solution: "Every action by a staff account is written to an activity log.",
      },
      {
        problem: "Diplomas and invoices must look the same every time they are printed.",
        solution: "They are produced as PDF files on the server.",
      },
      {
        problem: "An expired session interrupts work.",
        solution: "The session renews itself in the background.",
      },
    ],
  },
  {
    role: "Python developer",
    organisation: "Esprit",
    dates: "Jun to Jul 2023",
    points: [
      "Cut manual data collection time by 30% with a Python web scraper.",
      "Cleaned the results with pandas and built Power BI dashboards for academic teams.",
    ],
  },
]
