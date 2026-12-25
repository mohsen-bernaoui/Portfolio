export type Project = {
  id: string
  title: string
  context: string
  dates?: string
  summary: string
  facts: string[]
  stack: string[]
  /** How data moves through the system, top to bottom. Items in one stage sit side by side. */
  flow: string[][]
}

export const projects: Project[] = [
  {
    id: "esg",
    title: "ESG reporting platform",
    context: "Software engineering internship",
    dates: "Jan to Jul 2025",
    summary:
      "An end-to-end platform for environmental, social and governance reporting, with separate spaces for employees, company owners and administrators.",
    facts: [
      "About 200 API endpoints and 12+ interactive dashboards over 50+ time-series metrics.",
      "Led the move from a monolith to 3 containerized FastAPI services behind an Nginx gateway.",
      "Document validation cut admin approval time from days to hours.",
      "AI explanations of metrics from a self-hosted RAG service.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "FastAPI", "MongoDB", "ChromaDB", "Ollama"],
    flow: [["React app"], ["Express API"], ["Nginx gateway"], ["Environment", "Social", "Governance"]],
  },
  {
    id: "commerce",
    title: "E-commerce integration suite",
    context: "Independent product",
    summary:
      "Three store connectors that stream orders, customers, products and coupons to one central marketing API.",
    facts: [
      "Signed or verified requests, duplicate suppression and retries with backoff.",
      "A circuit breaker, replay of failed events and Prometheus metrics.",
      "Historical data sync, GDPR webhooks, encrypted API keys and merchant dashboards.",
    ],
    stack: ["TypeScript", "React Router", "Shopify Polaris", "Prisma", "PostgreSQL", "PHP", "Docker"],
    flow: [["Shopify", "WooCommerce", "PrestaShop"], ["Verify, de-duplicate, retry"], ["Marketing API"]],
  },
  {
    id: "jobs",
    title: "Professional opportunities platform",
    context: "Team engineering project",
    dates: "Jan to May 2024",
    summary:
      "A job platform with real-time notifications and messaging, application tracking and AI help with resumes.",
    facts: [
      "My part included the LinkedIn job scraper and the resume-to-profile import.",
      "Job recommendations scored on skills, location and past interactions.",
      "Jenkins and SonarQube pipelines with Jest tests at 85% coverage.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Socket.IO", "Groq", "Jenkins", "Docker", "Azure"],
    flow: [["Resume PDF"], ["Text extraction"], ["Groq language model"], ["Candidate profile"]],
  },
  {
    id: "marketplace",
    title: "Freelance marketplace",
    context: "Java microservices project",
    dates: "Oct to Dec 2023",
    summary: "A marketplace split into services, with service discovery, one gateway and central sign-in.",
    facts: [
      "Spring Cloud Gateway and Eureka discovery in front of Spring Boot services.",
      "A Node.js payment service using Stripe.",
      "Keycloak (OAuth 2.0) for authentication and Docker for every service.",
    ],
    stack: ["Java", "Spring Boot", "Spring Cloud", "Angular", "Node.js", "Keycloak", "MySQL", "Docker"],
    flow: [["Angular app"], ["Spring Cloud Gateway"], ["Spring Boot services", "Node.js payments"], ["MySQL", "MongoDB"]],
  },
]

export const otherProjects = [
  {
    title: "Fitness coaching platform",
    text: "Admin, trainer and client roles with record-level access control. Express, MongoDB, React, TypeScript.",
  },
  { title: "Recruitment website", text: "Job listings, online applications and an admin dashboard. MERN." },
  {
    title: "Student residence manager",
    text: "Universities, rooms and reservations with JWT and CAPTCHA. Angular.",
  },
  { title: "Inventory and invoicing API", text: "Layered service with Spring Boot, JPA, MySQL and OpenAPI." },
  { title: "Contact extraction tool", text: "Extracts and checks email addresses from PDF and Excel files. Python." },
]
