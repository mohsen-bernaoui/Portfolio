import { ScrollAnimation } from "../scroll-animation";
export function Competencies() {
  return (
    <ScrollAnimation animation="fade-in-up" delay={600}>
      <div className="mt-16 relative">
        {/* Animated background elements - only visible on hover */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-300" />

        <div className="max-w-5xl mx-auto group relative">
          {/* Content */}
          <div className="relative z-10 p-8 md:p-10">
            <div className="text-center mb-10">
              <div className="inline-block relative">
                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent relative z-10">
                  Core Competencies & Leadership
                </h3>
                <div className="absolute -bottom-1 left-1/2 w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full transform -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform duration-500" />
              </div>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg mt-4">
                Beyond technical skills, I bring strategic thinking and
                leadership to every project
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Architecture & Design",
                  skills: [
                    "Microservices Architecture",
                    "System Design",
                    "Database Design",
                    "API Design",
                  ],
                  icon: "🏗️",
                  delay: 0,
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  title: "Leadership & Process",
                  skills: [
                    "Technical Leadership",
                    "CI/CD Implementation",
                    "Code Review",
                    "Team Collaboration",
                  ],
                  icon: "👥",
                  delay: 100,
                  color: "from-purple-500 to-pink-500",
                },
                {
                  title: "Innovation & AI",
                  skills: [
                    "AI/ML Integration",
                    "RAG Pipelines",
                    "LLM Implementation",
                    "Automation",
                  ],
                  icon: "🤖",
                  delay: 200,
                  color: "from-green-500 to-emerald-500",
                },
                {
                  title: "Performance & Scale",
                  skills: [
                    "Performance Optimization",
                    "Scalability Planning",
                    "Load Balancing",
                    "Monitoring",
                  ],
                  icon: "⚡",
                  delay: 300,
                  color: "from-amber-500 to-orange-500",
                },
              ].map((competency, index) => (
                <div
                  key={index}
                  className="group/comp p-6 rounded-2xl border border-transparent transition-all duration-500 relative overflow-hidden hover:shadow-xl hover:-translate-y-1 hover:border-primary/10"
                >
                  {/* Hover effect background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${competency.color} opacity-0 group-hover/comp:opacity-5 transition-opacity duration-500 rounded-2xl`}
                  />

                  <div className="text-center mb-5 relative">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 shadow-inner group-hover/comp:scale-110 transition-transform duration-500 mb-3">
                      <span className="text-3xl transform group-hover/comp:scale-110 transition-transform duration-500">
                        {competency.icon}
                      </span>
                    </div>
                    <h4 className="font-semibold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover/comp:scale-105 transition-transform duration-300">
                      {competency.title}
                    </h4>
                  </div>
                  <ul className="space-y-3 text-sm">
                    {competency.skills.map((skill, skillIndex) => (
                      <li
                        key={skillIndex}
                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-all duration-300 group-hover/comp:translate-x-1"
                        style={{ transitionDelay: `${skillIndex * 100}ms` }}
                      >
                        <div className="relative">
                          <div
                            className={`w-2 h-2 rounded-full bg-gradient-to-r ${competency.color} opacity-70 group-hover/comp:opacity-100 transition-opacity duration-300`}
                          />
                          <div className="absolute inset-0 rounded-full bg-current animate-ping opacity-0 group-hover/comp:opacity-30 transition-opacity duration-300" />
                        </div>
                        <span className="transition-all duration-300 group-hover/comp:font-medium">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ScrollAnimation>
  );
}
