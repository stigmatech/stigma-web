import type { Metadata } from "next";
import BlogIndexClient from "@/app/blog/BlogIndexClient";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import { getAllBlogPosts } from "@/sanity/lib/fetchPosts";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "IT, Cybersecurity, Law 25 & AI Blog | Stigma Technologies",
  description:
    "Operational playbooks, Law 25 compliance guides, AI agent architecture, and Scale AI / ESSOR grant insights for Quebec and Canadian SMBs.",
  alternates: {
    canonical: "https://stigmatech.ca/en/blog",
    languages: {
      "fr-CA": "https://stigmatech.ca/blog",
      "en-CA": "https://stigmatech.ca/en/blog",
    },
  },
  openGraph: {
    title: "Blog | Stigma Technologies",
    description:
      "Practical insights on Managed IT, Zero-Trust security, Law 25, and applied AI.",
    url: "https://stigmatech.ca/en/blog",
    locale: "en_CA",
    type: "website",
  },
};

export default async function BlogEnPage() {
  const { posts } = await getAllBlogPosts("en");

  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/blog.css" />
      <HeaderEn activePath="/en/blog" />

      <main id="main">
        <section className="blog-hero">
          <div className="container blog-hero__inner">
            <span className="label">Stigma Journal</span>
            <h1>
              IT, Cybersecurity &amp; Applied AI <span>Insights</span>.
            </h1>
            <p className="blog-hero__sub">
              Field notes, Law 25 checklists, and architecture playbooks from
              our Montreal Managed Intelligence engineers.
            </p>
          </div>
        </section>

        <BlogIndexClient posts={posts} lang="en" />
      </main>

      <FooterEn />
    </>
  );
}
