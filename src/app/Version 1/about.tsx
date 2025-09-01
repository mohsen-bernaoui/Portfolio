import { Card, CardContent } from "@/components/ui/card";
import {
  GraduationCap,
  Calendar,
  MapPin,
  Users,
  Heart,
  Sparkles,
} from "lucide-react";
import { ScrollAnimation } from "./scroll-animation";

export function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 left-10 w-48 h-48 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollAnimation animation="fade-in-up">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full mb-4">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">About Me</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
              My Journey & Passion
            </h2>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <ScrollAnimation animation="fade-in-up" delay={200}>
            <Card className="group hover-lift bg-background/50 backdrop-blur-sm border-border/50 transition-all duration-500 hover:border-accent/30">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="p-3 bg-gradient-to-br from-accent to-secondary rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <GraduationCap className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-xl mb-3 text-foreground group-hover:text-accent transition-colors duration-300">
                      Software Engineering
                    </h3>
                    <p className="text-muted-foreground mb-3 font-medium">
                      Esprit
                    </p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>09/2022 – 07/2025</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 ml-2" />
                        <span>Ariana, Tunisia</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Acquired expertise in full-stack development (MERN), data
                      analysis, and DevOps practices through hands-on projects
                      and collaborative learning.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </ScrollAnimation>

          <ScrollAnimation animation="fade-in-up" delay={400}>
            <Card className="group hover-lift bg-background/50 backdrop-blur-sm border-border/50 transition-all duration-500 hover:border-secondary/30">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="p-3 bg-gradient-to-br from-secondary to-accent rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <GraduationCap className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-xl mb-3 text-foreground group-hover:text-secondary transition-colors duration-300">
                      Electronics & Automation
                    </h3>
                    <p className="text-muted-foreground mb-3 font-medium">
                      Faculty of Sciences of Tunis
                    </p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>09/2019 – 07/2022</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 ml-2" />
                        <span>Manar, Tunisia</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Hands-on experience with microcontrollers and IoT systems,
                      laying the foundation for software development focus and
                      hardware-software integration.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </ScrollAnimation>
        </div>

        <ScrollAnimation animation="fade-in-up" delay={600}>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
              <Users className="h-4 w-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">
                Beyond Academics
              </span>
            </div>
            <h3 className="text-2xl font-semibold text-primary mb-8">
              Organizations & Interests
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="group hover-lift bg-background/50 backdrop-blur-sm border-border/50 transition-all duration-500">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Users className="h-5 w-5 text-accent" />
                    </div>
                    <h4 className="font-semibold text-lg text-foreground group-hover:text-accent transition-colors duration-300">
                      IEEE CS Chapter
                    </h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 font-medium">
                    09/2023 – 01/2024 | Ariana, Tunisia
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Collaborated with 3 team members in the IEEE XTREME event to
                    solve complex coding challenges, enhancing teamwork and
                    problem-solving skills in competitive programming
                    environments.
                  </p>
                </CardContent>
              </Card>

              <Card className="group hover-lift bg-background/50 backdrop-blur-sm border-border/50 transition-all duration-500">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <Heart className="h-5 w-5 text-secondary" />
                    </div>
                    <h4 className="font-semibold text-lg text-foreground group-hover:text-secondary transition-colors duration-300">
                      Formula 1 Enthusiast
                    </h4>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Passionate about the engineering and technology behind
                    racing, which fuels my interest in performance optimization,
                    technical innovation, and pushing the boundaries of what's
                    possible.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
