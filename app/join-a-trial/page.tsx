import Section from "@/components/ui/Section";
import { therapyAreas, trialRegistrationLink } from "@/data/siteContent";

export default function JoinTrialPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Are you interested to join a clinical research trial?</h1>
          <p>
            Register your interest and our team will help match you to relevant studies while supporting a safe and
            informed participant experience.
          </p>
          <div className="heroActions">
            <a className="buttonPrimary" href={trialRegistrationLink} target="_blank" rel="noreferrer">
              Register Here
            </a>
          </div>
        </div>
      </section>

      <Section title="Therapy Areas We Cover">
        <div className="grid gridThree">
          {therapyAreas.map((area) => (
            <article key={area} className="plainCard">
              <h3>{area}</h3>
              <p>Participant opportunities may be available in this area depending on active studies.</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
