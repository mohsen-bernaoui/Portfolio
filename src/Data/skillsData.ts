import { Globe, Code, Building, Award } from "lucide-react";

export const skillsData = {
    categories: [
        {
            title: "Frontend",
            icon: Globe,
            skills: ["React", "Angular", "TypeScript", "Redux", "Tailwind"]
        },
        {
            title: "Backend",
            icon: Code,
            skills: ["Node.js", "Express", "Spring Boot", "FastAPI", "Python"]
        },
        {
            title: "DevOps",
            icon: Building,
            skills: ["Docker", "Jenkins", "Nginx", "Azure", "Git"]
        },
        {
            title: "Databases & AI",
            icon: Award,
            skills: ["MongoDB", "PostgreSQL", "LLaMA3", "Ollama", "RAG Pipeline"]
        }
    ],
    languages: [
        { name: "Arabic", level: "Native" },
        { name: "French", level: "Native" },
        { name: "English", level: "Fluent" }
    ],
    interests: [
        {
            icon: Award,
            title: "IEEE CS Chapter",
            description: "Collaborated in IEEE XTREME coding challenges"
        },
        {
            icon: Globe,
            title: "Formula 1 Enthusiast",
            description: "Passionate about racing engineering and technology"
        }
    ]
};