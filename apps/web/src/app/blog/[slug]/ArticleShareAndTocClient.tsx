"use client";

import { useEffect, useState } from "react";

interface TocItem {
  id: string;
  text: string;
  depth: string;
}

export function ArticleShareButtons({
  url,
  title,
  lang = "fr",
}: {
  url: string;
  title: string;
  lang?: "fr" | "en";
}) {
  const isEn = lang === "en";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="post__share">
      <span className="post__share-label">{isEn ? "Share" : "Partager"}</span>
      <div className="post__share-icons">
        <button
          type="button"
          data-copy-link=""
          data-copied={copied ? "true" : undefined}
          onClick={handleCopy}
          aria-label={
            isEn ? "Copy link to this article" : "Copier le lien de cet article"
          }
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <span className="post__copied" aria-hidden="true">
            {isEn ? "Copied!" : "Copié !"}
          </span>
        </button>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isEn ? "Share on LinkedIn" : "Partager sur LinkedIn"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.4 8.1h4.2V23H.4V8.1Zm7.1 0h4.02v2.03h.06c.56-1.06 1.93-2.18 3.97-2.18 4.25 0 5.03 2.8 5.03 6.43V23h-4.19v-7.28c0-1.74-.03-3.97-2.42-3.97-2.42 0-2.79 1.89-2.79 3.84V23H7.5V8.1Z" />
          </svg>
        </a>
        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isEn ? "Share on X" : "Partager sur X"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.24 2.25h3.31l-7.23 8.26L22.83 21.75h-6.66l-5.22-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export function ArticleToc({
  items,
  lang = "fr",
}: {
  items: TocItem[];
  lang?: "fr" | "en";
}) {
  const isEn = lang === "en";
  const [activeId, setActiveId] = useState<string>(items[0]?.id || "");

  useEffect(() => {
    if (items.length === 0) return;
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0]!.target.id);
        }
      },
      { rootMargin: "-110px 0px -65% 0px", threshold: 0.1 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <div className="post__rail-sticky" data-lenis-prevent="">
      <nav
        className="post__toc"
        aria-label={isEn ? "In this article" : "Dans cet article"}
      >
        <span className="post__toc-label">
          {isEn ? "In this article" : "Dans cet article"}
        </span>
        <div className="toc-list">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="toc-link"
              data-toc-depth={item.depth}
              data-toc-status={activeId === item.id ? "active" : undefined}
              onClick={() => setActiveId(item.id)}
            >
              <span>{item.text}</span>
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
