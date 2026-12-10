"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import {
  getAlternateLanguagePath,
  getLangFromPathname,
} from "@/lib/i18n-routes";

export default function LanguageSwitch() {
  const pathname = usePathname() || "/";
  const [navTopEl, setNavTopEl] = useState<HTMLElement | null>(null);

  const isStudio = pathname.startsWith("/studio");
  const currentLang = getLangFromPathname(pathname);
  const { href: alternateHref } = getAlternateLanguagePath(pathname);

  useEffect(() => {
    if (isStudio) {
      setNavTopEl(null);
      return;
    }

    const findNavTop = () => {
      const el = document.querySelector<HTMLElement>(".nav__top");
      setNavTopEl(el);
    };

    findNavTop();
    const timer = window.setTimeout(findNavTop, 120);
    return () => window.clearTimeout(timer);
  }, [pathname, isStudio]);

  if (isStudio) return null;

  const pill = (
    <nav
      className="stigma-lang-switch"
      aria-label={
        currentLang === "en" ? "Language switcher" : "Sélecteur de langue"
      }
    >
      <a
        href={currentLang === "fr" ? pathname : alternateHref}
        className={`stigma-lang-switch__btn${
          currentLang === "fr" ? " is-active" : ""
        }`}
        aria-current={currentLang === "fr" ? "true" : undefined}
        hrefLang="fr-CA"
      >
        FR
      </a>
      <span className="stigma-lang-switch__sep" aria-hidden="true">
        /
      </span>
      <a
        href={currentLang === "en" ? pathname : alternateHref}
        className={`stigma-lang-switch__btn${
          currentLang === "en" ? " is-active" : ""
        }`}
        aria-current={currentLang === "en" ? "true" : undefined}
        hrefLang="en-CA"
      >
        EN
      </a>
    </nav>
  );

  if (navTopEl) {
    const toggle = navTopEl.querySelector(".nav__toggle");
    if (toggle && navTopEl.contains(toggle)) {
      return createPortal(pill, navTopEl);
    }
  }

  return <div className="stigma-lang-fallback">{pill}</div>;
}
