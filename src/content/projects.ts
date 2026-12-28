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
  /** The public repository, when there is one. */
  repo?: string
}

export const projects: Project[] = [
  {
    id: "esg",
    slug: "esg-reporting-platform",
    description:
      "How I built an ESG reporting platform with React, Node.js and FastAPI: about 200 API endpoints, four kinds of user, document checks and PDF reports.",
    resume: "full-stack",
    repo: "https://github.com/mohsen-bernaoui/deep-cortex-esg",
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
    repo: "https://github.com/mohsen-bernaoui/deep-cortex-esg",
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
    id: "fraud",
    slug: "fraud-detection",
    description:
      "A card payment fraud platform: a Rust scoring engine over gRPC, Go services, an Angular analyst console, RabbitMQ and Kubernetes.",
    resume: "backend",
    repo: "https://github.com/mohsen-bernaoui/fraud-detection-platform",
    details: [
      {
        heading: "What an analyst can do",
        points: [
          "Watch payments live, each with its score and the rules that tripped.",
          "Work a review queue, riskiest first, with what else the card or device did.",
          "Preview a rule change against stored payments before saving it.",
        ],
      },
      {
        heading: "The second opinion",
        points: [
          "A small model is trained in Python and applied in Rust, and a test checks that both give the same estimate.",
          "On 3,000 held-out invented payments, flagging as many as the rules do, it found 56 of 88 frauds against the rules' 47.",
          "It changes no decision. The data is simulated, so this shows the pipeline and says nothing about real fraud.",
        ],
      },
    ],
    title: "Real-time fraud detection",
    context: "Personal project",
    summary: "A shop sends a card payment and gets approve, hold or decline back, with the reasons. Held payments go to an analyst.",
    facts: [
      "A Rust engine scores each payment over gRPC. Go services take payments and run the review queue.",
      "An Angular console with a live view, the queue and a preview of rule changes.",
      "Traced across services, deployable on Kubernetes, and tested end to end in CI.",
    ],
    solved: [
      {
        problem: "A shop that gets no answer sends the same payment again.",
        solution: "Each request carries a key. A retry gets the first answer back, and the same key with a different payment is refused.",
      },
      {
        problem: "The scoring engine can be down or slow.",
        solution: "The payment is held for review. It is never approved because nobody checked it.",
      },
      {
        problem: "The message broker can be down.",
        solution: "Each event is saved in the same transaction as its decision, and published when the broker returns.",
      },
      {
        problem: "A burst of payments can hit one card at once.",
        solution: "Each payment is written before the card's history is counted, so the burst cannot slip through an empty window.",
      },
      {
        problem: "Two analysts can decide the same case.",
        solution: "The second is told that someone else resolved it.",
      },
    ],
    stack: ["Rust", "Go", "gRPC", "Angular", "Python", "RabbitMQ", "YugabyteDB", "Traefik", "Kubernetes", "Docker"],
    flow: [["Shop"], ["Go payment service, scored by the Rust engine over gRPC"], ["RabbitMQ"], ["Go review service"], ["Angular console"]],
  },
  {
    id: "gatepass",
    slug: "offline-event-tickets",
    description:
      "Event tickets that open and get checked with no signal: a Flutter app, a Laravel and MySQL API and signed QR codes.",
    resume: "mobile",
    repo: "https://github.com/mohsen-bernaoui/gatepass-tickets",
    details: [
      {
        heading: "Three kinds of user",
        points: [
          "Attendees reserve a place, keep the ticket on the phone, or join the waiting list.",
          "Door staff open an event once while online, then scan with the camera.",
          "Organisers create events, watch who is inside and see tickets used twice.",
        ],
      },
      {
        heading: "The turnout forecast",
        points: [
          "A logistic regression estimates how likely each holder is to come.",
          "On 100 later events it had not seen, its headcount was off by 6.7 people on average, against 9.7 for one show rate for everyone.",
          "It is trained on generated data, so it shows the method and says nothing about real audiences.",
        ],
      },
    ],
    title: "GatePass: offline event tickets",
    context: "Personal project",
    summary: "An Android app for attendees, door staff and organisers. A queue at a door is where mobile data fails, so checking a ticket needs none.",
    facts: [
      "A Flutter app on a Laravel and MySQL API, with a release you can install.",
      "Tickets are signed with Ed25519, and door phones hold only the public key.",
      "A waiting list that fills cancelled places in order.",
    ],
    solved: [
      {
        problem: "The door has no signal.",
        solution: "Every ticket is signed, so a staff phone tells a real one from a fake without asking the server.",
      },
      {
        problem: "A lost staff phone must not be able to print tickets.",
        solution: "It holds the public key, which can check a ticket and cannot make one.",
      },
      {
        problem: "A venue's Wi-Fi sign-in page can answer in the server's place.",
        solution: "The saved guest list opens the door, and each scan stays on the phone until the server has recorded it.",
      },
      {
        problem: "Many people can reserve the last places at once.",
        solution: "Each change locks the event first. A test starts twenty processes against five places and expects exactly five tickets.",
      },
      {
        problem: "Two doors that are both offline cannot know about each other.",
        solution: "The server flags the second use when the phones upload, and the organiser sees who and when.",
      },
    ],
    stack: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "Ed25519", "scikit-learn", "Docker"],
    flow: [["Signed QR ticket"], ["Door phone checks it offline"], ["Laravel API, when signal returns"], ["MySQL"]],
  },
  {
    id: "sitecheck",
    slug: "offline-site-inspections",
    description:
      "Offline-first site inspections for Android: React Native, NestJS and PostgreSQL, with field-by-field conflict review and search by meaning.",
    resume: "mobile",
    repo: "https://github.com/mohsen-bernaoui/sitecheck-inspections",
    details: [
      {
        heading: "On site",
        points: [
          "Start an inspection from a checklist, mark defects, add notes, severity and photos, all offline.",
          "A bar at the top always says what is still only on the phone.",
          "Share the inspection as a PDF, which says so if anything had not been sent.",
        ],
      },
      {
        heading: "Past defects",
        points: [
          "A small language model turns each defect into a vector, stored in PostgreSQL with pgvector.",
          "On 18 descriptions worded differently from the defect they refer to, it ranked the right one first 16 times; matching shared words managed 4.",
          "That test set is small and invented.",
        ],
      },
    ],
    title: "SiteCheck: offline site inspections",
    context: "Personal project",
    summary: "Safety inspections happen in basements and plant rooms with no signal. Every tap is saved on the phone first and sent later.",
    facts: [
      "A React Native app on a NestJS and PostgreSQL API, with a release you can install.",
      "When two people changed the same field, it asks which to keep.",
      "Each organisation sees only its own records.",
    ],
    solved: [
      {
        problem: "Two people can edit the same note while both are offline.",
        solution: "The server compares what the phone saw, what it has now and what the phone wants. It never picks a winner.",
      },
      {
        problem: "A change can be saved while the answer is lost on the way back.",
        solution: "The phone sends exactly the same change again, so the server recognises it.",
      },
      {
        problem: "One bad record must not block everything behind it.",
        solution: "The server answers each change on its own: saved, conflicting or refused with a reason.",
      },
      {
        problem: "A phone could be told about change 12 while change 11 is still being saved.",
        solution: "Numbers come from one sequence, and writes take turns behind a database lock.",
      },
    ],
    stack: ["React Native", "Expo", "TypeScript", "NestJS", "PostgreSQL", "pgvector", "SQLite", "Docker"],
    flow: [["Database on the phone"], ["Sync, field by field"], ["NestJS API"], ["PostgreSQL with pgvector"]],
  },
  {
    id: "jobs",
    slug: "job-platform",
    description:
      "A MERN job platform built by a team: resume import with a language model, job-market data, real-time messaging, and Jenkins and SonarQube pipelines.",
    resume: "full-stack",
    repo: "https://github.com/mohsen-bernaoui/Hestia",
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
    repo: "https://github.com/mohsen-bernaoui/freelance-marketplace",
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
    title: "Parcel tracking",
    text: "Signed carrier webhooks into Kafka, a Quarkus GraphQL API, a .NET notification service and a React dashboard that estimates the arrival day. PostgreSQL, SQL Server, Kubernetes.",
    repo: "https://github.com/mohsen-bernaoui/parcel-tracking-platform",
  },
  {
    title: "DonorPulse",
    text: "Blood donor alerts near a hospital: a React Native app on a Kotlin Ktor API with PostGIS, and a model that picks who to ask first.",
    repo: "https://github.com/mohsen-bernaoui/donorpulse",
  },
  {
    title: "SplitSnap",
    text: "Splits a receipt to the cent. A Flutter app that reads it on the phone with ML Kit, with no server and no internet permission.",
    repo: "https://github.com/mohsen-bernaoui/splitsnap",
  },
  {
    title: "Support ticket dashboard",
    text: "Live ticket queue with SLA clocks and breach alerts over WebSockets, and a suggested category and priority for new tickets. Spring Boot, Angular, PostgreSQL, Redis.",
    repo: "https://github.com/mohsen-bernaoui/helpdesk-sla-dashboard",
  },
  {
    title: "Meeting room booking",
    text: "Keycloak sign-in with three roles, a database constraint that blocks double booking, and a reminder for people who often forget. Spring Boot, Angular Material, PostgreSQL.",
    repo: "https://github.com/mohsen-bernaoui/facility-booking-platform",
  },
  {
    title: "Inventory and invoicing API",
    text: "Stock, products and invoices, with a demand forecast that says what to order. Spring Boot 4, JPA, MySQL.",
    repo: "https://github.com/mohsen-bernaoui/inventory-invoicing-api",
  },
  {
    title: "Job application mailer",
    text: "Sends applications from your own Gmail, one approved message at a time, and reads the replies. FastAPI, SQLite or PostgreSQL.",
    repo: "https://github.com/mohsen-bernaoui/startup-mailer",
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
    title: "Contact extraction tool",
    text: "Turns PDF, Excel, CSV, JSON and text files into one clean contact list. Angular 22, FastAPI, DuckDB.",
    repo: "https://github.com/mohsen-bernaoui/contact-extraction-tool",
  },
  {
    title: "H-1B salary explorer",
    text: "What US employers declare they pay, searchable. Django, CockroachDB, Docker.",
    repo: "https://github.com/mohsen-bernaoui/Web-Scrapper",
  },
  {
    title: "Salary tracker",
    text: "Imports saved job-search pages and follows pay over time. Django, TimescaleDB.",
    repo: "https://github.com/mohsen-bernaoui/LinkedIn_Scraper",
  },
  {
    title: "Job outreach tracker",
    text: "Sends job application emails with a daily limit and an opt-out link, and tracks the answers. React, Express, PostgreSQL.",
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
    text: "Residences, rooms and reservations, with roles enforced by the server and capacity rules that hold under concurrent requests. Spring Boot, Angular, Oracle.",
    repo: "https://github.com/mohsen-bernaoui/student-residence-manager",
  },
]
