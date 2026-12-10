export interface DiagnosticQuestion {
  id: string;
  pillarId: string;
  text: string;
  reference: string;
  actionTip: string;
}

export interface DiagnosticPillar {
  id: string;
  shortTitle: string;
  radarLabel: string;
  title: string;
  description: string;
}

export const PILLARS_EN: DiagnosticPillar[] = [
  {
    id: "gouvernance",
    shortTitle: "Governance & Privacy Officer",
    radarLabel: "Governance",
    title: "Pillar 1 · Governance & Privacy Officer Role",
    description:
      "Core obligations for appointing a Privacy Officer, establishing internal policies, and mapping personal information (Sections 3.1 and 3.2 of Law 25).",
  },
  {
    id: "consentement",
    shortTitle: "Consent & Rights",
    radarLabel: "Consent",
    title: "Pillar 2 · Consent, Cookies & Portability",
    description:
      "Transparency toward clients and employees, Privacy by Default (opt-in), and compliance with data portability rights in Quebec.",
  },
  {
    id: "securite",
    shortTitle: "IT Security & Encryption",
    radarLabel: "IT Security",
    title: "Pillar 3 · Technical Security Safeguards",
    description:
      "Concrete IT controls protecting personal information against unauthorized access and ransomware (Section 10).",
  },
  {
    id: "incidents",
    shortTitle: "Incidents, PIA & Training",
    radarLabel: "Incidents & PIA",
    title: "Pillar 4 · Incident Register, PIA & Training",
    description:
      "Mandatory 5-year confidentiality incident register, Privacy Impact Assessments (PIA/EFVP), and ongoing staff awareness.",
  },
];

export const QUESTIONS_EN: DiagnosticQuestion[] = [
  {
    id: "g1",
    pillarId: "gouvernance",
    text: "Have you formally designated a Privacy Officer (RPRP) whose title and contact details are published on your website?",
    reference: "Mandatory since September 2022 · Sec. 3.1",
    actionTip:
      "Formally designate your Privacy Officer (by default the CEO) and publish their contact information on your Privacy Policy page.",
  },
  {
    id: "g2",
    pillarId: "gouvernance",
    text: "Do you have approved internal governance policies (retention schedule, secure destruction, anonymization, complaint handling)?",
    reference: "Mandatory since September 2023 · Sec. 3.2",
    actionTip:
      "Draft an internal governance framework with a retention schedule and publish a clear summary on your website.",
  },
  {
    id: "g3",
    pillarId: "gouvernance",
    text: "Have you created a personal data inventory (mapping) covering clients, HR, and vendors, along with every system where it resides?",
    reference: "Essential foundation for any CAI audit",
    actionTip:
      "Complete a full data mapping across Microsoft 365, ERP, CRM, payroll, and endpoints to eliminate blind spots.",
  },
  {
    id: "g4",
    pillarId: "gouvernance",
    text: "Do your contracts with IT, cloud, or HR processors include written confidentiality, security, and breach notification clauses?",
    reference: "Mandatory for all third-party processors · Sec. 18.3",
    actionTip:
      "Execute a Law 25-compliant Data Processing Addendum (DPA) with every vendor handling your personal data.",
  },
  {
    id: "c1",
    pillarId: "consentement",
    text: "Is your website privacy policy written in clear, plain language specifying collection purposes and individual rights?",
    reference: "Mandatory transparency for tech collection · Sec. 8.2",
    actionTip:
      "Update your privacy policy in plain language with exact purposes, third-party disclosures, and Privacy Officer contact.",
  },
  {
    id: "c2",
    pillarId: "consentement",
    text: "Are analytics, advertising cookies, and profiling features disabled by default until explicit user opt-in?",
    reference: "Privacy by Default · Sec. 9.1",
    actionTip:
      "Deploy an opt-in consent banner with no pre-checked boxes that makes rejecting as easy as accepting.",
  },
  {
    id: "c3",
    pillarId: "consentement",
    text: "Do you have a tested procedure to respond within the legal 30-day deadline to any access, correction, or consent withdrawal request?",
    reference: "Individual rights · 30-day statutory deadline",
    actionTip:
      "Document an internal workflow assigned to the Privacy Officer to locate, verify, and respond within 30 days.",
  },
  {
    id: "c4",
    pillarId: "consentement",
    text: "Can you provide a client's computerized personal information in a structured, commonly used technological format?",
    reference: "Right to portability in force since Sept. 2024 · Sec. 27",
    actionTip:
      "Verify structured exports (CSV/JSON) from your CRM and line-of-business apps to fulfill portability requests.",
  },
  {
    id: "s1",
    pillarId: "securite",
    text: "Is Multi-Factor Authentication (MFA) enabled and enforced across 100% of Microsoft 365, VPN, CRM, and admin accounts?",
    reference: "Top control required by the CAI and cyber insurers",
    actionTip:
      "Enforce MFA and Microsoft Entra ID conditional access policies across all accounts without exception.",
  },
  {
    id: "s2",
    pillarId: "securite",
    text: "Are all laptops (BitLocker / FileVault), servers, and sensitive file transfers encrypted at rest and in transit?",
    reference: "Directly reduces risk of serious injury · Sec. 10",
    actionTip:
      "Enable centralized full-disk encryption via Microsoft Intune to protect data immediately if a device is lost or stolen.",
  },
  {
    id: "s3",
    pillarId: "securite",
    text: "Do you enforce least-privilege role-based access with immediate deprovisioning when an employee leaves?",
    reference: "Preventing unauthorized internal access · Sec. 10",
    actionTip:
      "Audit SharePoint/Active Directory groups and automate HR offboarding to revoke all access in under an hour.",
  },
  {
    id: "s4",
    pillarId: "securite",
    text: "Is your fleet protected by 24/7 EDR/XDR (e.g. SentinelOne) and immutable Canadian-hosted backups with monthly restore tests?",
    reference: "Cyber resilience & data availability",
    actionTip:
      "Deploy 24/7 behavioral EDR/XDR detection and immutable (WORM) Veeam/Acronis backups hosted in Canada.",
  },
  {
    id: "i1",
    pillarId: "incidents",
    text: "Do you maintain an official confidentiality incident register (including minor events) retained for at least 5 years for the CAI?",
    reference: "Mandatory since September 2022 · Sec. 3.8",
    actionTip:
      "Implement a standardized incident register tracking dates, scope, affected individuals, and remediation actions.",
  },
  {
    id: "i2",
    pillarId: "incidents",
    text: "Do you have a clear protocol to assess 'risk of serious injury' and promptly notify the CAI and affected individuals?",
    reference: "Mandatory breach notification · Sec. 3.5",
    actionTip:
      "Adopt a serious-injury assessment matrix and pre-drafted notification templates to respond decisively.",
  },
  {
    id: "i3",
    pillarId: "incidents",
    text: "Do you conduct a Privacy Impact Assessment (PIA/EFVP) before adopting new software, AI projects, or cross-border data transfers?",
    reference: "Mandatory since September 2023 · Sec. 3.3 & 17",
    actionTip:
      "Embed a standardized PIA checklist prior to every new SaaS procurement, AI deployment, or non-Quebec hosting.",
  },
  {
    id: "i4",
    pillarId: "incidents",
    text: "Do employees complete documented annual training (with completion records) on Law 25, phishing, and secure data handling?",
    reference: "Key evidence of due diligence before the CAI",
    actionTip:
      "Roll out an annual awareness program with phishing simulations and retained completion certificates.",
  },
];
