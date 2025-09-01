import { GraduationCap, Code, Briefcase, Building } from "lucide-react";
import { TimelineItem } from "@/Type";

export const timelineData: TimelineItem[] = [
    {
        id: "education",
        icon: GraduationCap,
        title: "Education Foundation",
        period: "2019-2025",
        items: [
            {
                title: "Software Engineering, Esprit",
                period: "2022-2025 | Ariana, Tunisia",
                description: "Full-stack development (MERN), data analysis, and DevOps practices"
            },
            {
                title: "Electronics & Automation, Faculty of Sciences",
                period: "2019-2022 | Tunis, Tunisia",
                description: "Microcontrollers and IoT systems foundation"
            }
        ]
    },
    {
        id: "early-projects",
        icon: Code,
        title: "First Steps in Development",
        period: "2023",
        items: [
            {
                title: "Python Web Scraper & Power BI Analytics",
                period: "Esprit | June-July 2023",
                description: "Built web scraper reducing manual data collection by 30%, generated insights with Power BI"
            }
        ]
    },
    {
        id: "professional",
        icon: Briefcase,
        title: "Professional Growth",
        period: "2024",
        items: [
            {
                title: "Freelance Software Developer",
                period: "Horizon Formation | June-July 2024",
                description: "RBAC implementation, API logging, interactive dashboards with 15% efficiency improvement"
            },
            {
                title: "GA4 Integration Specialist",
                period: "Live Metrics | June-July 2024",
                description: "OAuth 2.0 authentication, GA4 APIs, custom charts reducing analytics efforts by 20%"
            }
        ]
    },
    {
        id: "current",
        icon: Building,
        title: "Current Focus",
        period: "2025",
        badgeVariant: "default",
        items: [
            {
                title: "ESG Analytics Platform",
                period: "Software Engineering Intern | Jan-July 2025",
                description: "Leading AI-powered ESG analytics with microservices, RAG pipeline, and real-time dashboards"
            }
        ]
    }
];