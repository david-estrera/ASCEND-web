import FlipCard from "@/components/ui/FlipCard";
import Section from "@/components/ui/Section";
import { expertisePillars, therapyAreas } from "@/data/siteContent";

export default function ExpertisePage() {
  return (
    <>
      <Section
        title="Why Partner With Us?"
        subtitle="We deliver comprehensive site trial management and participant-centered execution from start to close-out."
      >
        <div className="grid gridThree">
          {expertisePillars.map((pillar) => (
            <article key={pillar.title} className="plainCard">
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Therapy Areas We Cover" subtitle="Flip cards to explore our broad therapeutic focus.">
        <div className="grid gridThree">
          {therapyAreas.map((area) => (
            <FlipCard
              key={area}
              title={area}
              kicker="Therapy Area"
              frontContent={`Clinical research capability in ${area}.`}
              backContent="Our teams support protocol execution, participant safety, and compliant delivery for studies in this area."
            />
          ))}
        </div>
      </Section>
    </>
  );
}
