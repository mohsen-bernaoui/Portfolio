import { Skills } from "./skills";
import { Competencies } from "./Competencies";
import ElasticLine from "@/components/fancy/physics/elastic-line";

export function SkillsAndCompetencies() {
  return (
    <>
      <Skills />
      <Competencies />
      <div
        style={{
          width: "50%",
          height: "200px",
          margin: "0 auto",
          border: "1px solid red", // temporary debug border
        }}
      >
        <ElasticLine
          defaultColor="rgb(156, 163, 175)"
          hoverColor="rgb(34, 197, 94)"
          grabColor="rgb(168, 85, 247)"
          glowIntensity={12}
          strokeWidth={3}
        />
      </div>
    </>
  );
}
