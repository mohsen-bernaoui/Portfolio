import { Skills } from "./skills";
import { Competencies } from "./Competencies";
import ElasticLine from "@/components/fancy/physics/elastic-line"

export function SkillsAndCompetencies() {
  return (
    <>
      <Skills />
      <Competencies />
      <div style={{ width: '50%', margin: '0 auto' }}>
        <ElasticLine />
      </div>
    </>
  );
}