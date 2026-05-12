export type CareerRole = {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  pdfUrl: string;
  applyUrl: string;
};

export const careersIntro =
  "Join a team committed to delivering quality with excellence in clinical research. Explore open roles and expand each listing to see role details.";

export const careerRoles: CareerRole[] = [
  {
    id: "clinical-research-nurse",
    title: "Clinical Research Nurse",
    department: "Clinical Operations",
    location: "Reading, UK",
    employmentType: "Full-time",
    summary:
      "Support protocol-driven patient care and trial delivery at site level while maintaining participant safety and data integrity.",
    responsibilities: [
      "Coordinate participant visits, assessments, and protocol procedures",
      "Collaborate with investigators and multidisciplinary teams",
      "Ensure source documentation and trial records are accurate and complete",
      "Maintain high standards of participant communication and safety",
    ],
    requirements: [
      "Nursing background with clinical trial or research-aligned experience",
      "Strong understanding of participant-facing care processes",
      "Comfort working in fast-paced, compliance-driven environments",
    ],
    pdfUrl: "https://img1.wsimg.com/blobby/go/1b864dfa-282b-4da2-af25-62a1fc946427/ACR-CRN-0001.pdf",
    applyUrl: "mailto:contact@ascendclinical-research.com?subject=Application%20-%20Clinical%20Research%20Nurse",
  },
  {
    id: "clinical-trials-pharmacist",
    title: "Clinical Trials Pharmacist",
    department: "Pharmacy",
    location: "Reading, UK",
    employmentType: "Full-time",
    summary:
      "Lead investigational product handling and pharmacy oversight in compliance with protocol and regulatory requirements.",
    responsibilities: [
      "Manage IP receipt, storage, accountability, and dispensing activities",
      "Ensure pharmacy documentation and temperature logs are audit-ready",
      "Work closely with trial teams to maintain protocol compliance",
      "Contribute to process improvement and safe medication handling workflows",
    ],
    requirements: [
      "Pharmacist qualification with clinical or trial-related experience",
      "Strong attention to detail and regulatory awareness",
      "Experience collaborating across clinical operations and sponsor teams",
    ],
    pdfUrl:
      "https://img1.wsimg.com/blobby/go/1b864dfa-282b-4da2-af25-62a1fc946427/ACR-CTPh-0001-9bab2e3.pdf",
    applyUrl: "mailto:contact@ascendclinical-research.com?subject=Application%20-%20Clinical%20Trials%20Pharmacist",
  },
  {
    id: "clinical-sub-investigator",
    title: "Sub-Investigator / Clinical Research Physician / Clinical Rater",
    department: "Medical",
    location: "Reading, UK",
    employmentType: "Contract / Full-time",
    summary:
      "Provide medical oversight and investigator support for safe, effective trial conduct and high-quality participant assessments.",
    responsibilities: [
      "Perform protocol-defined medical reviews and clinical assessments",
      "Support principal investigator responsibilities and decision-making",
      "Ensure participant safety and adherence to regulatory standards",
      "Contribute to high-quality source and trial documentation",
    ],
    requirements: [
      "Medical qualification with relevant clinical research exposure",
      "Experience in participant safety monitoring and protocol interpretation",
      "Strong collaboration and communication across site teams",
    ],
    pdfUrl:
      "https://img1.wsimg.com/blobby/go/1b864dfa-282b-4da2-af25-62a1fc946427/ACR-SI-0001-62ff077.pdf",
    applyUrl:
      "mailto:contact@ascendclinical-research.com?subject=Application%20-%20Sub-Investigator%20/%20Clinical%20Research%20Physician",
  },
];
