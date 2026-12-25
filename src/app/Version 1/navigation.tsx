"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dock, DockIcon } from "@/components/magicui/dock";
import {
  Menu,
  X,
  Code2,
  Home,
  User,
  Briefcase,
  Zap,
  Mail,
  FolderOpen,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "hero",
        "about",
        "projects",
        "experience",
        "skills",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      setScrolled(window.scrollY > 50);
      setShowDock(window.scrollY > window.innerHeight * 0.8);

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const navItems = [
    { id: "hero", label: "Home", icon: Home, color: "text-blue-500" },
    { id: "about", label: "About", icon: User, color: "text-green-500" },
    {
      id: "projects",
      label: "Projects",
      icon: FolderOpen,
      color: "text-purple-500",
    },
    {
      id: "experience",
      label: "Experience",
      icon: Briefcase,
      color: "text-orange-500",
    },
    { id: "skills", label: "Skills", icon: Zap, color: "text-yellow-500" },
    { id: "contact", label: "Contact", icon: Mail, color: "text-red-500" },
  ];

  return (
    <>
      {/* Traditional Navbar - fades out when dock appears */}
      <AnimatePresence>
        {!showDock && (
          <motion.nav
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 z-50 bg-transparent"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="flex justify-between items-center h-20">
                {/* Name/Logo */}
                <div
                  className="flex items-center gap-3 group cursor-pointer"
                  onClick={() => scrollToSection("hero")}
                >
                  <div
                    className={`relative p-2 rounded-xl transition-all duration-300 ${
                      scrolled
                        ? "bg-background/20 backdrop-blur-md border border-border/10"
                        : "bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20"
                    }`}
                  >
                    <Code2 className="h-5 w-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-xl opacity-0 group-hover:opacity-20 blur transition-all duration-300" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-lg tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                      Mohsen Bernaoui
                    </span>
                    <span className="text-xs text-muted-foreground font-medium tracking-wider uppercase">
                      Software Engineer
                    </span>
                  </div>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center">
                  <div
                    className={`flex items-center rounded-2xl p-2 border transition-all duration-500 ${
                      scrolled
                        ? "bg-background/20 backdrop-blur-xl border-border/20 shadow-lg"
                        : "bg-card/50 backdrop-blur-xl border-border/50 shadow-lg"
                    }`}
                  >
                    {navItems.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          className={`relative px-5 py-3 text-sm font-medium transition-all duration-300 rounded-xl group flex items-center gap-2 mx-1 ${
                            activeSection === item.id
                              ? "text-primary bg-primary/10 shadow-lg shadow-primary/20"
                              : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                          }`}
                        >
                          <IconComponent className="h-4 w-4" />
                          <span className="hidden lg:inline">{item.label}</span>
                          {activeSection === item.id && (
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl opacity-50" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsOpen(!isOpen)}
                    className={`relative p-2 rounded-xl transition-all duration-500 ${
                      scrolled
                        ? "bg-background/20 backdrop-blur-xl border-border/20"
                        : "bg-card/50 backdrop-blur-xl border-border/50"
                    } border hover:bg-primary/10`}
                  >
                    <div className="relative">
                      {isOpen ? (
                        <X className="h-5 w-5 text-primary transition-transform duration-300 rotate-90" />
                      ) : (
                        <Menu className="h-5 w-5 text-primary transition-transform duration-300" />
                      )}
                    </div>
                  </Button>
                </div>
              </div>

              {/* Mobile menu */}
              {isOpen && (
                <div className="md:hidden animate-in slide-in-from-top-2 duration-300">
                  <div
                    className={`px-4 pt-4 pb-6 space-y-3 rounded-2xl mx-4 mb-4 shadow-2xl border transition-all duration-500 ${
                      scrolled
                        ? "bg-background/20 backdrop-blur-2xl border-border/20"
                        : "bg-card/80 backdrop-blur-2xl border-border/50"
                    }`}
                  >
                    {navItems.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          className={`flex items-center gap-4 px-4 py-4 text-base font-medium transition-all duration-300 hover:bg-primary/10 w-full text-left rounded-xl group ${
                            activeSection === item.id
                              ? "text-primary bg-primary/10"
                              : "text-muted-foreground hover:text-primary"
                          }`}
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <IconComponent className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Dock Navigation - slides in from bottom when scrolled */}
      <AnimatePresence>
        {showDock && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{
              duration: 0.6,
              ease: "easeInOut",
              type: "spring",
              stiffness: 100,
              damping: 20,
            }}
            className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
          >
            <Dock className="gap-2 sm:gap-4 bg-white/5 dark:bg-black/5 backdrop-blur-2xl border-white/10 shadow-2xl shadow-black/20">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <DockIcon
                    key={item.id}
                    className={`transition-all duration-300 ${
                      activeSection === item.id
                        ? `bg-white/20 dark:bg-white/10 ${item.color} shadow-2xl shadow-current/50 scale-110 ring-2 ring-current/30`
                        : `${item.color} hover:bg-white/10 dark:hover:bg-white/5 hover:scale-105`
                    }`}
                    onClick={() => scrollToSection(item.id)}
                  >
                    <button type="button" aria-label={item.label} className="flex cursor-pointer">
                      <IconComponent className="h-6 w-6" />
                    </button>
                  </DockIcon>
                );
              })}
            </Dock>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
