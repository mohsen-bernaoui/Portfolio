"use client";

import { useState, useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ExternalLink,
  Github,
  Brain,
  Sparkles,
  Zap,
  FolderOpen,
  ChevronDown,
} from "lucide-react";
import { AnimatedBackground } from "./animated-background";

export function Projects() {
  const [scrollY, setScrollY] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getCardTransform = (index: number) => {
    if (!sectionRef.current) return {};

    const rect = sectionRef.current.getBoundingClientRect();
    const scrollProgress = Math.max(
      0,
      Math.min(1, (window.innerHeight - rect.top) / window.innerHeight)
    );

    const baseTranslateY = index * 50; // Increased spacing
    const baseScale = 1 - index * 0.06; // Reduced scale difference for better visibility
    const baseRotate = index * 1.5; // Reduced rotation for subtlety

    // Enhanced stacking effect with scroll and hover
    const scrollTranslateY = scrollProgress * index * 25;
    const scrollScale = baseScale + scrollProgress * index * 0.03;

    const hoverScale = hoveredIndex === index ? 1.02 : 1;
    const hoverTranslateY = hoveredIndex === index ? -10 : 0;

    return {
      transform: `translateY(${
        baseTranslateY - scrollTranslateY + hoverTranslateY
      }px) scale(${scrollScale * hoverScale}) rotateX(${baseRotate}deg)`,
      zIndex: projects.length - index + 10,
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    };
  };

  const projects = [
    {
      title: "ESG Analytics Platform",
      period: "01/2025 – 07/2025",
      status: "Current",
      description:
        "Architected end-to-end solution that reduced ESG reporting time through AI-powered analytics and automated workflows.",
      impact:
        "Reduced ESG reporting time by 70% and improved data accuracy by 85%",
      features: [
        "3 containerized FastAPI microservices with Nginx load balancing",
        "Custom RAG pipeline with Ollama-hosted LLaMA3 and Qwen LLMs",
        "MongoDB schemas supporting 50+ time-series ESG metrics",
        "12+ real-time dashboards with 30% performance gain",
        "JWT-based authentication with rate limiting (100 req/min)",
        "Role-based access control with document validation workflow",
      ],
      technologies: [
        "React 18",
        "TypeScript",
        "FastAPI",
        "MongoDB",
        "Docker",
        "Nginx",
        "Ollama",
        "Cloudinary",
        "JWT",
      ],
      category: "AI/ML Platform",
      icon: <Brain className="h-6 w-6" />,
      gradient: "from-purple-500 via-violet-500 to-purple-600",
      metrics: [
        { label: "Performance Gain", value: "30%" },
        { label: "ESG Metrics", value: "50+" },
        { label: "Dashboards", value: "12+" },
      ],
    },
    {
      title: "Professional Opportunities Management Platform",
      period: "01/2024 – 05/2024",
      status: "Completed",
      description:
        "Architected and developed a full-stack web application for managing professional opportunities, featuring real-time job matching and automated application tracking.",
      impact:
        "Achieved 85.5% test coverage and automated 90% of application tracking processes",
      features: [
        "DevOps CI/CD pipelines with Jenkins, SonarQube (85.5% test coverage)",
        "Web scraping for global data analysis with automated data processing",
        "AI-powered chatbot integration with natural language processing",
        "Collaborative filtering recommendation system with ML algorithms",
        "Resume analyzer with LLM for skill extraction and matching",
        "Microsoft Azure Cloud hosting with auto-scaling capabilities",
      ],
      technologies: [
        "ReactJS",
        "ExpressJS",
        "MongoDB",
        "Jenkins",
        "Docker",
        "SonarQube",
        "Azure",
        "Groq API",
        "Redux",
        "WebSockets",
      ],
      category: "Full-Stack Platform",
      icon: <Sparkles className="h-6 w-6" />,
      gradient: "from-blue-500 via-cyan-500 to-blue-600",
      metrics: [
        { label: "Test Coverage", value: "85.5%" },
        { label: "Automation", value: "90%" },
        { label: "Performance", value: "+40%" },
      ],
    },
    {
      title: "Innovative Freelance Platform",
      period: "10/2023 – 12/2023",
      status: "Completed",
      description:
        "Designed and deployed a scalable freelance platform using microservices architecture, improving system efficiency by 30%.",
      impact:
        "Improved system efficiency by 30% and reduced deployment time by 60%",
      features: [
        "Microservices architecture with independent service scaling",
        "Docker containerization for consistent deployment environments",
        "Secure user management with Keycloak identity provider",
        "API Gateway implementation with rate limiting and monitoring",
        "Service mesh architecture for inter-service communication",
        "Automated testing and deployment pipelines",
      ],
      technologies: [
        "Spring Boot",
        "Angular",
        "SQL",
        "Docker",
        "Keycloak",
        "Gateway",
        "Kubernetes",
      ],
      category: "Microservices",
      icon: <Zap className="h-6 w-6" />,
      gradient: "from-green-500 via-emerald-500 to-green-600",
      metrics: [
        { label: "Efficiency Gain", value: "30%" },
        { label: "Deployment Time", value: "-60%" },
        { label: "Scalability", value: "10x" },
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-20 bg-background relative overflow-hidden"
    >
      <AnimatedBackground />

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 animate-fade-in">
            <FolderOpen className="h-4 w-4" />
            Featured Projects
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-primary mb-4 animate-slide-up">
            Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-slide-up animation-delay-200">
            A showcase of my recent work in AI/ML, full-stack development, and
            microservices architecture
          </p>
        </div>

        <div
          className="relative"
          style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${project.gradient} rounded-3xl p-8 text-white transition-all duration-700 ease-out hover:scale-105 relative mb-8 last:mb-0 cursor-pointer group`}
              style={getCardTransform(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="absolute inset-0 bg-white/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:animate-pulse" />

              <div className="flex flex-col lg:flex-row gap-8 relative z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4 transform transition-transform duration-300 group-hover:translate-x-2">
                    <div className="p-2 bg-white/20 rounded-lg transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                      {project.icon}
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-white/20 text-white border-0 transition-all duration-300 group-hover:bg-white/30"
                    >
                      {project.category}
                    </Badge>
                  </div>

                  <h3 className="font-bold text-2xl lg:text-3xl mb-4 transition-all duration-300 group-hover:text-shadow-lg">
                    {project.title}
                  </h3>
                  <p className="text-lg mb-4 leading-relaxed opacity-90 transition-all duration-300 group-hover:opacity-100">
                    {project.description}
                  </p>

                  <div className="mb-6 transform transition-transform duration-300 group-hover:translate-x-1">
                    <p className="text-sm opacity-80 mb-2">
                      {project.period} • {project.status}
                    </p>
                    <p className="text-sm font-medium">{project.impact}</p>
                  </div>

                  <div className="mb-6">
                    <Accordion
                      type="single"
                      collapsible
                      value={
                        openAccordion === `features-${index}`
                          ? `features-${index}`
                          : ""
                      }
                      onValueChange={(value) => setOpenAccordion(value)}
                      className="w-full"
                    >
                      <AccordionItem
                        value={`features-${index}`}
                        className="border-white/20"
                      >
                        <AccordionTrigger className="text-lg font-semibold text-white hover:text-white/90 py-3 group/trigger hover:no-underline">
                          <div className="flex items-center gap-3 group-hover/trigger:translate-x-2 transition-transform duration-300">
                            <div className="p-1.5 bg-white/20 rounded-lg group-hover/trigger:bg-white/30 group-hover/trigger:scale-110 transition-all duration-300">
                              <ChevronDown className="h-4 w-4 transition-transform duration-300" />
                            </div>
                            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent group-hover/trigger:from-white group-hover/trigger:to-white transition-all duration-300">
                              Key Features
                            </span>
                            <div className="ml-auto flex items-center gap-2">
                              <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse"></div>
                              <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse animation-delay-200"></div>
                              <div className="w-2 h-2 bg-white/20 rounded-full animate-pulse animation-delay-400"></div>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          <ul className="space-y-3 mt-2">
                            {project.features.map((feature, featureIndex) => (
                              <li
                                key={featureIndex}
                                className="text-sm opacity-90 flex items-start gap-3 transition-all duration-500 hover:opacity-100 hover:translate-x-2 animate-slide-in"
                                style={{
                                  animationDelay: `${featureIndex * 100}ms`,
                                  transform:
                                    openAccordion === `features-${index}`
                                      ? `translateX(0) translateY(0)`
                                      : `translateX(-10px) translateY(10px)`,
                                  opacity:
                                    openAccordion === `features-${index}`
                                      ? 0.9
                                      : 0,
                                }}
                              >
                                <div className="relative">
                                  <span className="w-2 h-2 bg-white/60 rounded-full mt-2 flex-shrink-0 transition-all duration-300 hover:bg-white/80 hover:scale-125"></span>
                                  <div className="absolute inset-0 w-2 h-2 bg-white/30 rounded-full mt-2 animate-ping"></div>
                                </div>
                                <span className="leading-relaxed">
                                  {feature}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-lg">
                      Impact Metrics
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      {project.metrics.map((metric, metricIndex) => (
                        <div
                          key={metricIndex}
                          className="bg-white/20 rounded-lg p-3 text-center transition-all duration-300 hover:bg-white/30 hover:scale-105 hover:-translate-y-1"
                          style={{ animationDelay: `${metricIndex * 150}ms` }}
                        >
                          <div className="text-xl font-bold transition-all duration-300 group-hover:scale-110">
                            {metric.value}
                          </div>
                          <div className="text-xs opacity-80">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="bg-white/20 hover:bg-white/30 text-white border-0 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                    >
                      <Github className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                      View Code
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="bg-white/20 hover:bg-white/30 text-white border-0 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                    >
                      <ExternalLink className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                      Live Demo
                    </Button>
                  </div>
                </div>

                <div className="lg:w-1/2">
                  <h4 className="font-semibold mb-4 text-lg">
                    Technologies Used
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {project.technologies.map((tech, techIndex) => (
                      <div
                        key={techIndex}
                        className="bg-white/20 rounded-lg px-4 py-3 text-sm font-medium text-center hover:bg-white/30 transition-all duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer group/tech"
                        style={{
                          animationDelay: `${techIndex * 50}ms`,
                          transform:
                            hoveredIndex === index
                              ? `translateY(-${techIndex * 3}px) scale(1.02)`
                              : "translateY(0) scale(1)",
                          transition: `all 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${
                            techIndex * 50
                          }ms`,
                        }}
                      >
                        <span className="group-hover/tech:font-semibold transition-all duration-200">
                          {tech}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Added slide-in animation for accordion items */
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-10px) translateY(10px);
          }
          to {
            opacity: 0.9;
            transform: translateX(0) translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }

        .animate-slide-in {
          animation: slide-in 0.5s ease-out forwards;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .text-shadow-lg {
          text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </section>
  );
}
