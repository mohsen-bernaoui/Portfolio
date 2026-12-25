"use client"

import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MapPin, Linkedin, Github, Calendar, Coffee, Sparkles, ArrowUpRight, Heart, Zap } from "lucide-react"
import { Pointer } from "@/components/magicui/pointer"
import { ScrollAnimation } from "../scroll-animation"

interface ContactMethod {
  icon: React.ReactNode
  title: string
  value: string
  href: string
  color: string
  description: string
  badge?: string
}

export function ChatSection() {
  const contactMethods: ContactMethod[] = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      value: "Mohsen.Bernaoui@gmail.com",
      href: "mailto:Mohsen.Bernaoui@gmail.com",
      color: "from-blue-500 via-blue-400 to-cyan-400",
      description: "Drop me a line for detailed discussions",
      badge: "Primary",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      value: "Tunisia",
      href: "#",
      color: "from-emerald-500 via-green-400 to-teal-400",
      description: "Remote-first, global mindset",
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      title: "LinkedIn",
      value: "Connect professionally",
      href: "https://www.linkedin.com/in/mohsen-bernaoui/",
      color: "from-blue-600 via-blue-500 to-indigo-500",
      description: "Let's expand our professional network",
    },
    {
      icon: <Github className="h-6 w-6" />,
      title: "GitHub",
      value: "Explore my repositories",
      href: "https://github.com/mohsen-bernaoui",
      color: "from-gray-700 via-gray-600 to-slate-600",
      description: "Dive into my code and contributions",
      badge: "Open Source",
    },
  ]

  const availability = [
    {
      icon: "💼",
      text: "Full-time software engineering positions",
      highlight: true,
    },
    {
      icon: "🚀",
      text: "Freelance development projects",
    },
    {
      icon: "🎯",
      text: "Technical consulting & architecture",
    },
    {
      icon: "🤝",
      text: "Open source collaborations",
    },
    {
      icon: "🎤",
      text: "Speaking opportunities & workshops",
    },
  ]

  return (
    <div className="space-y-12 relative">
      {/* Header Section */}
      <ScrollAnimation delay={100}>
        <div className="text-center mb-16 relative">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse" />
          </div>

          <div className="inline-flex items-center gap-4 mb-6 p-3 rounded-2xl bg-gradient-to-r from-accent/10 to-primary/10 backdrop-blur-sm border border-accent/20">
            <div className="w-14 h-14 bg-gradient-to-r from-accent via-primary to-accent rounded-2xl flex items-center justify-center shadow-lg relative">
              <Coffee className="h-7 w-7 text-white" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background animate-ping" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background" />
            </div>
            <div className="text-left">
              <h3 className="text-4xl font-bold bg-gradient-to-r from-foreground via-accent to-primary bg-clip-text text-transparent">
                Let's Connect
              </h3>
              <p className="text-accent font-medium">Ready to collaborate</p>
            </div>
          </div>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
            Choose your preferred way to start a conversation. I'm always excited to discuss new opportunities and
            ideas.
          </p>
        </div>
      </ScrollAnimation>

      {/* Contact Methods Grid with increased spacing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 xl:gap-32">
        {contactMethods.map((method, index) => (
          <ScrollAnimation key={index} delay={200 + index * 100}>
            <Card className="group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-700 hover:-translate-y-3 border-0 bg-gradient-to-br from-card/95 to-card/70 backdrop-blur-xl overflow-hidden relative max-w-2xl mx-auto">
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-accent/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

              <CardContent className="relative z-10 p-6 xl:p-12">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center xl:gap-8">
                  {/* Icon */}
                  <div className="relative">
                    <div
                      className={`p-5 bg-gradient-to-r ${method.color} rounded-3xl text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl group-hover:shadow-2xl`}
                    >
                      {method.icon}
                    </div>
                    {/* Floating badge */}
                    {method.badge && (
                      <div className="absolute -top-2 -right-2 px-2 py-1 bg-gradient-to-r from-accent to-primary text-white text-xs font-bold rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                        {method.badge}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="w-full min-w-0 space-y-3 sm:flex-1">
                    <div className="flex items-center gap-3">
                      <h4 className="font-bold text-2xl group-hover:text-accent transition-colors duration-300">
                        {method.title}
                      </h4>
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                        <Heart className="h-5 w-5 text-red-500 animate-pulse" />
                      </div>
                    </div>

                    <p className="text-muted-foreground text-lg leading-relaxed">{method.description}</p>

                    <a
                      href={method.href}
                      className="inline-flex items-center gap-3 text-accent hover:text-accent/80 transition-all duration-300 font-semibold text-base xl:text-xl max-w-full group/link bg-accent/10 hover:bg-accent/20 px-4 py-2 rounded-xl"
                    >
                      <span className="min-w-0 break-words [overflow-wrap:anywhere] group-hover/link:text-primary transition-colors duration-300">
                        {method.value}
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300 group-hover/link:text-primary" />
                    </a>
                  </div>

                  {/* Animated sparkles */}
                  <div className="hidden xl:block absolute right-6 top-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-125">
                    <div className="relative">
                      <Sparkles className="h-8 w-8 text-accent animate-spin" style={{ animationDuration: "3s" }} />
                      <div className="absolute inset-0 animate-ping">
                        <Sparkles className="h-8 w-8 text-primary/50" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </ScrollAnimation>
        ))}
      </div>

      {/* Availability Section */}
      <ScrollAnimation delay={600}>
        <Card className="border-0 bg-gradient-to-br from-accent/15 via-primary/10 to-accent/15 backdrop-blur-xl relative overflow-hidden group">
          {/* Animated background elements */}
          <div className="absolute inset-0">
            <div
              className="absolute top-1/4 right-1/4 w-32 h-32 bg-gradient-to-r from-accent/20 to-transparent rounded-full blur-2xl animate-bounce"
              style={{ animationDuration: "3s" }}
            />
            <div
              className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-gradient-to-l from-primary/20 to-transparent rounded-full blur-2xl animate-bounce"
              style={{ animationDuration: "4s", animationDelay: "1s" }}
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent animate-pulse" />

          <CardContent className="p-5 md:p-10 relative z-10">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-4 mb-6 p-4 rounded-2xl bg-gradient-to-r from-accent/20 to-primary/20 backdrop-blur-sm border border-accent/30">
                <div className="w-12 h-12 bg-gradient-to-r from-accent via-primary to-accent rounded-2xl flex items-center justify-center shadow-lg relative">
                  <Calendar className="h-6 w-6 text-white" />
                  <Zap className="absolute -top-1 -right-1 h-4 w-4 text-yellow-400 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-bold text-3xl bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                    Currently Available
                  </h4>
                  <p className="text-accent font-medium">Open to new opportunities</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availability.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-6 rounded-xl transition-all duration-500 group/item border border-transparent hover:border-accent/30 cursor-pointer ${
                    item.highlight
                      ? "bg-gradient-to-r from-accent/20 to-primary/15 hover:from-accent/30 hover:to-primary/25 shadow-lg hover:shadow-xl"
                      : "hover:bg-gradient-to-r hover:from-accent/10 hover:to-primary/10"
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <div className="text-2xl group-hover/item:scale-125 group-hover/item:rotate-12 transition-all duration-500">
                      {item.icon}
                    </div>
                    {item.highlight && (
                      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-lg" />
                    )}
                  </div>

                  <span
                    className={`text-sm font-medium transition-all duration-300 leading-tight ${
                      item.highlight
                        ? "text-foreground font-semibold"
                        : "text-muted-foreground group-hover/item:text-foreground"
                    }`}
                  >
                    {item.text}
                  </span>

                  {item.highlight && (
                    <div className="ml-auto flex-shrink-0">
                      <div className="px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full shadow-lg animate-pulse">
                        Hot
                      </div>
                    </div>
                  )}

                  <div className="ml-auto opacity-0 group-hover/item:opacity-100 transition-all duration-300 transform group-hover/item:translate-x-1 flex-shrink-0">
                    <ArrowUpRight className="h-4 w-4 text-accent" />
                  </div>
                </div>
              ))}
            </div>

            {/* Call to action with pointer - pointer only on this button */}
            <div className="mt-10 text-center relative">
              <Pointer>
                <a
                  href="mailto:mohsen.bernaoui@gmail.com"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-accent to-primary text-white rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group/cta cursor-pointer text-lg font-semibold"
                >
                  <Heart className="h-5 w-5 group-hover/cta:animate-pulse" />
                  <span>Ready to start something amazing?</span>
                  <Sparkles className="h-5 w-5 group-hover/cta:rotate-180 transition-transform duration-500" />
                </a>
              </Pointer>
            </div>
          </CardContent>
        </Card>
      </ScrollAnimation>

      {/* Floating decorative elements */}
      <div className="absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-xl animate-pulse" />
      <div
        className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
    </div>
  )
}
