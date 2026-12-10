import { defineField, defineType } from "sanity";

export const testimonialType = defineType({
  name: "testimonial",
  title: "Témoignage client",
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
      name: "quote",
      title: "Citation",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(20).max(500),
    }),
    defineField({
      name: "authorName",
      title: "Nom du dirigeant",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authorRole",
      title: "Poste / Titre",
      type: "string",
      description: "Ex. : Présidente-directrice générale, CFO, Directeur TI",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "company",
      title: "Entreprise",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "serviceTag",
      title: "Service concerné",
      type: "string",
      options: {
        list: [
          { title: "Services TI gérés 24/7", value: "Services TI gérés 24/7" },
          { title: "Cybersécurité Zero-Trust", value: "Cybersécurité Zero-Trust" },
          { title: "Conformité Loi 25", value: "Conformité Loi 25" },
          { title: "Sauvegardes & Continuité", value: "Sauvegardes & Continuité" },
          { title: "Agents IA & Subventions", value: "Agents IA & Subventions" },
        ],
      },
    }),
    defineField({
      name: "featured",
      title: "Afficher en priorité",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "authorName",
      subtitle: "company",
    },
  },
});
