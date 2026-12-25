/** Each group says where it was used, because a list of names proves nothing. */
export const skillGroups = [
  {
    name: "Front-end",
    skills: ["React", "TypeScript", "Angular", "Redux Toolkit", "Zustand", "React Query", "React Hook Form", "Zod", "Tailwind CSS", "Vite"],
    usedIn: "The ESG web app, Horizon Formation and the fitness platform.",
  },
  {
    name: "Back-end",
    skills: ["Node.js", "Express", "FastAPI", "REST", "GraphQL", "Socket.IO", "webhooks", "scheduled jobs"],
    usedIn: "The ESG API, its AI services and the store connectors.",
  },
  {
    name: "Java",
    skills: ["Spring Boot", "Spring Cloud Gateway", "Eureka", "JPA", "Mockito"],
    usedIn: "The freelance marketplace and the inventory API.",
  },
  {
    name: "AI",
    skills: ["RAG", "LLM APIs", "Ollama", "LangChain", "ChromaDB", "prompt engineering", "scikit-learn", "XGBoost"],
    usedIn: "ESG explanations and forecasts, and the resume import.",
  },
  {
    name: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Prisma"],
    usedIn: "MongoDB on most projects, PostgreSQL in the Shopify app, MySQL in the Java services.",
  },
  {
    name: "Delivery and quality",
    skills: ["Docker", "Nginx", "GitHub Actions", "Jenkins", "SonarQube", "Jest", "Prometheus", "Grafana", "Azure"],
    usedIn: "Jenkins and SonarQube on the job platform, GitHub Actions and Prometheus on the Shopify app.",
  },
  {
    name: "Security",
    skills: ["JWT", "OAuth 2.0", "Keycloak", "role-based access", "HMAC verification", "AES encryption"],
    usedIn: "Signed requests in the store connectors, Google sign-in on the analytics and job platforms.",
  },
  {
    name: "Also",
    skills: ["Python", "PHP", "SQL", ".NET", "C"],
    usedIn: "Python in the AI services and data tools, PHP in the WooCommerce and PrestaShop connectors.",
  },
]
