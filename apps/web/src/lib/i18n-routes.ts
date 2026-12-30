export type SiteLang = "fr" | "en";

export const FR_TO_EN_EXACT: Record<string, string> = {
  "/": "/en",
  "/a-propos": "/en/about",
  "/about": "/en/about",
  "/methode": "/en/method",
  "/modele-mip": "/en/managed-intelligence-provider",
  "/how-we-work": "/en/method",
  "/contact": "/en/contact",
  "/soumission": "/en/quote",
  "/get-in-touch": "/en/contact",
  "/rendez-vous": "/en/schedule",
  "/schedule": "/en/schedule",
  "/etudes-de-cas": "/en/case-studies",
  "/case-studies": "/en/case-studies",
  "/blog": "/en/blog",
  "/ressources": "/en/resources",
  "/resources": "/en/resources",
  "/diagnostic-loi-25": "/en/law-25-diagnostic",
  "/ressources/auto-evaluation-loi-25": "/en/law-25-diagnostic",
  "/ressources/grille-modernisation-cloud": "/en/resources",
  "/ressources/preparation-donnees-ia": "/en/resources",
  "/ressources/comparatif-msp-mssp-mip": "/en/resources/msp-vs-mssp-vs-mip",
  "/confidentialite": "/en/privacy",
  "/privacy": "/en/privacy",
  "/temoins": "/en/cookies",
  "/cookies": "/en/cookies",
  "/plan-du-site": "/en/sitemap",

  // Services
  "/services/informatique-geree": "/en/services/managed-it",
  "/services/soutien-ti-24-7": "/en/services/24-7-it-support",
  "/services/migration-cloud-microsoft-365": "/en/services/cloud-migration-microsoft-365",
  "/services/sauvegardes-continuite": "/en/services/backup-continuity",
  "/services/reseautique-securisee": "/en/services/secure-networking",
  "/services/cybersecurite-zero-trust": "/en/services/zero-trust-cybersecurity",
  "/services/human-risk-management": "/en/services/human-risk-management",
  "/services/conformite-loi-25": "/en/services/law-25-compliance",
  "/services/securite-courriel-proofpoint": "/en/services/email-security-proofpoint",
  "/services/surveillance-soc-dark-web": "/en/services/soc-dark-web-monitoring",
  "/services/audit-maturite-cyber-ia": "/en/services/cyber-ai-maturity-index",
  "/services/fde": "/en/services/fde",
  "/services/agents-ia": "/en/services/ai-agents",
  "/services/subventions-scale-ai-essor": "/en/services/scale-ai-essor-grants",

  // Secteurs
  "/secteurs/services-financiers-fintech": "/en/industries/financial-services-fintech",
  "/secteurs/assurances-juridique": "/en/industries/insurance-legal",
  "/secteurs/distribution-logistique": "/en/industries/distribution-logistics",
  "/secteurs/services-professionnels": "/en/industries/professional-services",
  "/secteurs/manufacturier-commerce": "/en/industries/manufacturing-commerce",
};

const EN_TO_FR_EXACT: Record<string, string> = {
  "/en": "/",
  "/en/about": "/a-propos",
  "/en/method": "/methode",
  "/en/managed-intelligence-provider": "/modele-mip",
  "/en/contact": "/contact",
  "/en/quote": "/soumission",
  "/en/schedule": "/rendez-vous",
  "/en/case-studies": "/etudes-de-cas",
  "/en/blog": "/blog",
  "/en/resources": "/ressources",
  "/en/resources/msp-vs-mssp-vs-mip": "/ressources/comparatif-msp-mssp-mip",
  "/en/law-25-diagnostic": "/diagnostic-loi-25",
  "/en/privacy": "/confidentialite",
  "/en/cookies": "/temoins",
  "/en/sitemap": "/plan-du-site",

  // Services
  "/en/services/managed-it": "/services/informatique-geree",
  "/en/services/24-7-it-support": "/services/soutien-ti-24-7",
  "/en/services/cloud-migration-microsoft-365": "/services/migration-cloud-microsoft-365",
  "/en/services/backup-continuity": "/services/sauvegardes-continuite",
  "/en/services/secure-networking": "/services/reseautique-securisee",
  "/en/services/zero-trust-cybersecurity": "/services/cybersecurite-zero-trust",
  "/en/services/human-risk-management": "/services/human-risk-management",
  "/en/services/law-25-compliance": "/services/conformite-loi-25",
  "/en/services/email-security-proofpoint": "/services/securite-courriel-proofpoint",
  "/en/services/soc-dark-web-monitoring": "/services/surveillance-soc-dark-web",
  "/en/services/cyber-ai-maturity-index": "/services/audit-maturite-cyber-ia",
  "/en/services/fde": "/services/fde",
  "/en/services/ai-agents": "/services/agents-ia",
  "/en/services/scale-ai-essor-grants": "/services/subventions-scale-ai-essor",

  // Industries
  "/en/industries/financial-services-fintech": "/secteurs/services-financiers-fintech",
  "/en/industries/insurance-legal": "/secteurs/assurances-juridique",
  "/en/industries/distribution-logistics": "/secteurs/distribution-logistique",
  "/en/industries/professional-services": "/secteurs/services-professionnels",
  "/en/industries/manufacturing-commerce": "/secteurs/manufacturier-commerce",
};

export function getLangFromPathname(pathname: string | null | undefined): SiteLang {
  if (!pathname) return "fr";
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

export function getAlternateLanguagePath(pathname: string): {
  targetLang: SiteLang;
  href: string;
} {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const currentLang = getLangFromPathname(clean);

  if (currentLang === "fr") {
    if (FR_TO_EN_EXACT[clean]) {
      return { targetLang: "en", href: FR_TO_EN_EXACT[clean] };
    }
    if (clean.startsWith("/blog/")) {
      return { targetLang: "en", href: "/en/blog" };
    }
    if (clean.startsWith("/etudes-de-cas/")) {
      return { targetLang: "en", href: "/en/case-studies" };
    }
    return { targetLang: "en", href: "/en" };
  }

  if (EN_TO_FR_EXACT[clean]) {
    return { targetLang: "fr", href: EN_TO_FR_EXACT[clean] };
  }
  if (clean.startsWith("/en/blog/")) {
    return { targetLang: "fr", href: "/blog" };
  }
  if (clean.startsWith("/en/case-studies/")) {
    return { targetLang: "fr", href: "/etudes-de-cas" };
  }
  return { targetLang: "fr", href: "/" };
}
