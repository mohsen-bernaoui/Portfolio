/** Each group says where it was used, because a list of names proves nothing. */
export const skillGroups = [
  {
    name: "Front-end",
    skills: ["React", "TypeScript", "Angular", "Redux Toolkit", "Zustand", "React Query", "React Hook Form", "Zod", "Tailwind CSS", "Vite"],
    usedIn: "The ESG web app, Horizon Formation and the fitness platform.",
  },
  {
    name: "Mobile",
    skills: ["Flutter", "Dart", "React Native", "Expo", "offline-first sync", "SQLite", "ML Kit"],
    usedIn: "Personal Android apps: GatePass, SplitSnap, SiteCheck and DonorPulse.",
  },
  {
    name: "Back-end",
    skills: ["Node.js", "Express", "NestJS", "FastAPI", "Django", "Laravel", "REST", "GraphQL", "Socket.IO", "webhooks", "scheduled jobs"],
    usedIn: "The ESG API, its AI services and the store connectors; NestJS, Django and Laravel in personal projects.",
  },
  {
    name: "Java and Kotlin",
    skills: ["Spring Boot", "Spring Cloud Gateway", "Eureka", "Quarkus", "JPA", "Ktor", "Mockito"],
    usedIn: "The freelance marketplace, booking and inventory; Quarkus in parcel tracking, Ktor in DonorPulse.",
  },
  {
    name: "Go, Rust and messaging",
    skills: ["Go", "Rust", "gRPC", ".NET", "Kafka", "RabbitMQ"],
    usedIn: "Personal projects: fraud detection and parcel tracking.",
  },
  {
    name: "AI",
    skills: ["RAG", "LLM APIs", "Ollama", "LangChain", "ChromaDB", "embeddings", "scikit-learn", "XGBoost", "prompt engineering"],
    usedIn: "ESG explanations and forecasts, the resume import, and small models in personal projects.",
  },
  {
    name: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Oracle", "SQL Server", "Redis", "CockroachDB", "TimescaleDB", "DuckDB", "YugabyteDB", "Prisma"],
    usedIn: "MongoDB on most client work, PostgreSQL and MySQL in the Java services, the others in personal projects.",
  },
  {
    name: "Delivery and quality",
    skills: ["Docker", "Kubernetes", "Nginx", "GitHub Actions", "Jenkins", "SonarQube", "Jest", "Playwright", "Prometheus", "Grafana", "Azure"],
    usedIn: "Jenkins and SonarQube on the job platform, GitHub Actions on the Shopify app, Kubernetes in personal projects.",
  },
  {
    name: "Security",
    skills: ["JWT", "OAuth 2.0", "Keycloak", "role-based access", "HMAC verification", "AES encryption"],
    usedIn: "Signed requests in the store connectors, Google sign-in on the analytics and job platforms.",
  },
  {
    name: "Also",
    skills: ["Python", "PHP", "SQL", "C"],
    usedIn: "Python in the AI services and data tools, PHP in the WooCommerce and PrestaShop connectors.",
  },
]
