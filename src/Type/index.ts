export interface TimelineItem {
    id: string;
    icon: React.ComponentType<any>;
    title: string;
    period: string;
    badgeVariant?: "secondary" | "default";
    items: {
        title: string;
        period: string;
        description: string;
    }[];
}

export interface Project {
    id: string;
    title: string;
    description: string;
    period: string;
    badges: string[];
    features: string[];
    technologies: string[];
    imageSide?: "left" | "right";
    variant?: "featured" | "default";
}

export interface SkillCategory {
    title: string;
    icon: React.ComponentType<any>;
    skills: string[];
}