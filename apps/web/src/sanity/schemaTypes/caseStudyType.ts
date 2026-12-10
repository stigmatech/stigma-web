import { defineField, defineType } from "sanity";

export const caseStudyType = defineType({
  name: "caseStudy",
  title: "Étude de cas",
  type: "document",
  fields: [
    defineField({
      name: "language",
      title: "Langue",
      type: "string",
      initialValue: "fr",
      options: {
        list: [
          { title: "Français (FR)", value: "fr" },
          { title: "English (EN)", value: "en" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Titre de l’étude de cas",
      type: "string",
      validation: (rule) => rule.required().min(10).max(140),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "clientName",
      title: "Client ou profil d’entreprise",
      type: "string",
      description: "Ex. : PME manufacturière en Montérégie (120 employés)",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "industry",
      title: "Secteur d’activité",
      type: "string",
      options: {
        list: [
          { title: "Services financiers & FinTech", value: "Services financiers & FinTech" },
          { title: "Assurances & Juridique", value: "Assurances & Juridique" },
          { title: "Distribution & Logistique", value: "Distribution & Logistique" },
          { title: "Services professionnels", value: "Services professionnels" },
          { title: "Manufacturier & Commerce", value: "Manufacturier & Commerce" },
          { title: "Santé & Cliniques", value: "Santé & Cliniques" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Mettre en avant",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "publishedAt",
      title: "Date de publication",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "coverImage",
      title: "Image de couverture",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Texte alternatif",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "summary",
      title: "Résumé exécutif",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(320),
    }),
    defineField({
      name: "metrics",
      title: "Résultats chiffrés clés",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "value",
              title: "Valeur (ex. 99,99 % ou -75 %)",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "label",
              title: "Indicateur",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "value", subtitle: "label" },
          },
        },
      ],
    }),
    defineField({
      name: "challenge",
      title: "Le défi initial",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "solution",
      title: "L’approche Stigma Technologies",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "results",
      title: "Résultats obtenus",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "quote",
      title: "Citation du client",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "quoteAuthor",
      title: "Auteur de la citation (Nom, Titre)",
      type: "string",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "clientName",
      media: "coverImage",
    },
  },
});
