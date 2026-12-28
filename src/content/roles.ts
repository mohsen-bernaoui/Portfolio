/** What a visitor may be hiring for, with the work that proves it and the matching resume. */
export const roles = [
  {
    role: "Full-stack developer",
    proof: "One ESG platform from the database to the PDF report: about 200 API endpoints and a React app for four kinds of user.",
    work: { project: "esg", label: "ESG reporting platform" },
    resume: "full-stack",
  },
  {
    role: "AI engineer",
    proof: "Explanations and forecasts from open models on the platform's own servers, with no outside AI provider.",
    work: { project: "esg-ai", label: "Self-hosted AI" },
    resume: "ai",
  },
  {
    role: "Java developer",
    proof: "A marketplace split into Spring Boot services, with one gateway, service discovery and a separate payment service.",
    work: { project: "marketplace", label: "Freelance marketplace" },
    resume: "java",
  },
  {
    role: "Backend developer",
    proof: "A fraud platform in Rust and Go that holds a payment rather than approve one nobody checked.",
    work: { project: "fraud", label: "Fraud detection" },
    resume: "backend",
  },
  {
    role: "Mobile developer",
    proof: "Android apps in Flutter and React Native that keep working with no signal, with releases you can install.",
    work: { project: "gatepass", label: "GatePass" },
    resume: "mobile",
  },
  {
    role: "Integration developer",
    proof: "Shopify, WooCommerce and PrestaShop connected to one API, built for the day that API is down.",
    work: { project: "commerce", label: "E-commerce suite" },
    resume: "full-stack",
  },
] as const
