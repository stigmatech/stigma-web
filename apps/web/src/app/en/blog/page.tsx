import type { Metadata } from "next";
import BlogIndexClient from "@/app/blog/BlogIndexClient";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import { getAllBlogPosts } from "@/sanity/lib/fetchPosts";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "IT Strategy & Blog | Stigma Technologies",
  description:
    "Analysis, practical guides, and insights on managed IT services, Zero-Trust cybersecurity, Quebec Law 25 compliance, and AI agent deployment.",
  alternates: {
    canonical: "https://stigmatech.ca/en/blog",
    languages: {
      "fr-CA": "https://stigmatech.ca/blog",
      "en-CA": "https://stigmatech.ca/en/blog",
    },
  },
  openGraph: {
    title: "IT Strategy & Blog | Stigma Technologies",
    description:
      "Analysis, practical guides, and insights on managed IT services, Zero-Trust cybersecurity, Quebec Law 25 compliance, and AI agent deployment.",
    url: "https://stigmatech.ca/en/blog",
    locale: "en_CA",
    type: "website",
  },
};

export default async function BlogEnPage() {
  const { posts } = await getAllBlogPosts("en");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"CollectionPage\", \"name\": \"Blog — Stigma Technologies\", \"url\": \"https://stigmatech.ca/en/blog\", \"inLanguage\": \"en-CA\"}, {\"@type\": \"BreadcrumbList\", \"inLanguage\": \"en-CA\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Blog\", \"item\": \"https://stigmatech.ca/en/blog\"}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/blog.css" />
      <HeaderEn activePath="/en/blog" />

      <main id="main">
        <header className="bloghead">
          <div className="hero__grain" aria-hidden="true" />
          <div className="container bloghead__inner">
            <span className="label">IT Strategy &amp; Blog</span>
            <h1 className="bloghead__title">
              Insights, Cybersecurity &amp; AI Agents<span>.</span>
            </h1>
            <p className="bloghead__sub">
              Practical guides, cloud architecture field notes, Law 25
              compliance, and concrete strategies to accelerate your operations
              in Quebec.
            </p>
          </div>
        </header>

        <BlogIndexClient posts={posts} lang="en" />
      </main>

      <FooterEn />
    </>
  );
}
