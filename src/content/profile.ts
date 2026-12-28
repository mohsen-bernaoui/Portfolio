// Every word on the page lives in src/content, so facts can be updated without touching layout.

export const profile = {
  name: "Mohsen Bernaoui",
  role: "Full-stack developer in Tunis",
  openTo: "Open to full-stack and AI roles, in Tunisia or remote.",
  intro:
    "I build web and mobile products end to end with React, Node.js and Java. Recent work: an ESG reporting platform with about 200 API endpoints, AI on self-hosted models, and Android apps that work with no signal.",
  about: [
    "I studied electronics and automation before software engineering. Since then I have mostly worked on systems made of parts that have to keep working together: store connectors, AI services, platforms with several kinds of user.",
    "So I plan for the bad day early. What happens when a service is down, when the same message arrives twice, or when a model is slow? You can read those answers on each project's page.",
  ],
  location: "Tunis, Tunisia",
  email: "Mohsen.Bernaoui@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohsen-bernaoui/",
  github: "https://github.com/mohsen-bernaoui",
  photo: { src: "/mohsen-bernaoui.jpg", alt: "Portrait of Mohsen Bernaoui", size: 480 },
}

export type ResumeId = "full-stack" | "java" | "backend" | "mobile" | "ai"

export const resumes: { id: ResumeId; label: string; file: string }[] = [
  { id: "full-stack", label: "Full-stack", file: "Mohsen_Bernaoui_FullStack_Resume_2026.pdf" },
  { id: "java", label: "Java and Spring Boot", file: "Mohsen_Bernaoui_SpringBoot_Angular_Resume_2026.pdf" },
  { id: "backend", label: "Backend (Java, Go, Rust)", file: "Mohsen_Bernaoui_Backend_Resume_2026.pdf" },
  { id: "mobile", label: "Mobile (Flutter, React Native)", file: "Mohsen_Bernaoui_Mobile_Resume_2026.pdf" },
  { id: "ai", label: "AI engineer", file: "Mohsen_Bernaoui_AI_Engineer_Resume_2026.pdf" },
]

export const resumePath = (id: ResumeId) => `/resumes/${resumes.find((resume) => resume.id === id)!.file}`

export const education = [
  { title: "Engineering Degree in Software Engineering", school: "Esprit, Ariana", dates: "Sep 2022 to Jul 2025" },
  {
    title: "Diploma in Electronics, Electrical Engineering and Automation",
    school: "Faculty of Sciences of Tunis El Manar",
    dates: "Sep 2019 to Jul 2022",
  },
]

export const outsideWork = [
  "Presented the AI-powered ESG reporting solution to industry professionals at an event at the Sheraton Tunis.",
  "Competed in IEEE Xtreme with three teammates as part of the IEEE Computer Society chapter at Esprit.",
  "Follows Formula 1 engineering and technology.",
]

export const spokenLanguages = [
  { language: "Arabic", level: "native" },
  { language: "French", level: "native" },
  { language: "English", level: "fluent" },
]
