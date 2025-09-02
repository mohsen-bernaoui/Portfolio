"use client";

import { Button } from "@/components/ui/button";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  Sparkles,
} from "lucide-react";
import { AnimatedBackground } from "./animated-background";
import { ScrollAnimation } from "./scroll-animation";
import { useEffect, useState } from "react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const imgurl ="https://scontent.ftun1-2.fna.fbcdn.net/v/t39.30808-6/484013530_3238398496298350_3711028843072485421_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=EQ-fqCPJV1IQ7kNvwGS_gE3&_nc_oc=AdmSvgVkxEulEc4Ll4or-Eh8qxJVZGdNiewF_jTi-bukUF3i8iZLcmcyxXIaA9VX9gw&_nc_zt=23&_nc_ht=scontent.ftun1-2.fna&_nc_gid=5zYXGXVfTRETOhX9jVHBTQ&oh=00_AfWZ9MJ5QUOHcovb2f0G7io-A4YgjmjIjsYnTiUBaLmKZQ&oe=68BCBE12"
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <AnimatedBackground />

      {/* Geometric background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-xl animate-float-reverse" />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-accent rounded-full animate-pulse" />
      <div
        className="absolute top-1/3 right-1/3 w-1 h-1 bg-secondary rounded-full animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-accent/50 rounded-full animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <ScrollAnimation animation="scale-in">
          <div className="mb-8">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-accent via-secondary to-accent rounded-full animate-gradient animate-pulse-glow" />
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
                <img
                  src={imgurl}
                  alt="my picture"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="absolute -top-2 -right-2">
                <Sparkles className="w-6 h-6 text-accent animate-pulse" />
              </div>
            </div>

            <h1
              className={`text-4xl sm:text-6xl font-bold text-primary mb-4 text-balance transition-all duration-1000 ${
                isVisible ? "animate-typing" : ""
              }`}
            >
              <h1 className="text-6xl md:text-8xl font-light tracking-tight text-balance mb-6">
                Hi, I'm <span className="text-accent">Mohsen</span>
              </h1>
            </h1>

            <ScrollAnimation animation="fade-in-up" delay={500}>
              <p className="text-xl sm:text-2xl text-muted mb-6 text-balance bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent font-semibold">
                Full-Stack Software Engineer
              </p>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in-up" delay={800}>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty leading-relaxed">
                Specialized in{" "}
                <span className="text-accent font-semibold">MERN stack</span>,{" "}
                <span className="text-secondary font-semibold">
                  microservices architecture
                </span>
                , DevOps practices, and AI/ML integration. Passionate about
                building scalable solutions and leading technical innovation.
              </p>
            </ScrollAnimation>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animation="fade-in-up" delay={1000}>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button
              asChild
              className="bg-accent hover:bg-accent/90 hover-lift hover-glow group"
            >
              <a href="#contact">
                <Mail className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                Get In Touch
              </a>
            </Button>
            <Button
              variant="outline"
              asChild
              className="hover-lift border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
            >
              <a href="#projects">
                <Sparkles className="w-4 h-4 mr-2" />
                View Projects
              </a>
            </Button>
            <Button
              variant="outline"
              asChild
              className="hover-lift bg-transparent"
            >
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                <Download className="w-4 h-4 mr-2" />
                Resume
              </a>
            </Button>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animation="fade-in-up" delay={1200}>
          <div className="flex justify-center items-center gap-8 text-blue-400">
            <div className="flex items-center gap-2 hover:text-accent transition-all duration-300 hover:scale-110">
              <MapPin className="h-4 w-4" />
              <span>Tunisia</span>
            </div>
            <a
              href="mailto:Mohsen.Bernaoui@gmail.com"
              className="flex items-center gap-2 hover:text-accent transition-all duration-300 hover:scale-110 hover-glow"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
            <a
              href="https://www.linkedin.com/in/mohsen-bernaoui-94846b274/"
              className="flex items-center gap-2 hover:text-accent transition-all duration-300 hover:scale-110 hover-glow"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/mohsen-bernaoui"
              className="flex items-center gap-2 hover:text-accent transition-all duration-300 hover:scale-110 hover-glow"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </ScrollAnimation>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
