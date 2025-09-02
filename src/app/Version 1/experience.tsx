"use client";

import { useState, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  MapPin,
  Building,
  Award,
  TrendingUp,
  Users,
  Code,
  Star,
  X,
} from "lucide-react";
import { ScrollAnimation } from "./scroll-animation";
import { AppleCardsCarousel } from "@/components/ui/apple-cards-carousel";
import { useOutsideClick } from "@/hooks/use-outside-click";

export function Experience() {
  const [expandedCards, setExpandedCards] = useState<number[]>([]);
  const modalRef0 = useRef<HTMLDivElement>(null);
  const modalRef1 = useRef<HTMLDivElement>(null);
  const modalRef2 = useRef<HTMLDivElement>(null);
  const modalRef3 = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      title: "ESG Analytics Platform",
      role: "Intern",
      company: "ESG Analytics Platform",
      period: "01/2025 – 07/2025",
      location: "Tunis, Lac 3",
      type: "Internship",
      color: "from-blue-500 to-cyan-500",
      icon: <TrendingUp className="h-5 w-5" />,
      carouselImage:
        "https://cdn.pixabay.com/photo/2025/05/31/20/23/trees-9634157_640.jpg",
      achievements: [
        "Architected end-to-end solution that reduced ESG reporting time",
        "Deployed 3 containerized FastAPI microservices with Nginx load balancing",
        "Built custom RAG pipeline leveraging Ollama-hosted LLaMA3 and Qwen LLMs",
        "Designed MongoDB schemas supporting 50+ time-series ESG metrics",
        "Built 12+ real-time ESG dashboards achieving 30% performance gain",
        "Spearheaded migration from monolithic to microservices architecture",
      ],
      technologies: [
        "React 18",
        "TypeScript",
        "Redux",
        "FastAPI",
        "MongoDB",
        "Docker",
        "Nginx",
        "Ollama",
      ],
      impact: "30% performance improvement, 50+ metrics supported",
    },
    {
      title: "Google Analytics 4 Integration",
      role: "Software Engineering Intern",
      company: "Live Metrics",
      period: "06/2024 – 07/2024",
      location: "Tunis, Lac 3",
      type: "Internship",
      color: "from-green-500 to-emerald-500",
      icon: <Code className="h-5 w-5" />,
      carouselImage:
        "https://cdn.pixabay.com/photo/2016/10/09/08/32/digital-marketing-1725340_640.jpg",
      achievements: [
        "Developed authentication mechanisms using OAuth 2.0 with refresh and access tokens",
        "Integrated Google Analytics 4 (GA4) APIs for data collection and visualization",
        "Created custom visual charts, reducing manual analytics efforts by 20%",
      ],
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "GraphQL",
        "Redux",
        "OAuth 2.0",
        "GA4",
      ],
      impact: "20% reduction in manual analytics efforts",
    },
    {
      title: "Freelance Software Developer",
      role: "Developer",
      company: "Horizon Formation",
      period: "06/2024 – 07/2024",
      location: "Remote",
      type: "Freelance",
      color: "from-purple-500 to-pink-500",
      icon: <Users className="h-5 w-5" />,
      carouselImage:
        "https://cdn.pixabay.com/photo/2016/02/03/16/56/meeting-1177453_640.jpg",
      achievements: [
        "Implemented secure authentication using Axios interceptors with refresh and access tokens",
        "Designed Role-Based Access Control (RBAC) model for efficient user permission management",
        "Integrated API logging features, enhancing team efficiency by 15%",
        "Developed custom interactive dashboards using Recharts, reducing manual analytics by 20%",
        "Deployed application on Vercel for streamlined hosting",
      ],
      technologies: ["React", "Node.js", "Axios", "Recharts", "Vercel"],
      impact: "15% team efficiency improvement",
    },
    {
      title: "Python Web Scraper for Data Analysis",
      role: "Developer",
      company: "Esprit",
      period: "06/2023 – 07/2023",
      location: "Ariana",
      type: "Project",
      color: "from-orange-500 to-red-500",
      icon: <Award className="h-5 w-5" />,
      carouselImage:
        "https://cdn.pixabay.com/photo/2016/11/30/20/58/programming-1873854_640.png",
      achievements: [
        "Designed and implemented web scraper using Python and BeautifulSoup",
        "Reduced manual data collection time by 30%",
        "Generated comprehensive insights using Power BI analytics",
      ],
      technologies: [
        "Python",
        "BeautifulSoup",
        "pandas",
        "requests",
        "Power BI",
        "CSV",
      ],
      impact: "30% reduction in data collection time",
    },
  ];

  const modalRefs = [modalRef0, modalRef1, modalRef2, modalRef3];

  useOutsideClick(modalRef0, () =>
    setExpandedCards((prev) => prev.filter((i) => i !== 0))
  );
  useOutsideClick(modalRef1, () =>
    setExpandedCards((prev) => prev.filter((i) => i !== 1))
  );
  useOutsideClick(modalRef2, () =>
    setExpandedCards((prev) => prev.filter((i) => i !== 2))
  );
  useOutsideClick(modalRef3, () =>
    setExpandedCards((prev) => prev.filter((i) => i !== 3))
  );

  const toggleCard = (index: number) => {
    setExpandedCards((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const cards = experiences.map((exp, index) => ({
    category: exp.type,
    title: exp.title,
    src: exp.carouselImage,
    content: (
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
        <p className="text-muted-foreground mb-4">
          {exp.company} • {exp.role}
        </p>
        <p className="text-sm text-muted-foreground">{exp.period}</p>
      </div>
    ),
  }));

  return (
    <section
      id="experience"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-card/30 to-background relative overflow-x-auto"
    >
      <div className="absolute inset-0 overflow-x-auto">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent/5 to-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollAnimation>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-4">
              <Building className="h-4 w-4" />
              Professional Journey
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-6">
              Professional Experience
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              My journey through various roles, from internships to freelance
              projects, showcasing growth in technical leadership and full-stack
              development.
            </p>
          </div>
        </ScrollAnimation>

        <AppleCardsCarousel items={cards} onCardClick={toggleCard} />

        {expandedCards.map((cardIndex) => {
          const exp = experiences[cardIndex];
          return (
            <div
              key={cardIndex}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            >
              <div
                ref={modalRefs[cardIndex]}
                className="relative w-full max-w-4xl max-h-[95vh] overflow-y-auto bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-neutral-700"
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleCard(cardIndex)}
                  className="absolute top-4 right-4 z-10 h-8 w-8 p-0 rounded-full bg-white/90 dark:bg-neutral-800/90 hover:bg-white dark:hover:bg-neutral-800 shadow-lg"
                >
                  <X className="h-4 w-4" />
                </Button>

                <div className="relative h-64 overflow-x-auto rounded-t-3xl">
                  <img
                    src={exp.carouselImage || "/placeholder.svg"}
                    alt={`${exp.title} preview`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`p-2 bg-gradient-to-r ${exp.color} rounded-lg text-white shadow-lg`}
                      >
                        {exp.icon}
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-white/20 text-white border-white/30"
                      >
                        {exp.type}
                      </Badge>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-1">
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-white/90">
                      <Building className="h-4 w-4" />
                      <span className="font-medium">{exp.company}</span>
                      <span>•</span>
                      <span>{exp.role}</span>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-600 dark:text-neutral-400 mb-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="font-medium">{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="font-medium">{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="font-medium text-blue-800 dark:text-blue-200">
                        Impact:
                      </span>
                      <span className="text-neutral-700 dark:text-neutral-300">
                        {exp.impact}
                      </span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-xl font-bold mb-6 flex items-center gap-3 text-neutral-800 dark:text-neutral-200">
                      <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                        <Award className="h-5 w-5 text-white" />
                      </div>
                      Key Achievements
                    </h4>
                    <div className="grid gap-4">
                      {exp.achievements.map((achievement, achIndex) => (
                        <div
                          key={achIndex}
                          className="flex items-start gap-4 p-5 bg-gradient-to-r from-white to-gray-50/50 dark:from-neutral-800 dark:to-neutral-700/50 rounded-2xl hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-300 group border border-gray-100 dark:border-neutral-600 hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-lg transform hover:-translate-y-1"
                        >
                          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300 shadow-lg" />
                          <span className="text-neutral-700 dark:text-neutral-300 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors leading-relaxed font-medium">
                            {achievement}
                          </span>
                          <div className="ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold mb-6 flex items-center gap-3 text-neutral-800 dark:text-neutral-200">
                      <div className="p-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg">
                        <Code className="h-5 w-5 text-white" />
                      </div>
                      Technologies & Tools
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="outline"
                          className="px-4 py-2 text-sm font-medium hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-700 dark:hover:text-blue-300 transition-all duration-300 cursor-default hover:scale-105 hover:shadow-md transform"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
