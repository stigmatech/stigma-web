import { defineField, defineType } from "sanity";

export const authorType = defineType({
  name: "author",
  title: "Auteur",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nom complet",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
    }),
    defineField({
      name: "role",
      title: "Poste / Expertise",
      type: "string",
      placeholder: "ex. Architecte Cybersécurité & Cloud",
    }),
    defineField({
      name: "image",
      title: "Photo de profil",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "bio",
      title: "Biographie courte",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "linkedin",
      title: "Profil LinkedIn",
      type: "url",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "role",
      media: "image",
    },
  },
});
