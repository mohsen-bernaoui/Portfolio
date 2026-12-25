"use client";

import { ChatSection } from "./chat-section";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-card/20 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-radial from-accent/10 to-transparent to-70% rounded-full" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-radial from-primary/10 to-transparent to-70% rounded-full delay-1000" />
      </div>

      <ChatSection />
    </section>
  );
}
