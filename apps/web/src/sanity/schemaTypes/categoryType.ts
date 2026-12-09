import { defineField, defineType } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Catégorie",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Nom de la catégorie",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "filterKey",
      title: "Clé de style / filtre",
      type: "string",
      description:
        "Associe la couleur du badge dans le blogue Stigma Technologies.",
      options: {
        list: [
          { title: "Agents IA & Automatisation (webflow)", value: "webflow" },
          { title: "Performance TI (cro)", value: "cro" },
          { title: "Gouvernance & Loi 25 (strategy)", value: "strategy" },
          { title: "Infrastructure Cloud (web design)", value: "web design" },
          { title: "Visibilité IA & Données (seo)", value: "seo" },
        ],
      },
      initialValue: "webflow",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
    }),
  ],
});
