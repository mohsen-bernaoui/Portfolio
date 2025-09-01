"use client";

import type React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  MapPin,
  Linkedin,
  Github,
  Send,
  MessageCircle,
  Calendar,
  Coffee,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { ScrollAnimation } from "./scroll-animation";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setIsSubmitting(false);

    // Reset form after success message
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactMethods = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      value: "Mohsen.Bernaoui@gmail.com",
      href: "mailto:Mohsen.Bernaoui@gmail.com",
      color: "from-blue-500 to-cyan-500",
      description: "Best for detailed discussions",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      value: "Tunisia",
      href: "#",
      color: "from-green-500 to-emerald-500",
      description: "Available for remote work",
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      title: "LinkedIn",
      value: "Connect with me",
      href: "https://www.linkedin.com/in/mohsen-bernaoui-94846b274/",
      color: "from-blue-600 to-blue-700",
      description: "Professional networking",
    },
    {
      icon: <Github className="h-6 w-6" />,
      title: "GitHub",
      value: "View repositories",
      href: "https://github.com/mohsen-bernaoui",
      color: "from-gray-700 to-gray-900",
      description: "Check out my code",
    },
  ];

  const availability = [
    { icon: "💼", text: "Full-time software engineering positions" },
    { icon: "🚀", text: "Freelance development projects" },
    { icon: "🎯", text: "Technical consulting" },
    { icon: "🤝", text: "Open source collaborations" },
    { icon: "🎤", text: "Speaking opportunities" },
  ];

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-card/20 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollAnimation>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-4">
              <MessageCircle className="h-4 w-4" />
              Let's Connect
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-6">
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              I'm always interested in discussing new opportunities, innovative
              projects, or potential collaborations. Let's build something
              amazing together!
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <ScrollAnimation delay={100}>
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Coffee className="h-6 w-6 text-accent" />
                Let's have a chat
              </h3>
            </ScrollAnimation>

            <div className="grid gap-4">
              {contactMethods.map((method, index) => (
                <ScrollAnimation key={index} delay={150 + index * 50}>
                  <Card className="group hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 border-0 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-3 bg-gradient-to-r ${method.color} rounded-xl text-white group-hover:scale-110 transition-transform`}
                        >
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg group-hover:text-accent transition-colors">
                            {method.title}
                          </h4>
                          <p className="text-sm text-muted-foreground mb-1">
                            {method.description}
                          </p>
                          <a
                            href={method.href}
                            className="text-accent hover:text-accent/80 transition-colors font-medium"
                          >
                            {method.value}
                          </a>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Sparkles className="h-5 w-5 text-accent animate-pulse" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollAnimation>
              ))}
            </div>

            <ScrollAnimation delay={400}>
              <Card className="border-0 bg-gradient-to-br from-accent/5 to-primary/5 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-accent" />
                    Available for:
                  </h4>
                  <div className="space-y-3">
                    {availability.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/5 transition-colors group"
                      >
                        <span className="text-lg group-hover:scale-110 transition-transform">
                          {item.icon}
                        </span>
                        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ScrollAnimation>
          </div>

          <ScrollAnimation delay={200}>
            <Card className="border-0 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Send className="h-5 w-5 text-accent" />
                  Send a Message
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Fill out the form below and I'll get back to you within 24
                  hours.
                </p>
              </CardHeader>
              <CardContent>
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                      <div className="group">
                        <Input
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="transition-all duration-300 focus:ring-2 focus:ring-accent/20 group-hover:border-accent/30"
                        />
                      </div>
                      <div className="group">
                        <Input
                          name="email"
                          type="email"
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="transition-all duration-300 focus:ring-2 focus:ring-accent/20 group-hover:border-accent/30"
                        />
                      </div>
                      <div className="group">
                        <Textarea
                          name="message"
                          placeholder="Tell me about your project or just say hello!"
                          rows={6}
                          value={formData.message}
                          onChange={handleChange}
                          required
                          className="transition-all duration-300 focus:ring-2 focus:ring-accent/20 group-hover:border-accent/30 resize-none"
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90 transition-all duration-300 transform hover:scale-105 disabled:scale-100"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Send className="h-4 w-4" />
                          Send Message
                        </div>
                      )}
                    </Button>
                  </form>
                ) : (
                  <div className="text-center py-8 animate-in fade-in-0 zoom-in-95 duration-500">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-green-600 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground">
                      Thank you for reaching out. I'll get back to you within 24
                      hours.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
