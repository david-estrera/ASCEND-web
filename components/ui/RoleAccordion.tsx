"use client";

import { useState } from "react";
import type { CareerRole } from "@/data/careers";

type RoleAccordionProps = {
  roles: CareerRole[];
};

export default function RoleAccordion({ roles }: RoleAccordionProps) {
  const [openRoleId, setOpenRoleId] = useState<string | null>(null);

  return (
    <div className="accordionList">
      {roles.map((role) => {
        const isOpen = role.id === openRoleId;
        const contentId = `${role.id}-content`;

        return (
          <article key={role.id} className="accordionItem">
            <h3>
              <button
                type="button"
                className="accordionTrigger"
                onClick={() => setOpenRoleId(isOpen ? null : role.id)}
                aria-expanded={isOpen}
                aria-controls={contentId}
              >
                <span>{role.title}</span>
                <span className="accordionMeta">
                  {role.department} · {role.location}
                </span>
              </button>
            </h3>

            <div id={contentId} className={`accordionPanel ${isOpen ? "isOpen" : ""}`}>
              <p>{role.summary}</p>
              <p>
                <strong>Type:</strong> {role.employmentType}
              </p>

              <h4>Key Responsibilities</h4>
              <ul>
                {role.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h4>Requirements</h4>
              <ul>
                {role.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="buttonRow">
                <a className="buttonSecondary" href={role.pdfUrl} target="_blank" rel="noreferrer">
                  Download Job PDF
                </a>
                <a className="buttonPrimary" href={role.applyUrl}>
                  Apply for Role
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
