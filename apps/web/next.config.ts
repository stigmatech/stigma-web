import { withConsentManifest } from "@c15t/nextjs/build";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@stigma/ui"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/((?!studio).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value:
              'camera=(), microphone=(self "https://app.voicestack.pro"), geolocation=()',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/web-design-galway",
        destination: "/services/informatique-geree",
        permanent: true,
      },
      {
        source: "/webflow-agency-ireland",
        destination: "/services/informatique-geree",
        permanent: true,
      },
      {
        source: "/webflow-agency",
        destination: "/services/informatique-geree",
        permanent: true,
      },
      {
        source: "/b2b-website-redesign",
        destination: "/services/migration-cloud-microsoft-365",
        permanent: true,
      },
      {
        source: "/saas-website-design",
        destination: "/services/agents-ia",
        permanent: true,
      },
      {
        source: "/sitemap",
        destination: "/plan-du-site",
        permanent: true,
      },
      // Redirections propres des anciennes pages statiques anglaises héritées
      {
        source: "/blog-:slug",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/case-studies-:slug",
        destination: "/etudes-de-cas",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // Pages principales (URLs francophones propres)
      { source: "/a-propos", destination: "/about" },
      { source: "/methode", destination: "/how-we-work" },
      { source: "/contact", destination: "/get-in-touch" },
      { source: "/rendez-vous", destination: "/schedule" },
      { source: "/etudes-de-cas", destination: "/case-studies" },
      { source: "/ressources", destination: "/resources" },
      { source: "/confidentialite", destination: "/privacy" },
      { source: "/temoins", destination: "/cookies" },

      // Services TI, Cybersécurité & IA
      { source: "/services/informatique-geree", destination: "/services-webflow-enterprise" },
      { source: "/services/soutien-ti-24-7", destination: "/services-webflow-support" },
      { source: "/services/migration-cloud-microsoft-365", destination: "/services-wordpress-to-webflow-migration" },
      { source: "/services/sauvegardes-continuite", destination: "/services-astro-agency" },
      { source: "/services/reseautique-securisee", destination: "/b2b-web-design" },
      { source: "/services/cybersecurite-zero-trust", destination: "/services-search-ai-visibility" },
      { source: "/services/conformite-loi-25", destination: "/services-aeo-agency" },
      { source: "/services/securite-courriel-proofpoint", destination: "/services-technical-seo" },
      { source: "/services/surveillance-soc-dark-web", destination: "/answer-engine-optimization" },
      { source: "/services/audit-maturite-cyber-ia", destination: "/ai-visibility-index" },
      { source: "/services/agents-ia", destination: "/services-conversion-rate-optimization" },
      { source: "/services/subventions-scale-ai-essor", destination: "/services-conversion-measurement" },

      // Secteurs d'activité
      { source: "/secteurs/services-financiers-fintech", destination: "/industries-fintech-ai" },
      { source: "/secteurs/assurances-juridique", destination: "/industries-insurance-insurtech" },
      { source: "/secteurs/distribution-logistique", destination: "/industries-crypto-digital-assets" },
      { source: "/secteurs/services-professionnels", destination: "/industries-professional-services" },
      { source: "/secteurs/manufacturier-commerce", destination: "/industries-ecommerce-technology" },

      // Ressources & Outils
      { source: "/diagnostic-loi-25", destination: "/resources-content-scoreability-checker" },
      { source: "/ressources/grille-modernisation-cloud", destination: "/resources-astro-build-checklist" },
      { source: "/ressources/auto-evaluation-loi-25", destination: "/resources-content-scoreability-checker" },
      { source: "/ressources/preparation-donnees-ia", destination: "/resources-how-to-improve-your-readability-score" },

      // Compatibilité liens .html hérités
      {
        source: "/:path*.html",
        destination: "/:path*",
      },
    ];
  },
};

export default withConsentManifest(nextConfig, {
  onBuildError: "runtime",
});
