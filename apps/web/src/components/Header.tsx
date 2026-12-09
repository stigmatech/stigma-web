"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none pt-4 md:pt-8 px-4 md:px-8">
      <div className="max-w-[1336px] mx-auto flex items-start justify-between gap-4">
        {/* Nav bar pill / card */}
        <div
          className={`pointer-events-auto bg-white rounded-xl shadow-[inset_0_0_0_1px_rgba(32,29,29,0.09),0_12px_34px_rgba(0,0,0,0.14)] overflow-hidden transition-all duration-500 ease-out w-full ${
            isOpen ? "max-w-full" : "max-w-[792px]"
          }`}
        >
          <div className="flex items-center justify-between h-16 px-5 relative">
            <Link
              href="/"
              className="flex items-center h-full"
              aria-label="Stigma Technologies home"
            >
              <Image
                src="/assets/img/logo.svg"
                alt="Stigma Technologies"
                width={169}
                height={42}
                priority
                className="h-7 w-auto"
              />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2.5 h-10 px-2 text-[#201d1d] hover:text-[#0004f6] transition-colors"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              <span className="relative w-7 h-4 block">
                <span
                  className={`absolute left-0 w-7 h-[2px] bg-[#131313] top-1/2 transition-transform duration-300 ${
                    isOpen ? "rotate-45" : "-translate-y-1.5"
                  }`}
                />
                <span
                  className={`absolute left-0 w-7 h-[2px] bg-[#131313] top-1/2 transition-transform duration-300 ${
                    isOpen ? "-rotate-45" : "translate-y-1.5"
                  }`}
                />
              </span>
              <span className="font-['PP_Frama'] font-medium text-sm">
                {isOpen ? "Fermer" : "Menu"}
              </span>
            </button>
          </div>

          {/* Panel déroulant quand le menu est ouvert */}
          {isOpen && (
            <div className="px-6 pb-6 pt-2 border-t border-black/10">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4">
                <div>
                  <p className="font-['PP_Frama'] font-medium text-xs uppercase tracking-wider text-black/50 mb-3">
                    Navigation
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/"
                        onClick={() => setIsOpen(false)}
                        className="font-['PP_Frama'] text-lg font-medium hover:text-[#0004f6] transition-colors"
                      >
                        Accueil
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/a-propos"
                        onClick={() => setIsOpen(false)}
                        className="font-['PP_Frama'] text-lg font-medium hover:text-[#0004f6] transition-colors"
                      >
                        À propos
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/methode"
                        onClick={() => setIsOpen(false)}
                        className="font-['PP_Frama'] text-lg font-medium hover:text-[#0004f6] transition-colors"
                      >
                        Notre méthode
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/etudes-de-cas"
                        onClick={() => setIsOpen(false)}
                        className="font-['PP_Frama'] text-lg font-medium hover:text-[#0004f6] transition-colors"
                      >
                        Études de cas
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/blog"
                        onClick={() => setIsOpen(false)}
                        className="font-['PP_Frama'] text-lg font-medium hover:text-[#0004f6] transition-colors"
                      >
                        Blog
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="md:col-span-2">
                  <p className="font-['PP_Frama'] font-medium text-xs uppercase tracking-wider text-black/50 mb-3">
                    Services
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="p-3 rounded-lg hover:bg-black/5 transition-colors">
                      <p className="font-medium text-[#0004f6]">
                        Webflow Enterprise
                      </p>
                      <p className="text-xs text-black/60">
                        Développement Webflow haute performance.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg hover:bg-black/5 transition-colors">
                      <p className="font-medium text-[#0004f6]">AEO Agency</p>
                      <p className="text-xs text-black/60">
                        Optimisation pour les moteurs IA & citations.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg hover:bg-black/5 transition-colors">
                      <p className="font-medium text-[#0004f6]">
                        SEO Technique & Core Web Vitals
                      </p>
                      <p className="text-xs text-black/60">
                        Résolution des freins de performance et indexation.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg hover:bg-black/5 transition-colors">
                      <p className="font-medium text-[#0004f6]">
                        Conversion & CRO
                      </p>
                      <p className="text-xs text-black/60">
                        Optimisation de formulaires et taux de conversion B2B.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-4 bg-[#f2f2f2] rounded-lg">
                  <div>
                    <p className="font-['PP_Frama'] font-medium text-sm text-[#201d1d] mb-2">
                      Prêt à accélérer vos résultats web ?
                    </p>
                    <p className="text-xs text-black/60 mb-4">
                      Échangeons sur vos priorités actuelles.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="btn btn--white w-full"
                  >
                    <span className="btn__label">Prendre contact</span>
                    <span className="btn__arrow">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        className="w-4 h-4"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M8 7h9v9" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* CTA Contact Button */}
        <Link
          href="/contact"
          className="hidden md:inline-flex btn pointer-events-auto shrink-0 shadow-lg"
        >
          <span className="btn__label">Get in touch</span>
          <span className="btn__arrow">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="w-4 h-4"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </span>
        </Link>
      </div>
    </header>
  );
}
