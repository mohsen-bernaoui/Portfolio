"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import {
  Code,
  Server,
  Database,
  Cloud,
  Globe,
  Wrench,
  TrendingUp,
} from "lucide-react";
import { ScrollAnimation } from "../scroll-animation";

const ConcentricRings = ({
  skills,
  size = 280,
  baseColor,
  animated = false,
  delay = 0,
}: {
  skills: { name: string; level: number }[];
  size?: number;
  baseColor: string;
  animated?: boolean;
  delay?: number;
}) => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const center = size / 2;
  const maxRadius = size / 2 - 30;
  const minRadius = 40;
  const strokeWidth = 10;

  // Calculate radius for each ring (largest to smallest)
  const radiusStep = (maxRadius - minRadius) / Math.max(skills.length - 1, 1);

  // Color variations for each ring
  const getColorVariation = (index: number, total: number) => {
    const opacity = 0.3 + (0.7 * (total - index)) / total;
    return { opacity };
  };

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          {skills.map((_, index) => (
            <linearGradient
              key={index}
              id={`gradient-${baseColor}-${index}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.4" />
            </linearGradient>
          ))}
        </defs>

        {skills.map((skill, index) => {
          const radius = maxRadius - index * radiusStep;
          const circumference = radius * 2 * Math.PI;
          const strokeDasharray = circumference;
          const strokeDashoffset = animated
            ? circumference - (skill.level / 100) * circumference
            : circumference;
          const colorVar = getColorVariation(index, skills.length);

          return (
            <g key={skill.name}>
              {/* Background circle */}
              <circle
                cx={center}
                cy={center}
                r={radius}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                fill="none"
                className="text-muted/10"
              />
              {/* Progress circle */}
              <circle
                cx={center}
                cy={center}
                r={radius}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className={`${baseColor} transition-all duration-1000 ease-out hover:brightness-110`}
                style={{
                  transitionDelay: `${delay + index * 200}ms`,
                  opacity: hoveredSkill === skill.name ? 1 : colorVar.opacity,
                  filter:
                    hoveredSkill === skill.name
                      ? "drop-shadow(0 0 8px currentColor)"
                      : "none",
                }}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
              />
            </g>
          );
        })}
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-center">
          <span className="text-lg font-bold text-foreground">
            {Math.round(
              skills.reduce((sum, skill) => sum + skill.level, 0) /
                skills.length
            )}
            %
          </span>
          <span className="text-xs text-muted-foreground block">Average</span>
        </div>
      </div>

      {/* Skill labels to bottom of the card */}
      <div className="absolute -bottom-20 left-0 right-0">
        <div className="flex flex-wrap justify-center gap-3 max-w-full">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`px-2 py-1 rounded-md text-xs font-medium transition-all duration-300 cursor-pointer ${
                hoveredSkill === skill.name
                  ? `${baseColor} bg-current/20 scale-105 font-semibold shadow-lg`
                  : "text-muted-foreground bg-muted/30 hover:bg-muted/50"
              }`}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <div className="flex items-center gap-1">
                <span>{skill.name}</span>
                <span
                  className={`font-mono ${
                    hoveredSkill === skill.name ? "text-current" : baseColor
                  }`}
                >
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip for hovered skill */}
      {hoveredSkill && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-lg border shadow-lg pointer-events-none">
          <div className="text-sm font-medium text-foreground">
            {hoveredSkill}
          </div>
          <div className={`text-xs ${baseColor}`}>
            {skills.find((s) => s.name === hoveredSkill)?.level}% Proficiency
          </div>
        </div>
      )}
    </div>
  );
};

export function Skills() {
  const [animatedSkills, setAnimatedSkills] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(
              entry.target.getAttribute("data-skill-index") || "0"
            );
            setAnimatedSkills((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.3 }
    );

    const skillCards = document.querySelectorAll("[data-skill-index]");
    skillCards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code className="h-6 w-6" />,
      skills: [
        { name: "React", level: 95 },
        { name: "Angular", level: 85 },
        { name: "TypeScript", level: 90 },
        { name: "Redux", level: 88 },
        { name: "Tailwind", level: 92 },
        { name: "WebSockets", level: 80 },
      ],
      color: "text-blue-500",
      gradient: "text-blue-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
    },
    {
      title: "Backend Development",
      icon: <Server className="h-6 w-6" />,
      skills: [
        { name: "Node.js", level: 93 },
        { name: "Express", level: 90 },
        { name: "Spring Boot", level: 85 },
        { name: "Python", level: 82 },
        { name: "REST API", level: 95 },
        { name: "GraphQL", level: 78 },
      ],
      color: "text-green-500",
      gradient: "text-green-500",
      bgGradient: "from-green-500/10 to-emerald-500/10",
    },
    {
      title: "Databases & Storage",
      icon: <Database className="h-6 w-6" />,
      skills: [
        { name: "MongoDB", level: 90 },
        { name: "SQL", level: 88 },
        { name: "NoSQL", level: 85 },
        { name: "Database Design", level: 87 },
        { name: "Data Modeling", level: 83 },
      ],
      color: "text-purple-500",
      gradient: "text-purple-500",
      bgGradient: "from-purple-500/10 to-violet-500/10",
    },
    {
      title: "DevOps & Cloud",
      icon: <Cloud className="h-6 w-6" />,
      skills: [
        { name: "Docker", level: 90 },
        { name: "Jenkins", level: 85 },
        { name: "Azure", level: 82 },
        { name: "Git", level: 95 },
        { name: "Nginx", level: 80 },
        { name: "Grafana", level: 75 },
      ],
      color: "text-orange-500",
      gradient: "text-orange-500",
      bgGradient: "from-orange-500/10 to-red-500/10",
    },
    {
      title: "Languages",
      icon: <Globe className="h-6 w-6" />,
      skills: [
        { name: "Arabic", level: 100 },
        { name: "French", level: 100 },
        { name: "English", level: 90 },
      ],
      color: "text-pink-500",
      gradient: "text-pink-500",
      bgGradient: "from-pink-500/10 to-rose-500/10",
    },
    {
      title: "Specialized Skills",
      icon: <Wrench className="h-6 w-6" />,
      skills: [
        { name: "Microservices", level: 88 },
        { name: "AI/ML Integration", level: 85 },
        { name: "OAuth 2.0", level: 90 },
        { name: "JWT", level: 92 },
        { name: "Web Scraping", level: 87 },
        { name: "IoT Systems", level: 75 },
      ],
      color: "text-indigo-500",
      gradient: "text-indigo-500",
      bgGradient: "from-indigo-500/10 to-purple-500/10",
    },
  ];

  return (
    <section
      id="skills"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/5" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "3s" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <ScrollAnimation animation="fade-in-up">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent font-medium text-sm mb-6">
              <TrendingUp className="h-4 w-4" />
              Technical Expertise
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
              Mastering Technologies for
              <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
                {" "}
                Tomorrow
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              A comprehensive overview of my technical expertise across
              full-stack development, DevOps practices, and emerging
              technologies.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {skillCategories.map((category, index) => (
            <ScrollAnimation
              key={index}
              animation="scale-in"
              delay={index * 100}
            >
              <Card
                className="h-full group relative overflow-hidden bg-card/50 backdrop-blur-xl border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2"
                data-skill-index={index}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} opacity-0 group-hover:opacity-100 transition-all duration-500`}
                />

                <div className="relative z-10 p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div
                      className={`p-3 ${category.color} bg-current/10 rounded-xl group-hover:scale-110 transition-transform duration-300`}
                    >
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-col items-center mb-12">
                    <ConcentricRings
                      skills={category.skills}
                      size={280}
                      baseColor={category.color}
                      animated={animatedSkills.has(index)}
                      delay={index * 200}
                    />
                  </div>
                </div>
              </Card>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
