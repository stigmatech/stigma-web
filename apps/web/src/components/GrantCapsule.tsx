import "./GrantCapsule.css";

export type GrantCapsuleVariant =
  | "ai"
  | "audit"
  | "cyber"
  | "compliance"
  | "cloud";

interface GrantCapsuleProps {
  lang?: "fr" | "en";
  variant: GrantCapsuleVariant;
}

const COPY: Record<
  GrantCapsuleVariant,
  {
    fr: {
      badge: string;
      title: string;
      text: string;
      programs: string[];
      cta: string;
      href: string;
    };
    en: {
      badge: string;
      title: string;
      text: string;
      programs: string[];
      cta: string;
      href: string;
    };
  }
> = {
  ai: {
    fr: {
      badge: "Subvention disponible · IA",
      title: "Jusqu’à 85 % de votre projet IA couvert par les subventions",
      text: "Nos projets d’agents IA, d’automatisation et d’ingénierie FDE sont admissibles aux programmes gouvernementaux. Stigma vous accompagne dans le cadrage technique et financier du dossier.",
      programs: ["Scale AI", "ESSOR", "PCAN"],
      cta: "Vérifier mon admissibilité",
      href: "/services/subventions-scale-ai-essor",
    },
    en: {
      badge: "Grant Eligible · AI",
      title: "Up to 85% of your AI project covered by government grants",
      text: "Our AI agent, automation, and FDE engineering mandates qualify for Quebec and Canadian funding programs. Stigma helps structure the technical and financial application.",
      programs: ["Scale AI", "ESSOR", "CDAP"],
      cta: "Check my eligibility",
      href: "/en/services/scale-ai-essor-grants",
    },
  },
  audit: {
    fr: {
      badge: "Subvention disponible · Diagnostic",
      title: "Faites financer votre audit de maturité Cyber & IA",
      text: "Un diagnostic structuré et une feuille de route priorisée peuvent être soutenus par les programmes d’accompagnement numérique au Québec et au Canada.",
      programs: ["ESSOR", "PCAN", "Scale AI"],
      cta: "Voir les subventions",
      href: "/services/subventions-scale-ai-essor",
    },
    en: {
      badge: "Grant Eligible · Assessment",
      title: "Offset the cost of your Cyber & AI maturity audit",
      text: "A structured diagnostic and prioritized transformation roadmap may qualify for Quebec and federal digital adoption programs.",
      programs: ["ESSOR", "CDAP", "Scale AI"],
      cta: "Explore grants",
      href: "/en/services/scale-ai-essor-grants",
    },
  },
  cyber: {
    fr: {
      badge: "Subvention disponible · Cybersécurité",
      title: "Réduisez le coût de votre modernisation cybersécurité",
      text: "Les projets de renforcement de posture (Zero-Trust, EDR, protection courriel, sensibilisation) peuvent s’inscrire dans un volet de subvention numérique ou de formation.",
      programs: ["ESSOR", "PCAN"],
      cta: "Découvrir les programmes",
      href: "/services/subventions-scale-ai-essor",
    },
    en: {
      badge: "Grant Eligible · Cybersecurity",
      title: "Reduce the cost of modernizing your cybersecurity posture",
      text: "Security hardening mandates (Zero-Trust, EDR, email protection, staff awareness) can fit within digital modernization or workforce training grants.",
      programs: ["ESSOR", "CDAP"],
      cta: "Explore funding programs",
      href: "/en/services/scale-ai-essor-grants",
    },
  },
  compliance: {
    fr: {
      badge: "Subvention disponible · Gouvernance",
      title: "Un coup de pouce financier pour votre mise en conformité",
      text: "La structuration de votre gouvernance des données, de vos outils de protection et de la formation de vos équipes (Loi 25, risque humain) peut être cofinancée.",
      programs: ["ESSOR", "PCAN"],
      cta: "Voir mon admissibilité",
      href: "/services/subventions-scale-ai-essor",
    },
    en: {
      badge: "Grant Eligible · Governance",
      title: "Financial support available for your compliance roadmap",
      text: "Structuring data governance, technical safeguards, and staff awareness training (Law 25, human risk management) may qualify for co-funding.",
      programs: ["ESSOR", "CDAP"],
      cta: "Check eligibility",
      href: "/en/services/scale-ai-essor-grants",
    },
  },
  cloud: {
    fr: {
      badge: "Subvention disponible · Cloud & TI",
      title: "Modernisez votre infrastructure avec du financement public",
      text: "Les migrations infonuagiques, la résilience des sauvegardes et la sécurisation de vos réseaux font partie des investissements technologiques admissibles pour les PME.",
      programs: ["ESSOR", "PCAN"],
      cta: "Explorer les subventions",
      href: "/services/subventions-scale-ai-essor",
    },
    en: {
      badge: "Grant Eligible · Cloud & IT",
      title: "Modernize your infrastructure with public funding support",
      text: "Cloud migrations, resilient backup architectures, and network modernization are eligible technology investments for qualifying SMBs.",
      programs: ["ESSOR", "CDAP"],
      cta: "Explore grants",
      href: "/en/services/scale-ai-essor-grants",
    },
  },
};

export default function GrantCapsule({
  lang = "fr",
  variant,
}: GrantCapsuleProps) {
  const c = COPY[variant][lang];

  return (
    <section
      className="grant-capsule-band"
      aria-label={c.badge}
    >
      <div className="container">
        <div className="grant-capsule">
          <div className="grant-capsule__body">
            <div className="grant-capsule__meta">
              <span className="grant-capsule__badge">{c.badge}</span>
              <div className="grant-capsule__programs" aria-label={lang === "en" ? "Eligible programs" : "Programmes admissibles"}>
                {c.programs.map((prog) => (
                  <span key={prog} className="grant-capsule__chip">
                    {prog}
                  </span>
                ))}
              </div>
            </div>
            <h2 className="grant-capsule__title">{c.title}</h2>
            <p className="grant-capsule__text">{c.text}</p>
          </div>
          <div className="grant-capsule__action">
            <a className="btn btn--blue" href={c.href}>
              <span className="btn__label">{c.cta}</span>
              <span className="btn__arrow" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
