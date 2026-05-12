import Link from "next/link";
import FlipCard from "@/components/ui/FlipCard";
import Section from "@/components/ui/Section";
import {
  commitmentPillars,
  homeContent,
  partnerHighlights,
  serviceCards,
  trialRegistrationLink,
} from "@/data/siteContent";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{homeContent.heroTitle}</h1>
          <p>{homeContent.heroSubtitle}</p>
          <div className="heroActions">
            <a className="buttonPrimary" href={trialRegistrationLink} target="_blank" rel="noreferrer">
              Click Here to Join a Clinical Research Trial
            </a>
            <Link className="buttonSecondary" href="/our-team">
              Get to Know Our Team
            </Link>
          </div>
        </div>
      </section>

      <Section title="Our Foundation" subtitle={homeContent.foundation}>
        <div className="grid gridThree">
          {homeContent.values.map((value) => (
            <span key={value} className="valueChip">
              {value}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Our Mission" subtitle={homeContent.mission}>
        <p>{homeContent.vision}</p>
      </Section>

      <section className="section commitmentBand" aria-labelledby="commitment-heading">
        <div className="container">
          <h2 id="commitment-heading" className="sectionTitle commitmentBandTitle">
            Our commitment
          </h2>
          <p className="sectionSubtitle commitmentBandLead">
            How we operate every day—so sponsors, sites, and participants experience consistent quality and partnership.
          </p>
          <ul className="commitmentGrid" role="list">
            {commitmentPillars.map((line, index) => (
              <li key={line} className="commitmentCard">
                <span className="commitmentIndex" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="commitmentCardTitle">{line}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section title="Our Services" subtitle="Flip each card to view capabilities and details.">
        <div className="grid gridThree">
          {serviceCards.map((service) => (
            <FlipCard
              key={service.title}
              title={service.title}
              kicker={service.kicker}
              frontContent={service.frontCopy}
              backContent={service.backCopy}
            />
          ))}
        </div>
      </Section>

      <Section title="Why Partner With Us?">
        <div className="grid gridThree">
          {partnerHighlights.map((item) => (
            <article key={item} className="plainCard">
              <p>{item}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
