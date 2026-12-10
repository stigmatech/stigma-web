export interface EnServiceDetail {
  slug: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  briefEyebrow: string;
  briefHeading: string;
  briefParagraphs: string[];
  pillars: Array<{
    num: string;
    title: string;
    description: string;
  }>;
  metrics: Array<{
    value: string;
    label: string;
  }>;
  faqs: Array<{
    q: string;
    a: string;
  }>;
  ctaLabel: string;
  ctaHref: string;
}

export const EN_SERVICES: Record<string, EnServiceDetail> = {
  "managed-it": {
    slug: "managed-it",
    eyebrow: "IT Management · Managed Intelligence Provider",
    titlePrefix: "Proactive 24/7 ",
    titleAccent: "Managed IT Services",
    subtitle:
      "Eliminate recurring outages, standardize your Microsoft 365 & Intune fleet, and gain a predictable IT budget tailored to Quebec and Canadian SMBs.",
    metaTitle: "Managed IT Services 24/7 | Stigma Technologies",
    metaDescription:
      "Proactive 24/7 Managed IT Services in Montreal and across Quebec: monitoring, patch management, Microsoft Intune, and SLA-backed support.",
    briefEyebrow: "MIP Governance",
    briefHeading: "IT that runs invisibly so your teams stay focused",
    briefParagraphs: [
      "Traditional break-fix IT only reacts after productivity has already stopped. Stigma Technologies deploys automated RMM telemetry, continuous patching, and standardized security baselines across every workstation and server.",
      "Every month, leadership receives a clear executive scorecard covering uptime, resolved tickets, security posture, and 12-month lifecycle planning.",
    ],
    pillars: [
      {
        num: "01",
        title: "24/7 RMM Telemetry & Patching",
        description:
          "Automated Windows, macOS, and third-party patching with proactive disk, CPU, and service health remediation before users notice an issue.",
      },
      {
        num: "02",
        title: "Microsoft Intune Zero-Touch Provisioning",
        description:
          "New employee laptops ship pre-configured with BitLocker encryption, MFA policies, and corporate apps from day one.",
      },
      {
        num: "03",
        title: "Quarterly vCIO & Budget Roadmap",
        description:
          "Hardware lifecycle tracking, license optimization, and strategic technology alignment with your growth targets.",
      },
    ],
    metrics: [
      { value: "99.9%", label: "Target infrastructure uptime" },
      { value: "< 15 min", label: "Critical incident response SLA" },
      { value: "100%", label: "Predictable monthly flat rate" },
    ],
    faqs: [
      {
        q: "How fast can we transition from our current MSP?",
        a: "Our structured 30-day onboarding runs in parallel with zero downtime: we audit credentials, deploy telemetry, and document your environment before cutover.",
      },
      {
        q: "Do you support hybrid Mac and Windows environments?",
        a: "Yes. We manage both Windows (Intune/Autopilot) and macOS (MDM/FileVault) fleets under unified security policies.",
      },
    ],
    ctaLabel: "Book a 30-min IT review",
    ctaHref: "/en/schedule",
  },
  "it-support-24-7": {
    slug: "it-support-24-7",
    eyebrow: "Bilingual Helpdesk · Montreal & Canada",
    titlePrefix: "Fast 24/7 ",
    titleAccent: "IT Support & Helpdesk",
    subtitle:
      "Direct access to senior Quebec-based technicians in French and English, with measurable SLA response times and zero tier-1 script loops.",
    metaTitle: "24/7 IT Support & Bilingual Helpdesk | Stigma Technologies",
    metaDescription:
      "Unlimited 24/7 bilingual IT support and helpdesk for SMBs in Montreal, Quebec, and Canada.",
    briefEyebrow: "Human-First Support",
    briefHeading: "Real engineers who know your environment",
    briefParagraphs: [
      "Your employees shouldn't waste 45 minutes explaining basic context to an offshore call center. Our Montreal-based helpdesk operates with full documentation of your network, ERP, and permissions.",
      "From remote troubleshooting to on-site interventions across Greater Montreal, we resolve issues on first contact whenever possible.",
    ],
    pillars: [
      {
        num: "01",
        title: "Direct Senior Escalation",
        description:
          "Tickets are triaged by technicians who already know your Microsoft 365 tenant, VPN, and line-of-business software.",
      },
      {
        num: "02",
        title: "Bilingual FR / EN Coverage",
        description:
          "Seamless support in both French and English for hybrid and multi-province teams.",
      },
      {
        num: "03",
        title: "Transparent CSAT & SLA Tracking",
        description:
          "Every ticket includes response-time metrics and post-resolution satisfaction scoring.",
      },
    ],
    metrics: [
      { value: "< 15 min", label: "Average initial response" },
      { value: "98.4%", label: "Client satisfaction score" },
      { value: "24/7", label: "Critical emergency coverage" },
    ],
    faqs: [
      {
        q: "Is on-site support available when hardware fails?",
        a: "Yes, we dispatch technicians on-site across Greater Montreal and coordinate depot replacements anywhere in Canada.",
      },
    ],
    ctaLabel: "Discuss your support needs",
    ctaHref: "/en/contact",
  },
  "cloud-migration-microsoft-365": {
    slug: "cloud-migration-microsoft-365",
    eyebrow: "Sovereign Cloud · Microsoft 365 & Azure",
    titlePrefix: "Zero-Downtime ",
    titleAccent: "Cloud & M365 Migration",
    subtitle:
      "Modernize legacy file servers into structured SharePoint, Teams, and Azure environments hosted strictly in Canadian data centers.",
    metaTitle: "Cloud & Microsoft 365 Migration | Stigma Technologies",
    metaDescription:
      "Secure Microsoft 365 and Azure cloud migration with Canadian data residency and Law 25 governance.",
    briefEyebrow: "Canadian Residency",
    briefHeading: "Retire aging servers without disrupting operations",
    briefParagraphs: [
      "We migrate mailboxes, shared drives, and legacy workloads over scheduled weekends with full pre-migration permission cleanup and post-cutover validation.",
      "Every tenant is hardened with Entra ID Conditional Access, DLP rules, and Canadian region pinning for Law 25 alignment.",
    ],
    pillars: [
      {
        num: "01",
        title: "Clean SharePoint & Teams Architecture",
        description:
          "Role-based access permissions and logical folder governance replacing chaotic network drives.",
      },
      {
        num: "02",
        title: "Azure Virtual Desktop & Hybrid AD",
        description:
          "Run legacy Windows ERPs securely in Azure Canada Central / Canada East with encrypted remote access.",
      },
      {
        num: "03",
        title: "M365 License Optimization",
        description:
          "Eliminate unused seats and select the exact Business Premium or E3/E5 mix your team actually needs.",
      },
    ],
    metrics: [
      { value: "0", label: "Data loss during cutover" },
      { value: "100%", label: "Canadian data centers" },
      { value: "20-35%", label: "Typical cloud cost savings" },
    ],
    faqs: [
      {
        q: "Will our team lose access to email during migration?",
        a: "No. We pre-stage data in advance and perform final delta syncs outside business hours.",
      },
    ],
    ctaLabel: "Plan your cloud migration",
    ctaHref: "/en/schedule",
  },
  "backups-continuity": {
    slug: "backups-continuity",
    eyebrow: "Business Continuity · Veeam & Acronis",
    titlePrefix: "Immutable Backups & ",
    titleAccent: "Disaster Recovery",
    subtitle:
      "Protect your servers, Microsoft 365, and ERP data with immutable 3-2-1-1-0 backups hosted in Canada and verified every week.",
    metaTitle: "Immutable Veeam Backups & Continuity | Stigma Technologies",
    metaDescription:
      "Immutable 3-2-1-1-0 backups with Veeam and Acronis hosted in Canada. Tested recovery under 15 minutes.",
    briefEyebrow: "Ransomware Resilience",
    briefHeading: "A backup you haven't tested isn't a backup",
    briefParagraphs: [
      "Modern ransomware targets local and cloud backup repositories first. Our WORM (Write-Once-Read-Many) immutable storage prevents deletion or encryption even if admin credentials are compromised.",
      "We run automated boot verification and monthly restore drills so you have documented proof for your board and cyber insurer.",
    ],
    pillars: [
      {
        num: "01",
        title: "3-2-1-1-0 Architecture",
        description:
          "Three copies, two media types, one off-site in Canada, one immutable/air-gapped, and zero recovery errors.",
      },
      {
        num: "02",
        title: "Microsoft 365 & SaaS Coverage",
        description:
          "Full point-in-time recovery for Exchange, SharePoint, OneDrive, and Teams beyond Microsoft's 30-day retention.",
      },
      {
        num: "03",
        title: "Documented RTO / RPO SLAs",
        description:
          "Monthly continuity reports proving recovery times under 15 minutes for critical workloads.",
      },
    ],
    metrics: [
      { value: "< 15 min", label: "Target Recovery Time (RTO)" },
      { value: "100%", label: "Immutable Canadian storage" },
      { value: "Weekly", label: "Automated restore checks" },
    ],
    faqs: [
      {
        q: "Does Microsoft 365 back up our emails automatically?",
        a: "Microsoft provides platform availability, not long-term point-in-time backup. Dedicated SaaS backup is essential for ransomware or accidental deletion.",
      },
    ],
    ctaLabel: "Audit your backup posture",
    ctaHref: "/en/schedule",
  },
  "secure-networking": {
    slug: "secure-networking",
    eyebrow: "Resilient Infrastructure · Firewalls & Wi-Fi",
    titlePrefix: "Secure Networking & ",
    titleAccent: "Enterprise Wi-Fi",
    subtitle:
      "Segment corporate, guest, and OT/IoT networks with managed next-gen firewalls, redundant ISP failover, and zero-trust VPN/ZTNA.",
    metaTitle: "Network Architecture & Secure Wi-Fi | Stigma Technologies",
    metaDescription:
      "Managed firewalls, VLAN segmentation, dual-ISP failover, and secure enterprise Wi-Fi for multi-site SMBs.",
    briefEyebrow: "Zero-Trust Perimeter",
    briefHeading: "Eliminate single points of failure across sites",
    briefParagraphs: [
      "Flat office networks allow a single compromised printer or guest device to reach your ERP server. We design segmented VLAN architectures with automated failover and encrypted site-to-site tunnels.",
    ],
    pillars: [
      {
        num: "01",
        title: "Managed Next-Gen Firewalls",
        description:
          "24/7 firmware patching, intrusion prevention (IPS), and geo-IP filtering across all branch offices.",
      },
      {
        num: "02",
        title: "VLAN & OT/IoT Segmentation",
        description:
          "Strict isolation between corporate laptops, VoIP, guest Wi-Fi, and manufacturing floor equipment.",
      },
      {
        num: "03",
        title: "Dual-WAN & LTE/5G Failover",
        description:
          "Keep cloud apps, VoIP, and POS systems online automatically if a primary fiber link drops.",
      },
    ],
    metrics: [
      { value: "99.99%", label: "Multi-WAN uptime target" },
      { value: "24/7", label: "Firewall & switch monitoring" },
      { value: "Zero-Trust", label: "Segmented remote access" },
    ],
    faqs: [
      {
        q: "Can you connect multiple warehouses or clinics securely?",
        a: "Yes, we deploy SD-WAN and encrypted IPsec/WireGuard tunnels linking all sites under unified policies.",
      },
    ],
    ctaLabel: "Review your network architecture",
    ctaHref: "/en/schedule",
  },
  "zero-trust-cybersecurity": {
    slug: "zero-trust-cybersecurity",
    eyebrow: "Cyber Defense · SentinelOne EDR/XDR",
    titlePrefix: "Adaptive ",
    titleAccent: "Zero-Trust Cybersecurity",
    subtitle:
      "Stop ransomware, credential theft, and lateral movement in real time with 24/7 SOC-backed EDR/XDR and conditional access.",
    metaTitle: "Zero-Trust Cybersecurity & SentinelOne EDR | Stigma Technologies",
    metaDescription:
      "24/7 adaptive Zero-Trust cybersecurity with SentinelOne EDR/XDR, Entra ID MFA, and SOC containment.",
    briefEyebrow: "Active Defense",
    briefHeading: "Assume breach. Verify every identity and endpoint.",
    briefParagraphs: [
      "Legacy antivirus only catches known signatures. Our Zero-Trust stack combines behavioral AI endpoint defense (SentinelOne), enforced phishing-resistant MFA, and 24/7 human SOC containment.",
    ],
    pillars: [
      {
        num: "01",
        title: "SentinelOne EDR/XDR + Rollback",
        description:
          "Behavioral threat hunting and automated ransomware isolation with 1-click file rollback.",
      },
      {
        num: "02",
        title: "Entra ID Conditional Access",
        description:
          "Block impossible travel, unmanaged devices, and legacy authentication protocols automatically.",
      },
      {
        num: "03",
        title: "Cyber Insurance Readiness",
        description:
          "Meet 100% of insurer underwriting checklists to avoid surcharges or coverage exclusions.",
      },
    ],
    metrics: [
      { value: "< 5 min", label: "Automated endpoint isolation" },
      { value: "24/7", label: "SOC threat monitoring" },
      { value: "100%", label: "MFA & disk encryption" },
    ],
    faqs: [
      {
        q: "Does SentinelOne slow down employee laptops?",
        a: "No. Its lightweight autonomous agent runs locally with minimal CPU footprint and works even offline.",
      },
    ],
    ctaLabel: "Book a security assessment",
    ctaHref: "/en/schedule",
  },
  "law-25-compliance": {
    slug: "law-25-compliance",
    eyebrow: "Quebec Regulation · CAI Readiness",
    titlePrefix: "Quebec ",
    titleAccent: "Law 25 Compliance",
    subtitle:
      "Move from uncertainty to audit-ready compliance in 90 days: governance policies, Privacy Impact Assessments (PIA), incident register, and technical safeguards.",
    metaTitle: "Quebec Law 25 Compliance | Stigma Technologies",
    metaDescription:
      "Turnkey Quebec Law 25 compliance: 100-point audit, Privacy Officer governance, PIA/EFVP, incident register, and encryption.",
    briefEyebrow: "Regulatory Governance",
    briefHeading: "All phases of Law 25 are now in force",
    briefParagraphs: [
      "With data portability (Sec. 27) and administrative penalties now active, Quebec businesses must demonstrate both legal documentation and technical safeguards (Sec. 10).",
      "Stigma bridges the gap between legal requirements and real IT controls inside Microsoft 365, Intune, and your CRM.",
    ],
    pillars: [
      {
        num: "01",
        title: "100-Point Gap Audit & Data Mapping",
        description:
          "Identify where personal data lives across M365, ERP, HR, and third-party vendors.",
      },
      {
        num: "02",
        title: "Incident Register & PIA Templates",
        description:
          "Ready-to-use 5-year CAI incident register, serious-injury matrix, and vendor DPA clauses.",
      },
      {
        num: "03",
        title: "Technical Enforcement",
        description:
          "BitLocker encryption, Entra ID MFA, retention labels, and opt-in web consent management.",
      },
    ],
    metrics: [
      { value: "90 days", label: "Typical full remediation" },
      { value: "16 pts", label: "Free instant self-check" },
      { value: "100%", label: "Technical + governance" },
    ],
    faqs: [
      {
        q: "Can we start by measuring our current Law 25 score?",
        a: "Yes! Try our free 3-minute Law 25 diagnostic tool to get an instant pillar-by-pillar score and action plan.",
      },
    ],
    ctaLabel: "Take the Law 25 diagnostic",
    ctaHref: "/en/law-25-diagnostic",
  },
  "email-security-proofpoint": {
    slug: "email-security-proofpoint",
    eyebrow: "Anti-Phishing · Proofpoint & DMARC",
    titlePrefix: "Proofpoint ",
    titleAccent: "Email Security",
    subtitle:
      "Stop business email compromise (BEC), malicious attachments, and domain spoofing before they reach your team's inbox.",
    metaTitle: "Proofpoint Email Security & DMARC | Stigma Technologies",
    metaDescription:
      "Enterprise email security with Proofpoint, URL sandboxing, and DMARC/DKIM/SPF enforcement.",
    briefEyebrow: "Inbox Defense",
    briefHeading: "Over 90% of cyberattacks start with an email",
    briefParagraphs: [
      "Default Microsoft 365 filtering misses targeted executive impersonation and newly registered phishing domains. Proofpoint adds real-time URL rewriting, attachment sandboxing, and automated BEC detection.",
    ],
    pillars: [
      {
        num: "01",
        title: "URL & Attachment Sandboxing",
        description:
          "Suspicious links and payloads are detonated in an isolated cloud sandbox before delivery.",
      },
      {
        num: "02",
        title: "DMARC, DKIM & SPF Enforcement",
        description:
          "Prevent attackers from spoofing your domain to trick clients, suppliers, or accounting.",
      },
      {
        num: "03",
        title: "1-Click Phish Reporting",
        description:
          "Empower employees to flag suspicious emails straight to our SOC for rapid quarantine.",
      },
    ],
    metrics: [
      { value: "99.9%", label: "Malicious payload catch rate" },
      { value: "DMARC", label: "Full domain spoofing defense" },
      { value: "< 2 hrs", label: "Deployment with zero downtime" },
    ],
    faqs: [
      {
        q: "Does Proofpoint work seamlessly with Microsoft 365?",
        a: "Yes, it integrates cleanly via API/MX with zero impact on Outlook or mobile mail clients.",
      },
    ],
    ctaLabel: "Secure your email domain",
    ctaHref: "/en/contact",
  },
  "soc-dark-web-monitoring": {
    slug: "soc-dark-web-monitoring",
    eyebrow: "24/7 Threat Hunting · Dark Web",
    titlePrefix: "24/7 SOC & ",
    titleAccent: "Dark Web Monitoring",
    subtitle:
      "Detect leaked corporate credentials on dark web markets and neutralize suspicious Microsoft 365 or endpoint activity around the clock.",
    metaTitle: "24/7 SOC & Dark Web Monitoring | Stigma Technologies",
    metaDescription:
      "Continuous 24/7 SOC monitoring and dark web credential intelligence for Quebec and Canadian SMBs.",
    briefEyebrow: "Early Warning",
    briefHeading: "Spot compromised credentials before attackers use them",
    briefParagraphs: [
      "Infostealer malware and third-party breaches expose employee passwords daily. Our continuous dark web monitoring alerts you immediately when a corporate email appears in a leak, triggering forced password resets and session revocation.",
    ],
    pillars: [
      {
        num: "01",
        title: "24/7 Human-Led SOC",
        description:
          "Security analysts investigate after-hours anomalies, token theft, and suspicious PowerShell activity.",
      },
      {
        num: "02",
        title: "Live Dark Web Credential Feeds",
        description:
          "Continuous scanning of stealer logs, paste sites, and criminal forums for your domains.",
      },
      {
        num: "03",
        title: "Incident Containment Playbooks",
        description:
          "Pre-authorized session revocation and host isolation in minutes, not days.",
      },
    ],
    metrics: [
      { value: "24/7/365", label: "Continuous SOC eyes-on-glass" },
      { value: "Real-time", label: "Leaked credential alerts" },
      { value: "5 years", label: "Audit log retention" },
    ],
    faqs: [
      {
        q: "Do we need our own internal security team?",
        a: "No. Stigma's SOC acts as your extended security operations team with clear monthly reporting.",
      },
    ],
    ctaLabel: "Check your domain exposure",
    ctaHref: "/en/contact",
  },
  "cyber-ai-maturity-audit": {
    slug: "cyber-ai-maturity-audit",
    eyebrow: "Executive Audit · Cyber & AI Readiness",
    titlePrefix: "Cyber & AI ",
    titleAccent: "Maturity Audit",
    subtitle:
      "Get an objective 360-degree score of your IT infrastructure, cybersecurity posture, Law 25 gaps, and highest-ROI AI automation opportunities.",
    metaTitle: "Cyber & AI Maturity Audit | Stigma Technologies",
    metaDescription:
      "Complete 360° IT, cybersecurity, Law 25, and AI readiness audit for executives and boards.",
    briefEyebrow: "Board-Ready Clarity",
    briefHeading: "Know exactly where you stand in 10 business days",
    briefParagraphs: [
      "Before committing to major IT spend or AI projects, leadership needs an unbiased baseline. We inspect Active Directory, M365, backups, firewalls, and operational workflows to deliver a prioritized 90-day and 12-month roadmap.",
    ],
    pillars: [
      {
        num: "01",
        title: "Technical & Vulnerability Scan",
        description:
          "External attack surface review, Entra ID security score, and endpoint hygiene check.",
      },
      {
        num: "02",
        title: "Law 25 & Insurance Alignment",
        description:
          "Verify every control demanded by cyber underwriters and Quebec regulators.",
      },
      {
        num: "03",
        title: "AI Automation & Grant Mapping",
        description:
          "Rank top operational bottlenecks by ROI and match them to Scale AI or ESSOR funding.",
      },
    ],
    metrics: [
      { value: "10 days", label: "From kickoff to executive deck" },
      { value: "100 pts", label: "Scored maturity index" },
      { value: "0", label: "Operational disruption" },
    ],
    faqs: [
      {
        q: "Is the audit non-intrusive?",
        a: "Yes. We use read-only diagnostic collectors and structured interviews without disrupting daily work.",
      },
    ],
    ctaLabel: "Schedule your maturity audit",
    ctaHref: "/en/schedule",
  },
  "ai-agents": {
    slug: "ai-agents",
    eyebrow: "Applied AI · Autonomous Workflows",
    titlePrefix: "Autonomous ",
    titleAccent: "AI Agents Deployment",
    subtitle:
      "Deploy private, auditable AI agents connected to your ERP, CRM, and Microsoft 365 to eliminate repetitive back-office bottlenecks.",
    metaTitle: "Autonomous AI Agents for SMBs | Stigma Technologies",
    metaDescription:
      "Deploy secure, Canadian-hosted AI agents integrated with your ERP, CRM, and Microsoft 365.",
    briefEyebrow: "Production AI",
    briefHeading: "AI that executes real workflows with human-in-the-loop control",
    briefParagraphs: [
      "Generic chatbots don't move the needle on operational margins. Our engineers build task-specific AI agents that extract PDFs, reconcile purchase orders, qualify inbound quotes, and update your CRM with full audit trails.",
      "Zero training on your corporate data, strict Canadian hosting, and Law 25 PIA documentation included.",
    ],
    pillars: [
      {
        num: "01",
        title: "ERP, CRM & Accounting Integration",
        description:
          "Direct connectors to QuickBooks, Acomba, Dynamics 365, HubSpot, CustomerMates, and SharePoint.",
      },
      {
        num: "02",
        title: "Private Canadian Endpoints",
        description:
          "Data stays inside your dedicated tenant with enterprise zero-retention guarantees.",
      },
      {
        num: "03",
        title: "Human Approval & Audit Logs",
        description:
          "Confidence thresholds and exception routing keep your team in complete control.",
      },
    ],
    metrics: [
      { value: "30 days", label: "First agent in production" },
      { value: "65%+", label: "Manual data entry eliminated" },
      { value: "100%", label: "Private corporate data" },
    ],
    faqs: [
      {
        q: "Do we need clean data before starting?",
        a: "No. Our Forward-Deployed Engineers build ingestion pipelines that handle real-world PDFs, emails, and spreadsheets.",
      },
    ],
    ctaLabel: "Estimate your AI ROI",
    ctaHref: "/en/services/fde",
  },
  "scale-ai-essor-grants": {
    slug: "scale-ai-essor-grants",
    eyebrow: "Non-Dilutive Funding · Quebec & Canada",
    titlePrefix: "Scale AI & ESSOR ",
    titleAccent: "Grants Advisory",
    subtitle:
      "Finance up to 50% to 85% of your AI, supply-chain automation, and digital modernization projects with end-to-end technical grant structuring.",
    metaTitle: "Scale AI & ESSOR Grants | Stigma Technologies",
    metaDescription:
      "Maximize non-dilutive Scale AI and Investissement Québec ESSOR funding for your AI and IT modernization projects.",
    briefEyebrow: "MIP Advantage",
    briefHeading: "Turn government funding into operational velocity",
    briefParagraphs: [
      "Many Quebec SMBs leave hundreds of thousands of dollars on the table because grant applications lack technical architecture depth. Stigma prepares the technical scoping, ROI business case, and milestone deliverables alongside accredited partners.",
    ],
    pillars: [
      {
        num: "01",
        title: "Eligibility & Program Matching",
        description:
          "Identify the optimal mix of Scale AI, Investissement Québec ESSOR, and regional innovation grants.",
      },
      {
        num: "02",
        title: "Technical Dossier Preparation",
        description:
          "Architecture diagrams, KPIs, data governance, and budget schedules built for fast approval.",
      },
      {
        num: "03",
        title: "30-Day FDE Execution",
        description:
          "Once approved, our same engineering team delivers the project on time and on budget.",
      },
    ],
    metrics: [
      { value: "Up to 85%", label: "Eligible project coverage" },
      { value: "5 days", label: "Eligibility pre-screening" },
      { value: "Turnkey", label: "Technical + delivery team" },
    ],
    faqs: [
      {
        q: "What company sizes qualify for Scale AI or ESSOR?",
        a: "Quebec-incorporated SMBs and mid-market firms across manufacturing, logistics, distribution, and services regularly qualify.",
      },
    ],
    ctaLabel: "Check your grant eligibility",
    ctaHref: "/en/contact",
  },
};

export const EN_INDUSTRIES: Record<string, EnServiceDetail> = {
  "financial-services-fintech": {
    slug: "financial-services-fintech",
    eyebrow: "Industry Expertise · Finance & FinTech",
    titlePrefix: "IT, Cyber & Law 25 for ",
    titleAccent: "Financial Services & FinTech",
    subtitle:
      "Meet AMF, OSFI, and Quebec Law 25 expectations with Zero-Trust endpoint security, encrypted client portals, and 24/7 SOC monitoring.",
    metaTitle: "IT & Cybersecurity for Financial Services | Stigma Technologies",
    metaDescription:
      "Managed IT, Law 25 compliance, and Zero-Trust cybersecurity for financial advisors, wealth managers, and FinTech firms in Quebec.",
    briefEyebrow: "High-Trust Sector",
    briefHeading: "Protect sensitive financial data and client trust",
    briefParagraphs: [
      "Financial firms face relentless phishing and wire-fraud attempts alongside strict regulatory audits. We deploy Proofpoint BEC protection, Intune device encryption, and documented CAI incident registers.",
    ],
    pillars: [
      {
        num: "01",
        title: "Law 25 & AMF Audit Readiness",
        description:
          "Full data mapping, Privacy Officer governance, and encrypted document exchange.",
      },
      {
        num: "02",
        title: "Anti-BEC & Wire Fraud Defense",
        description:
          "Proofpoint impersonation rules, DMARC enforcement, and staff phishing simulations.",
      },
      {
        num: "03",
        title: "24/7 SentinelOne SOC",
        description:
          "Immediate isolation of compromised laptops or suspicious Microsoft 365 sign-ins.",
      },
    ],
    metrics: [
      { value: "92/100", label: "Average client Law 25 score" },
      { value: "100%", label: "BitLocker & MFA coverage" },
      { value: "0", label: "Uninsured cyber gaps" },
    ],
    faqs: [
      {
        q: "Can you help us pass institutional client security questionnaires?",
        a: "Yes, we provide standardized security posture documentation and SOC evidence packages.",
      },
    ],
    ctaLabel: "Book a financial IT review",
    ctaHref: "/en/schedule",
  },
  "insurance-legal": {
    slug: "insurance-legal",
    eyebrow: "Industry Expertise · Insurance & Legal",
    titlePrefix: "Confidentiality & IT for ",
    titleAccent: "Insurance & Law Firms",
    subtitle:
      "Safeguard solicitor-client privilege and policyholder records with sovereign Canadian cloud, immutable backups, and Human Risk Management.",
    metaTitle: "IT & Law 25 for Insurance & Law Firms | Stigma Technologies",
    metaDescription:
      "Secure IT management, Law 25 compliance, and human risk reduction for law firms and insurance brokerages in Quebec.",
    briefEyebrow: "Privilege & Confidentiality",
    briefHeading: "Zero tolerance for data leaks or downtime",
    briefParagraphs: [
      "Lawyers, notaries, and insurance brokers handle highly sensitive personal and medical records every day. Stigma secures DMS platforms, email, and mobile devices without slowing down billable hours.",
    ],
    pillars: [
      {
        num: "01",
        title: "Role-Based Matter Access",
        description:
          "Strict SharePoint and DMS permissions protecting confidential client files.",
      },
      {
        num: "02",
        title: "Human Risk Management (HRM)",
        description:
          "Phishing simulations and dark web credential monitoring tailored to legal and brokerage staff.",
      },
      {
        num: "03",
        title: "Canadian Sovereign Backups",
        description:
          "Immutable Veeam backups stored strictly in Canada for rapid recovery.",
      },
    ],
    metrics: [
      { value: "-85%", label: "Phishing click rate in 6 mos" },
      { value: "< 15 min", label: "Support response SLA" },
      { value: "100%", label: "Canadian data residency" },
    ],
    faqs: [
      {
        q: "Do you support legal practice management software?",
        a: "Yes, we support JurisÉvolution, Clio, PC Law, and Microsoft 365 legal workflows.",
      },
    ],
    ctaLabel: "Discuss legal IT security",
    ctaHref: "/en/contact",
  },
  "distribution-logistics": {
    slug: "distribution-logistics",
    eyebrow: "Industry Expertise · Distribution & Logistics",
    titlePrefix: "24/7 Uptime & AI for ",
    titleAccent: "Distribution & Logistics",
    subtitle:
      "Keep warehouses, ERPs, and RF scanners online around the clock while automating purchase orders and dispatch with Scale AI-eligible AI agents.",
    metaTitle: "IT & AI Automation for Distribution & Logistics | Stigma Technologies",
    metaDescription:
      "Resilient warehouse Wi-Fi, ERP continuity, and AI order automation for distribution and logistics companies in Quebec.",
    briefEyebrow: "Supply-Chain Velocity",
    briefHeading: "Every minute of warehouse downtime costs thousands",
    briefParagraphs: [
      "Distribution centers rely on uninterrupted Wi-Fi, ERP connectivity, and fast order processing. We combine redundant networking with FDE AI agents that eliminate manual order entry and invoice matching.",
    ],
    pillars: [
      {
        num: "01",
        title: "Warehouse Wi-Fi & Dual-WAN",
        description:
          "High-density industrial Wi-Fi and automatic LTE/5G failover for uninterrupted shipping.",
      },
      {
        num: "02",
        title: "AI Order & Invoice Automation",
        description:
          "Extract supplier PDFs and customer POs straight into your ERP in seconds.",
      },
      {
        num: "03",
        title: "Scale AI Grant Structuring",
        description:
          "Tap into supply-chain AI funding covering up to 50–85% of eligible projects.",
      },
    ],
    metrics: [
      { value: "99.99%", label: "Warehouse connectivity" },
      { value: "30 days", label: "AI PO agent in production" },
      { value: "0 hrs", label: "ERP ransomware downtime" },
    ],
    faqs: [
      {
        q: "Are distribution AI projects eligible for Scale AI?",
        a: "Yes. Supply-chain forecasting, routing, and order automation are core Scale AI focus areas.",
      },
    ],
    ctaLabel: "Estimate your warehouse AI ROI",
    ctaHref: "/en/services/fde",
  },
  "professional-services": {
    slug: "professional-services",
    eyebrow: "Industry Expertise · Consulting, Engineering & Accounting",
    titlePrefix: "Modern Cloud & AI for ",
    titleAccent: "Professional Services",
    subtitle:
      "Empower hybrid consultants, CPAs, and engineering teams with seamless Microsoft 365 collaboration, Zero-Trust security, and AI knowledge retrieval.",
    metaTitle: "IT & AI for Professional Services | Stigma Technologies",
    metaDescription:
      "Managed IT, Microsoft 365 governance, and private AI assistants for consulting, accounting, and engineering firms.",
    briefEyebrow: "Hybrid Productivity",
    briefHeading: "Secure anywhere-work without friction",
    briefParagraphs: [
      "Your team bills by expertise, not IT troubleshooting. We automate laptop onboarding via Intune, secure client data under Law 25, and deploy private AI assistants that search decades of proposals and deliverables safely.",
    ],
    pillars: [
      {
        num: "01",
        title: "Zero-Touch Laptop Onboarding",
        description:
          "Ship ready-to-work Windows or Mac laptops directly to hybrid hires.",
      },
      {
        num: "02",
        title: "Private AI Knowledge Agents",
        description:
          "Search internal SharePoint proposals, SOPs, and tax memos without data leakage.",
      },
      {
        num: "03",
        title: "Predictable Per-User Pricing",
        description:
          "Scale headcount up or down with transparent monthly IT budgeting.",
      },
    ],
    metrics: [
      { value: "< 15 min", label: "Helpdesk response time" },
      { value: "100%", label: "Hybrid endpoint encryption" },
      { value: "5+ hrs", label: "Saved per consultant weekly" },
    ],
    faqs: [
      {
        q: "Can our private AI agent respect SharePoint folder permissions?",
        a: "Yes. Users only retrieve documents they are already authorized to view.",
      },
    ],
    ctaLabel: "Book a 30-min consultation",
    ctaHref: "/en/schedule",
  },
  "manufacturing-retail": {
    slug: "manufacturing-retail",
    eyebrow: "Industry Expertise · Manufacturing & Retail",
    titlePrefix: "OT/IT Security & Continuity for ",
    titleAccent: "Manufacturing & Retail",
    subtitle:
      "Isolate plant-floor machinery from ransomware, protect multi-site ERPs with immutable Veeam backups, and automate quoting with FDE AI.",
    metaTitle: "IT & Cybersecurity for Manufacturing | Stigma Technologies",
    metaDescription:
      "OT/IT segmentation, immutable Veeam backups, and AI automation for Quebec manufacturers and multi-site retailers.",
    briefEyebrow: "Zero Production Stops",
    briefHeading: "Protect your plants, ERP, and supply chain 24/7",
    briefParagraphs: [
      "A single ransomware attack can halt 3 plants simultaneously. Stigma segments OT/CNC networks from corporate IT, enforces 24/7 SentinelOne EDR, and guarantees sub-15-minute ERP recovery with immutable Canadian backups.",
    ],
    pillars: [
      {
        num: "01",
        title: "IT / OT Network Segmentation",
        description:
          "Protect PLCs, CNCs, and shop-floor terminals from lateral cyber threats.",
      },
      {
        num: "02",
        title: "Immutable Veeam 3-2-1-1-0",
        description:
          "Weekly automated restore verification so your ERP recovers in under 15 minutes.",
      },
      {
        num: "03",
        title: "ESSOR & Scale AI Automation",
        description:
          "Automate BOM quoting, supplier RFQs, and quality logs with grant co-funding.",
      },
    ],
    metrics: [
      { value: "< 15 min", label: "Verified ERP recovery (RTO)" },
      { value: "0 hrs", label: "Unplanned downtime target" },
      { value: "Up to 85%", label: "Grant-eligible automation" },
    ],
    faqs: [
      {
        q: "Can you support multiple plants across Quebec?",
        a: "Yes. We manage multi-site SD-WAN, firewalls, servers, and local workstations under one unified SLA.",
      },
    ],
    ctaLabel: "Protect your manufacturing sites",
    ctaHref: "/en/schedule",
  },
};
