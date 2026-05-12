import RoleAccordion from "@/components/ui/RoleAccordion";
import Section from "@/components/ui/Section";
import { careerRoles, careersIntro } from "@/data/careers";

export default function CareersPage() {
  return (
    <Section title="Careers at Ascend Clinical Research" subtitle={careersIntro}>
      <RoleAccordion roles={careerRoles} />
    </Section>
  );
}
