import { defineConsentConfig } from "@c15t/nextjs";
import { consentI18n } from "./src/lib/consent-i18n";

export default defineConsentConfig({
  backendURL:
    process.env.NEXT_PUBLIC_C15T_BACKEND_URL ||
    "https://stigma-stigmatech.inth.app/",
  options: {
    i18n: consentI18n,
    consentCategories: ["necessary", "measurement", "marketing"],
    legalLinks: {
      privacyPolicy: {
        href: "/confidentialite",
        label: "Politique de confidentialité",
      },
      termsOfService: {
        href: "/temoins",
        label: "Politique de témoins",
      },
    },
  },
});
