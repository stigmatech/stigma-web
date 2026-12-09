import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/sanity/lib/fetchPosts";
import { getAllCaseStudies } from "@/sanity/lib/fetchCaseStudies";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://stigmatech.ca"
).replace(/\/+$/, "");

const CORE_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/a-propos", changeFrequency: "monthly", priority: 0.85 },
  { path: "/methode", changeFrequency: "monthly", priority: 0.85 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  { path: "/rendez-vous", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "daily", priority: 0.9 },
  { path: "/etudes-de-cas", changeFrequency: "weekly", priority: 0.85 },
  { path: "/ressources", changeFrequency: "monthly", priority: 0.8 },
  { path: "/diagnostic-loi-25", changeFrequency: "monthly", priority: 0.9 },
  { path: "/plan-du-site", changeFrequency: "weekly", priority: 0.5 },
  { path: "/confidentialite", changeFrequency: "yearly", priority: 0.3 },
  { path: "/temoins", changeFrequency: "yearly", priority: 0.3 },
];

const SERVICE_ROUTES = [
  "/services/informatique-geree",
  "/services/soutien-ti-24-7",
  "/services/migration-cloud-microsoft-365",
  "/services/sauvegardes-continuite",
  "/services/reseautique-securisee",
  "/services/cybersecurite-zero-trust",
  "/services/human-risk-management",
  "/services/conformite-loi-25",
  "/services/securite-courriel-proofpoint",
  "/services/surveillance-soc-dark-web",
  "/services/audit-maturite-cyber-ia",
  "/services/fde",
  "/services/agents-ia",
  "/services/subventions-scale-ai-essor",
];

const INDUSTRY_ROUTES = [
  "/secteurs/services-financiers-fintech",
  "/secteurs/assurances-juridique",
  "/secteurs/distribution-logistique",
  "/secteurs/services-professionnels",
  "/secteurs/manufacturier-commerce",
];

const RESOURCE_ROUTES = [
  "/ressources/grille-modernisation-cloud",
  "/ressources/auto-evaluation-loi-25",
  "/ressources/preparation-donnees-ia",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of CORE_ROUTES) {
    entries.push({
      url: `${SITE_URL}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  for (const path of SERVICE_ROUTES) {
    entries.push({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const path of INDUSTRY_ROUTES) {
    entries.push({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const path of RESOURCE_ROUTES) {
    entries.push({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Études de cas dynamiques provenant de Sanity CMS (ou repli)
  const caseStudies = await getAllCaseStudies();
  for (const study of caseStudies) {
    const publishedDate = study.publishedAt ? new Date(study.publishedAt) : now;
    entries.push({
      url: `${SITE_URL}/etudes-de-cas/${study.slug}`,
      lastModified: Number.isNaN(publishedDate.getTime()) ? now : publishedDate,
      changeFrequency: "monthly",
      priority: study.featured ? 0.85 : 0.75,
    });
  }

  // Articles dynamiques provenant de Sanity CMS (ou repli)
  const { posts } = await getAllBlogPosts();
  for (const post of posts) {
    const publishedDate = post.publishedAt ? new Date(post.publishedAt) : now;
    entries.push({
      url: `${SITE_URL}${post.href}`,
      lastModified: Number.isNaN(publishedDate.getTime()) ? now : publishedDate,
      changeFrequency: "weekly",
      priority: post.featured ? 0.85 : 0.75,
    });
  }

  return entries;
}
