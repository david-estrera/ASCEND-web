import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
};

export default function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <div className="container">
        {title ? <h2 className="sectionTitle">{title}</h2> : null}
        {subtitle ? <p className="sectionSubtitle">{subtitle}</p> : null}
        {children}
      </div>
    </section>
  );
}
