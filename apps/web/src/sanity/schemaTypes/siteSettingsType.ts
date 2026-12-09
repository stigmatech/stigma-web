import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Paramètres globaux & Bannière",
  type: "document",
  fields: [
    defineField({
      name: "announcementEnabled",
      title: "Activer la bannière d’annonce en haut du site",
      type: "boolean",
      initialValue: false,
      description:
        "Affiche un bandeau discret tout en haut du site (ex. subvention Scale AI, alerte cyber, nouvel outil Loi 25).",
    }),
    defineField({
      name: "announcementBadge",
      title: "Badge de la bannière (court)",
      type: "string",
      initialValue: "Nouveau",
      description: "Ex. : Nouveau, Loi 25, Subvention, Alerte Cyber",
    }),
    defineField({
      name: "announcementText",
      title: "Texte de la bannière",
      type: "string",
      description: "Restez concis (max 110 caractères).",
      validation: (rule) => rule.max(140),
    }),
    defineField({
      name: "announcementLinkLabel",
      title: "Texte du lien",
      type: "string",
      initialValue: "En savoir plus →",
    }),
    defineField({
      name: "announcementLinkUrl",
      title: "URL du lien",
      type: "string",
      description: "Ex. : /diagnostic-loi-25 ou /services/subventions-scale-ai-essor",
    }),
    defineField({
      name: "phone",
      title: "Téléphone principal",
      type: "string",
      initialValue: "+1 (844) 978-4462",
    }),
    defineField({
      name: "email",
      title: "Courriel de contact",
      type: "string",
      initialValue: "bonjour@stigmatech.ca",
    }),
    defineField({
      name: "address",
      title: "Siège social",
      type: "string",
      initialValue: "Montréal, QC, Canada",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn",
      type: "url",
      initialValue: "https://www.linkedin.com/company/stigmatech/",
    }),
    defineField({
      name: "xUrl",
      title: "X (Twitter)",
      type: "url",
      initialValue: "https://x.com/StigmaTechno",
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook",
      type: "url",
      initialValue: "https://www.facebook.com/StigmaTechnologie",
    }),
    defineField({
      name: "youtubeUrl",
      title: "YouTube",
      type: "url",
      initialValue: "https://www.youtube.com/@Stigmatech",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Paramètres globaux — Stigma Technologies",
        subtitle: "Bannière d’annonce et coordonnées",
      };
    },
  },
});
