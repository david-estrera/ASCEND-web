import Image from "next/image";
import FlipCard from "@/components/ui/FlipCard";
import Section from "@/components/ui/Section";
import { teamMembers } from "@/data/siteContent";

export default function OurTeamPage() {
  return (
    <Section
      title="Our Team"
      subtitle="Meet the clinical research leaders behind Ascend’s commitment to quality, safety, and excellence."
    >
      <div className="grid gridThree">
        {teamMembers.map((member) => (
          <div key={member.email}>
            <Image
              src={member.imageUrl}
              alt={`${member.name} profile`}
              width={365}
              height={365}
              style={{ width: "100%", height: "auto", borderRadius: "16px", marginBottom: "0.8rem" }}
            />
            <FlipCard
              title={`${member.name} - ${member.role}`}
              kicker="Leadership Profile"
              frontContent={member.intro}
              backContent={
                <span>
                  <strong>Achievements:</strong> {member.achievements.join("; ")} <br />
                  <strong>Expertise:</strong> {member.expertise.join(", ")} <br />
                  <strong>Contact:</strong> {member.email}
                </span>
              }
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
