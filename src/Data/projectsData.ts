import { Project } from "@/Type";

export const projectsData: Project[] = [
    {
        id: "professional-opportunities-platform",
        title: "Professional Opportunities Management Platform",
        description: "Architected and developed a comprehensive full-stack web application for managing professional opportunities. Features real-time job matching, automated application tracking, AI-powered resume analysis, and a complete DevOps CI/CD pipeline with 85.5% test coverage.",
        period: "Jan 2024 - May 2024",
        badges: ["ReactJS", "ExpressJS", "MongoDB", "Jenkins", "Docker", "Azure", "Groq API", "Redux"],
        features: [
            "Web Scraping for Global Data Analysis",
            "AI Chatbot Integration with LLM",
            "Collaborative Filtering Recommendation System",
            "Microsoft Azure Cloud Hosting"
        ],
        technologies: ["ReactJS", "ExpressJS", "MongoDB", "Jenkins", "Docker", "Azure", "Groq API", "Redux"],
        imageSide: "left",
        variant: "featured"
    },
    {
        id: "freelance-platform",
        title: "Innovative Freelance Platform",
        description: "Designed and deployed a scalable freelance platform using microservices architecture, improving system efficiency by 30%. Utilized Docker for containerization and Keycloak for secure user management with comprehensive role-based access control.",
        period: "Oct 2023 - Dec 2023",
        badges: ["Spring Boot", "Angular", "Docker", "Keycloak", "SQL", "Gateway"],
        features: [
            "30% System Efficiency Improvement",
            "Microservices Architecture",
            "Secure User Management with Keycloak"
        ],
        technologies: ["Spring Boot", "Angular", "Docker", "Keycloak", "SQL", "Gateway"],
        imageSide: "right",
        variant: "default"
    }
];