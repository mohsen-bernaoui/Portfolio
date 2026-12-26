import type { ResumeId } from "./profile"

/** A real difficulty and what was done about it. */
export type Solved = { problem: string; solution: string }

export type Project = {
  /** Anchor on the home page. */
  id: string
  /** Address of the project's own page: /projects/slug/. Changing it breaks links people already have. */
  slug: string
  title: string
  /** For search results, up to about 155 characters. */
  description: string
  /** The resume that fits this work, by id in profile.ts. */
  resume: ResumeId
  /** Shown on the project's own page only. */
  details: { heading: string; points: string[] }[]
  context: string
  dates?: string
  summary: string
  facts: string[]
  solved: Solved[]
  stack: string[]
  /** How data moves through the system, top to bottom. Items in one stage sit side by side. */
  flow: string[][]
}

export const projects: Project[] = [
  {
    id: "esg",
    slug: "esg-reporting-platform",
    description:
      "How I built an ESG reporting platform with React, Node.js and FastAPI: about 200 API endpoints, four kinds of user, document checks and PDF reports.",
    resume: "full-stack",
    details: [
      {
        heading: "Four kinds of user",
        points: [
          "New users find a company to join, or add their own.",
          "Employees see their company, their requests and their dashboard.",
          "Owners handle employees, join and promotion requests, verification documents, ESG metrics and permissions.",
          "Administrators check companies and their documents before they can use the platform.",
        ],
      },
      {
        heading: "How the code is organized",
        points: [
          "API routes and controllers are grouped by who uses them, so each space can change on its own.",
          "The front end keeps shared state in Redux Toolkit and server data in React Query, with one file of hooks per subject and more than 100 queries and updates.",
          "Models are trained and served differently for each pillar, so each pillar has its own FastAPI service.",
          "All model metrics share one base structure in MongoDB, with a collection per pillar.",
        ],
      },
    ],
    title: "ESG reporting platform",
    context: "Software engineering internship",
    dates: "Jan to Jul 2025",
    summary:
      "Companies register, get their legal documents verified, then follow their environmental, social and governance figures and export the reports.",
    facts: [
      "About 200 API endpoints and 12+ interactive dashboards over 50+ time-series metrics.",
      "Led the move from a monolith to 3 containerized FastAPI services behind an Nginx gateway.",
      "Document validation cut admin approval time from days to hours.",
      "A drag-and-drop report builder that exports to A4 PDF.",
    ],
    solved: [
      {
        problem: "New users, employees, owners and administrators each need a different application.",
        solution: "One codebase with a separate route tree and navigation for each of them, on the site and in the API.",
      },
      {
        problem: "The nightly sync can run twice and must not store the same figures twice.",
        solution: "Every write updates the existing record for that metric, or creates it if there is none.",
      },
      {
        problem: "One failing model could stop the whole night's work.",
        solution: "Each model is handled on its own: the error is logged and the job moves on to the next.",
      },
      {
        problem: "Long reports have to break cleanly across printed pages.",
        solution: "Each section is drawn separately and then placed on an A4 page.",
      },
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "Node.js", "Express", "FastAPI", "MongoDB", "Docker"],
    flow: [["React app"], ["Express API"], ["Nginx gateway"], ["Environment", "Social", "Governance"]],
  },
  {
    id: "esg-ai",
    slug: "self-hosted-ai",
    description:
      "How I added AI explanations and forecasts to an ESG platform without an outside AI provider: RAG with ChromaDB, small open models on Ollama, nightly jobs.",
    resume: "ai",
    details: [
      {
        heading: "From document to explanation",
        points: [
          "ESG reference documents are converted from PDF to clean text.",
          "The text is cut into overlapping pieces, preferring paragraph and sentence ends.",
          "Each piece is turned into an embedding and stored in ChromaDB, in one collection per pillar.",
          "A question finds the closest pieces. The model receives the figures first, then up to two short extracts.",
          "If the search fails, the answer continues without extracts and says so in the response.",
        ],
      },
      {
        heading: "How the forecasts are made",
        points: [
          "Feature selection, short history windows and a split by time, so a model is never tested on its own past.",
          "Model families compared: SARIMAX, linear regression, random forest, XGBoost and LSTM.",
          "Each pillar ships as its own Docker image, behind one Nginx gateway.",
        ],
      },
    ],
    title: "Self-hosted AI for ESG data",
    context: "Part of the ESG internship",
    dates: "Jan to Jul 2025",
    summary:
      "Forecasts sustainability figures and explains them in French, using small open models on the platform's own servers.",
    facts: [
      "Answers are grounded in ESG reference documents, stored in ChromaDB by pillar.",
      "Llama 3.2, Qwen3 and SmolLM2 run on Ollama, one container per model.",
      "55 saved ensemble models forecast indicators organized by GRI standard.",
    ],
    solved: [
      {
        problem: "Company data should not go to an outside AI provider.",
        solution: "Small open models served in-house, which also keeps the cost low.",
      },
      {
        problem: "Generating text on ordinary processors is slow.",
        solution: "Explanations are written by a nightly job and stored, so nobody waits for them on screen.",
      },
      {
        problem: "Small models drift or make things up.",
        solution: "The prompt is limited to the supplied figures and short extracts from the documents.",
      },
      {
        problem: "Many indicators have only one value a year to learn from.",
        solution: "Short history windows, simple models in the mix, and several models combined by their past error.",
      },
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "Ollama", "LangChain", "scikit-learn", "Darts", "Docker"],
    flow: [
      ["ESG documents", "Metrics and forecasts"],
      ["Search in ChromaDB"],
      ["Open model on Ollama"],
      ["Explanation in French"],
    ],
  },
  {
    id: "commerce",
    slug: "ecommerce-integrations",
    description:
      "How I connected Shopify, WooCommerce and PrestaShop to one API: signed webhooks, duplicate checks, retries, a circuit breaker and full history sync.",
    resume: "full-stack",
    details: [
      {
        heading: "The three connectors",
        points: [
          "Shopify: an app in TypeScript with account linking, webhook logs, charts, and health and metrics endpoints.",
          "WooCommerce: a PHP plugin with batched history sync, recovery of stuck syncs, a failure log and API keys encrypted with AES-256.",
          "PrestaShop: a PHP module with about 30 hooks, signed requests and full or partial sync in batches of 250.",
        ],
      },
      {
        heading: "The API they talk to",
        points: [
          "About 80 endpoints: connecting a store, replacing its key, one route per event, and bulk sync.",
          "Each store has its own key, which can be replaced without reconnecting the others.",
          "Redis remembers events for 7 days and refuses repeats.",
          "A second sync is refused while one is already running.",
        ],
      },
    ],
    title: "E-commerce integration suite",
    context: "Independent product",
    summary:
      "Three store connectors that stream orders, customers, products and coupons to one central marketing API.",
    facts: [
      "A Shopify app in TypeScript, and WooCommerce and PrestaShop connectors in PHP.",
      "First-time sync of a store's history, then live events.",
      "GDPR webhooks, encrypted API keys, merchant dashboards and Prometheus metrics.",
    ],
    solved: [
      {
        problem: "Anyone could send a fake order to a public address.",
        solution: "The signature of every Shopify request is checked before it is processed.",
      },
      {
        problem: "Shopify can deliver the same event more than once.",
        solution: "Each delivery ID is stored and checked, so repeats are skipped.",
      },
      {
        problem: "The receiving server can go down.",
        solution:
          "Three attempts with growing delays. After five failures the app stops sending and tests again a minute later.",
      },
      {
        problem: "An event that still fails must not disappear.",
        solution: "It is saved, and can be sent again from the logs page.",
      },
    ],
    stack: ["TypeScript", "React Router", "Shopify Polaris", "Prisma", "PostgreSQL", "PHP", "Docker", "GitHub Actions"],
    flow: [["Shopify", "WooCommerce", "PrestaShop"], ["Verify, de-duplicate, retry"], ["Marketing API"]],
  },
  {
    id: "jobs",
    slug: "job-platform",
    description:
      "A MERN job platform built by a team: resume import with a language model, job-market data, real-time messaging, and Jenkins and SonarQube pipelines.",
    resume: "full-stack",
    details: [
      {
        heading: "Resume import, my part",
        points: [
          "The PDF is uploaded and its text extracted.",
          "A Mixtral model on Groq receives the text and the current profile, and must answer in strict JSON.",
          "The answer is merged into the profile and saved, and “present” becomes today's date.",
        ],
      },
      {
        heading: "Job-market data, my part",
        points: [
          "Public job listings are collected by place and keyword, with retries.",
          "A second pass opens each job for its description, seniority and industry.",
          "Charts show the top skills, companies, places and seniority levels, with export to PDF, CSV and Excel.",
        ],
      },
      {
        heading: "What the team's platform does",
        points: [
          "Sign-in with email, Google, GitHub or LinkedIn.",
          "Profiles, offers, applications, a calendar and dashboards.",
          "Notifications and messages in real time, and a chatbot that knows the user's profile.",
        ],
      },
    ],
    title: "Professional opportunities platform",
    context: "Team engineering project",
    dates: "Jan to May 2024",
    summary:
      "A job platform with real-time notifications and messaging, application tracking and AI help with resumes.",
    facts: [
      "My part included the resume-to-profile import and the job-market data collection.",
      "Job recommendations scored on skills, location and past interactions.",
      "Jenkins and SonarQube pipelines with Jest tests at 85% coverage.",
    ],
    solved: [
      {
        problem: "Filling in a profile by hand is tedious.",
        solution: "Upload a PDF resume: a language model reads it and fills in education, experience, projects and skills.",
      },
      {
        problem: "Imported data must not repeat what the profile already holds.",
        solution: "Projects are matched by title, education by degree and school, and duplicate skills are dropped.",
      },
      {
        problem: "Job descriptions are free text, so nobody can see which skills are in demand.",
        solution: "A dictionary of 474 skills picks them out of public listings and feeds the charts and exports.",
      },
    ],
    stack: ["React", "Node.js", "MongoDB", "Socket.IO", "Groq", "Jenkins", "Docker", "Azure"],
    flow: [["Resume PDF"], ["Text extraction"], ["Groq language model"], ["Candidate profile"]],
  },
  {
    id: "marketplace",
    slug: "java-microservices-marketplace",
    description:
      "A freelance marketplace in Java microservices: Spring Boot services behind Spring Cloud Gateway, Eureka discovery, Keycloak sign-in and Stripe payments.",
    resume: "java",
    details: [
      {
        heading: "The services",
        points: [
          "Categories, offers, orders and reviews: one Spring Boot service each.",
          "A gateway as the single entry point, and Eureka as the address book.",
          "Payments in Node.js with Stripe, with its own MongoDB database.",
        ],
      },
      {
        heading: "From one application to several",
        points: [
          "An earlier version held the same subjects in one Spring Boot application.",
          "Splitting it gave each subject its own code and its own container.",
          "Each API is described with OpenAPI.",
        ],
      },
    ],
    title: "Freelance marketplace",
    context: "Java microservices project",
    dates: "Oct to Dec 2023",
    summary: "A marketplace split into services for categories, offers, orders and reviews, with central sign-in.",
    facts: [
      "Spring Cloud Gateway and Eureka discovery in front of Spring Boot services.",
      "A Node.js payment service using Stripe.",
      "Keycloak (OAuth 2.0) for authentication.",
    ],
    solved: [
      {
        problem: "Services have to find each other when addresses change.",
        solution: "Each one registers with Eureka and is looked up by name.",
      },
      {
        problem: "The client should not need to know how many services there are.",
        solution: "One gateway address that routes each request to the right service.",
      },
      {
        problem: "Each service should be deployable on its own.",
        solution: "A Dockerfile per service, and one Compose file to run them together.",
      },
    ],
    stack: ["Java", "Spring Boot", "Spring Cloud", "Angular", "Node.js", "Keycloak", "MySQL", "Docker"],
    flow: [["Angular app"], ["Spring Cloud Gateway"], ["Spring Boot services", "Node.js payments"], ["MySQL", "MongoDB"]],
  },
]

export const projectPath = (id: string) => {
  const project = projects.find((project) => project.id === id)
  if (!project) throw new Error(`No project with id "${id}"`)
  return `/projects/${project.slug}/`
}

export const otherProjects = [
  {
    title: "Support ticket dashboard",
    text: "Live ticket queue with SLA clocks and breach alerts over WebSockets. Spring Boot, Angular, PostgreSQL, Redis.",
    repo: "https://github.com/mohsen-bernaoui/helpdesk-sla-dashboard",
  },
  {
    title: "Meeting room booking",
    text: "Keycloak sign-in with three roles, and a database constraint that blocks double booking. Spring Boot, Angular Material, PostgreSQL.",
    repo: "https://github.com/mohsen-bernaoui/facility-booking-platform",
  },
  {
    title: "Course marketplace",
    text: "Spring Boot services behind a gateway, with payments that cannot charge twice. Angular, PostgreSQL, Keycloak.",
    repo: "https://github.com/mohsen-bernaoui/learning-marketplace",
  },
  {
    title: "Fitness coaching platform",
    text: "Trainers build workout and meal plans, clients follow their progress. The server decides from the login which records each person may open. Express 5, MongoDB, React, TypeScript.",
    repo: "https://github.com/mohsen-bernaoui/fitness-coaching-platform",
  },
  {
    title: "Job outreach tracker",
    text: "Sends job application emails with a daily limit and an opt-out link, and tracks the answers. React, Express, MongoDB.",
    repo: "https://github.com/mohsen-bernaoui/job-outreach-tracker",
  },
  {
    title: "LinkedIn outreach planner",
    text: "Turns your own LinkedIn data export into a daily plan. It never logs in or sends for you. React, FastAPI, PostgreSQL.",
    repo: "https://github.com/mohsen-bernaoui/linkedin-outreach-planner",
  },
  {
    title: "Recruitment website",
    text: "Candidates browse jobs and apply online. Administrators manage jobs, candidates and users, with charts. MongoDB, Express, React, Node.js.",
    repo: "https://github.com/mohsen-bernaoui/TuniTech",
  },
  {
    title: "Student residence manager",
    text: "Residences, rooms and reservations, with roles enforced by the server and capacity rules that hold under concurrent requests. Spring Boot, Angular, MySQL.",
    repo: "https://github.com/mohsen-bernaoui/student-residence-manager",
  },
  {
    title: "Inventory and invoicing API",
    text: "Stock, products, suppliers and invoices in one layered service, with tests and Docker Compose. Spring Boot, JPA, MySQL.",
    repo: "https://github.com/mohsen-bernaoui/inventory-invoicing-api",
  },
  {
    title: "Contact extraction tool",
    text: "Reads PDF, Excel, CSV, JSON and text files, repairs addresses that PDF text breaks apart, and writes one clean list. Python.",
    repo: "https://github.com/mohsen-bernaoui/contact-extraction-tool",
  },
]
