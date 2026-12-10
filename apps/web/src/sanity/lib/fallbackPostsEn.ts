import type { BlogPostDetail, BlogPostSummary } from "./queries";

export const FALLBACK_BLOG_POSTS_EN: BlogPostSummary[] = [
  {
    _id: "fallback-en-1",
    title: "Deploying Autonomous AI Agents in SMBs: The 2026 Operational Playbook",
    slug: "deploying-autonomous-ai-agents-smb-2026",
    href: "/en/blog/deploying-autonomous-ai-agents-smb-2026",
    featured: true,
    publishedAt: "2026-11-10T12:00:00Z",
    readTime: "8 min read",
    excerpt:
      "Plan your first AI agent deployment with a clear framework: high-ROI use cases, corporate data security, measurable KPIs, and Scale AI / ESSOR grant funding.",
    categoryTitle: "AI Agents & Automation",
    filterKey: "webflow",
    coverUrl: "/assets/img/covers/b2b-landing-page-test-brief.jpg",
    coverAlt: "Deploying autonomous AI agents in SMBs",
    applyBlueDither: false,
    source: "fallback",
  },
  {
    _id: "fallback-en-2",
    title: "Law 25, PIPEDA & GDPR Compliance: Cross-Industry Lessons from Quebec",
    slug: "law-25-pipeda-gdpr-compliance-lessons",
    href: "/en/blog/law-25-pipeda-gdpr-compliance-lessons",
    publishedAt: "2026-11-03T12:00:00Z",
    readTime: "7 min read",
    excerpt:
      "See how finance, legal, healthcare, and manufacturing teams structured personal data governance and incident registers without slowing down daily operations.",
    categoryTitle: "Governance & Law 25",
    filterKey: "strategy",
    coverUrl: "/assets/img/covers/ab-testing-case-studies-by-industry.jpg",
    coverAlt: "Law 25, PIPEDA and GDPR compliance by industry",
    applyBlueDither: false,
    source: "fallback",
  },
  {
    _id: "fallback-en-3",
    title: "Executive IT Scorecard: The Key Metrics to Track MSP SLA Performance",
    slug: "executive-it-scorecard-msp-sla-metrics",
    href: "/en/blog/executive-it-scorecard-msp-sla-metrics",
    publishedAt: "2026-10-27T12:00:00Z",
    readTime: "6 min read",
    excerpt:
      "Build a monthly IT report leadership actually reads: 99.9% uptime, mean time to resolution, cyber posture score, and 12-month budget forecasting.",
    categoryTitle: "IT Performance",
    filterKey: "cro",
    coverUrl: "/assets/img/covers/b2b-website-reporting-template.jpg",
    coverAlt: "Executive IT scorecard and SLA reporting",
    applyBlueDither: false,
    source: "fallback",
  },
  {
    _id: "fallback-en-4",
    title: "Scale AI & ESSOR Grants: Financing Up to 85% of Your AI & IT Projects",
    slug: "scale-ai-essor-grants-financing-ai-projects",
    href: "/en/blog/scale-ai-essor-grants-financing-ai-projects",
    publishedAt: "2026-10-18T12:00:00Z",
    readTime: "9 min read",
    excerpt:
      "Eligibility criteria, required deliverables, and how Stigma's Forward-Deployed Engineers structure technical applications to maximize non-dilutive funding.",
    categoryTitle: "AI Grants & Funding",
    filterKey: "design",
    coverUrl: "/assets/img/covers/5-trust-signals-every-b2b-homepage-needs.jpg",
    coverAlt: "Scale AI and ESSOR grant financing for Quebec businesses",
    applyBlueDither: false,
    source: "fallback",
  },
  {
    _id: "fallback-en-5",
    title: "Zero-Trust Security & Human Risk Management: Closing the #1 Breach Vector",
    slug: "zero-trust-human-risk-management-smbs",
    href: "/en/blog/zero-trust-human-risk-management-smbs",
    publishedAt: "2026-10-08T12:00:00Z",
    readTime: "7 min read",
    excerpt:
      "Why phishing simulations, continuous dark web monitoring, and Microsoft Entra ID conditional access reduce cyber insurance premiums and breach risk.",
    categoryTitle: "Cybersecurity",
    filterKey: "strategy",
    coverUrl: "/assets/img/covers/ai-citation-tracking-tools.jpg",
    coverAlt: "Zero-Trust security and human risk management",
    applyBlueDither: false,
    source: "fallback",
  },
];

export function getFallbackEnDetail(slug: string): BlogPostDetail | null {
  const summary = FALLBACK_BLOG_POSTS_EN.find((p) => p.slug === slug);
  if (!summary) return null;

  return {
    ...summary,
    authorName: "Stigma Technologies Team",
    authorRole: "MIP Experts · Cybersecurity & AI",
    showToc: true,
    keyTakeaways: [
      "Start with a measurable 30-day operational objective rather than an open-ended consulting phase.",
      "Enforce Zero-Trust identity (MFA + Entra ID) and Canadian data residency from day one.",
      "Combine Scale AI or Investissement Québec ESSOR programs to reduce net project cost by 50% to 85%.",
    ],
    faq: [
      {
        question: "How fast can Stigma Technologies deploy a production workflow?",
        answer:
          "Under our Forward-Deployed Engineer (FDE) model, an operational audit takes 5 business days and the first production workflow ships within 30 days.",
      },
      {
        question: "Are corporate data and AI prompts kept in Canada?",
        answer:
          "Yes. Every Microsoft 365, Azure, Veeam, and private AI deployment is configured with Canadian data residency and zero model training on your corporate data.",
      },
    ],
    cta: {
      kicker: "Ready to execute?",
      title: "Book a 30-minute architecture & ROI review",
      description:
        "Speak directly with a Stigma Technologies senior architect to assess your IT posture, Law 25 readiness, or AI automation eligibility.",
      primaryLabel: "Book an appointment",
      primaryHref: "/en/schedule",
      secondaryLabel: "Try Law 25 diagnostic",
      secondaryHref: "/en/law-25-diagnostic",
    },
  };
}
