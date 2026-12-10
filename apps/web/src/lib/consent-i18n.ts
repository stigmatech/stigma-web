import type { ConsentClientOptions } from "@c15t/nextjs";

type I18nOption = NonNullable<ConsentClientOptions["options"]>["i18n"];

export const consentI18n = {
  locale: "fr",
  messages: {
    fr: {
      common: {
        acceptAll: "Tout accepter",
        rejectAll: "Tout refuser",
        customize: "Personnaliser",
        save: "Enregistrer mes choix",
        close: "Fermer",
        acknowledge: "Compris",
      },
      cookieBanner: {
        title: "Témoins et respect de votre vie privée",
        description:
          "Conformément à la Loi 25, à la LPRPDE et au RGPD, nous utilisons des témoins essentiels au fonctionnement du site et, avec votre consentement explicite, des témoins de mesure d’audience et de marketing.",
      },
      consentManagerDialog: {
        title: "Préférences de confidentialité",
        description:
          "Gérez vos préférences de témoins à tout moment. Les témoins essentiels assurent la sécurité du site et la protection anti-spam.",
      },
      consentTypes: {
        necessary: {
          title: "Témoins essentiels",
          description:
            "Nécessaires à la sécurité de session, à la protection anti-bot Cloudflare Turnstile et à la mémorisation de vos choix.",
        },
        measurement: {
          title: "Mesure d’audience",
          description:
            "Statistiques anonymisées permettant d’évaluer la fréquentation et d’améliorer la performance du site.",
        },
        marketing: {
          title: "Marketing & B2B",
          description:
            "Mesure la portée de nos publications professionnelles et campagnes d’information.",
        },
        experience: {
          title: "Expérience",
          description:
            "Fonctionnalités interactives améliorant la navigation et la prise de rendez-vous.",
        },
        functionality: {
          title: "Fonctionnalités",
          description:
            "Outils externes intégrés (ex. prise de rendez-vous en ligne) demandés par l’utilisateur.",
        },
      },
    },
    en: {
      common: {
        acceptAll: "Accept all",
        rejectAll: "Reject all",
        customize: "Customize",
        save: "Save preferences",
        close: "Close",
        acknowledge: "Got it",
      },
      cookieBanner: {
        title: "Cookies & your privacy",
        description:
          "In accordance with Quebec Law 25, PIPEDA, and GDPR, we use essential cookies to operate this site and, only with your explicit consent, optional analytics and marketing cookies.",
      },
      consentManagerDialog: {
        title: "Privacy preferences",
        description:
          "Manage your cookie choices at any time. Essential cookies ensure site security and anti-spam protection.",
      },
      consentTypes: {
        necessary: {
          title: "Essential cookies",
          description:
            "Required for session security, Cloudflare Turnstile anti-bot protection, and saving your privacy choices.",
        },
        measurement: {
          title: "Analytics",
          description:
            "Anonymized statistics to measure traffic and improve site performance.",
        },
        marketing: {
          title: "Marketing & B2B",
          description:
            "Measures the reach of our professional insights and B2B campaigns.",
        },
        experience: {
          title: "Experience",
          description:
            "Interactive features that improve navigation and online scheduling.",
        },
        functionality: {
          title: "Functionality",
          description:
            "User-requested external tools such as online appointment scheduling.",
        },
      },
    },
  },
} satisfies I18nOption;
