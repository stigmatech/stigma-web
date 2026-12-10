import { defineArrayMember, defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Article de blogue",
  type: "document",
  groups: [
    { name: "editorial", title: "Contenu", default: true },
    { name: "layout", title: "Mise en page & CTA" },
    { name: "media", title: "Visuel & Style" },
    { name: "seo", title: "SEO & Métadonnées" },
  ],
  fields: [
    defineField({
      name: "language",
      title: "Langue",
      type: "string",
      group: "editorial",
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
      title: "Titre de l’article",
      type: "string",
      group: "editorial",
      validation: (rule) => rule.required().min(10).max(140),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      group: "editorial",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Mettre à la une (Hero du blogue)",
      type: "boolean",
      group: "editorial",
      initialValue: false,
    }),
    defineField({
      name: "category",
      title: "Catégorie",
      type: "reference",
      group: "editorial",
      to: [{ type: "category" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Auteur",
      type: "reference",
      group: "editorial",
      to: [{ type: "author" }],
    }),
    defineField({
      name: "publishedAt",
      title: "Date de publication",
      type: "datetime",
      group: "editorial",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "readTime",
      title: "Temps de lecture estimé",
      type: "string",
      group: "editorial",
      placeholder: "6 min",
      initialValue: "6 min",
    }),
    defineField({
      name: "excerpt",
      title: "Résumé / Chapô",
      type: "text",
      rows: 3,
      group: "editorial",
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: "mainImage",
      title: "Image de couverture",
      type: "image",
      group: "media",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Texte alternatif (accessibilité & SEO)",
        }),
        defineField({
          name: "applyBlueDither",
          type: "boolean",
          title: "Appliquer l’effet bleu pixélisé Stigma",
          description:
            "Active le rendu éditorial bleu cobalt pixélisé sur la photo de couverture.",
          initialValue: true,
        }),
      ],
    }),
    defineField({
      name: "keyTakeaways",
      title: "Points clés (À retenir)",
      description:
        "Affiché dans un encadré exécutif en haut de l’article (recommandé : 3 à 5 points).",
      type: "array",
      group: "editorial",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "body",
      title: "Contenu de l’article",
      type: "array",
      group: "editorial",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraphe", value: "normal" },
            { title: "Titre H2", value: "h2" },
            { title: "Sous-titre H3", value: "h3" },
            { title: "Citation", value: "blockquote" },
          ],
          lists: [
            { title: "Liste à puces", value: "bullet" },
            { title: "Liste numérotée", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Gras", value: "strong" },
              { title: "Italique", value: "em" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Lien externe ou interne",
                fields: [
                  {
                    name: "href",
                    type: "string",
                    title: "URL",
                  },
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Texte alternatif",
            },
            {
              name: "caption",
              type: "string",
              title: "Légende",
            },
          ],
        }),
        defineArrayMember({
          name: "callout",
          title: "Encadré éditorial (Conseil / Info / Alerte)",
          type: "object",
          fields: [
            defineField({
              name: "tone",
              title: "Style",
              type: "string",
              initialValue: "info",
              options: {
                list: [
                  { title: "Information (Bleu Stigma)", value: "info" },
                  { title: "Conseil d’expert (Vert)", value: "tip" },
                  { title: "Point de vigilance (Ambre)", value: "warning" },
                ],
                layout: "radio",
              },
            }),
            defineField({
              name: "title",
              title: "Titre de l’encadré",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "text",
              title: "Contenu",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "title", tone: "tone" },
            prepare({ title, tone }) {
              return {
                title: title || "Encadré éditorial",
                subtitle: `Encadré · ${tone || "info"}`,
              };
            },
          },
        }),
        defineArrayMember({
          name: "dataTable",
          title: "Tableau comparatif",
          type: "object",
          fields: [
            defineField({
              name: "caption",
              title: "Titre / Légende du tableau (optionnel)",
              type: "string",
            }),
            defineField({
              name: "headers",
              title: "En-têtes de colonnes",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
              validation: (rule) => rule.required().min(2),
            }),
            defineField({
              name: "rows",
              title: "Lignes du tableau",
              type: "array",
              of: [
                defineArrayMember({
                  name: "row",
                  title: "Ligne",
                  type: "object",
                  fields: [
                    defineField({
                      name: "cells",
                      title: "Cellules (dans l’ordre des colonnes)",
                      type: "array",
                      of: [defineArrayMember({ type: "string" })],
                    }),
                  ],
                  preview: {
                    select: { cells: "cells" },
                    prepare({ cells }) {
                      return {
                        title: Array.isArray(cells)
                          ? cells.join(" · ")
                          : "Ligne vide",
                      };
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { caption: "caption", headers: "headers" },
            prepare({ caption, headers }) {
              return {
                title: caption || "Tableau comparatif",
                subtitle: Array.isArray(headers)
                  ? `${headers.length} colonnes`
                  : "Tableau",
              };
            },
          },
        }),
        defineArrayMember({
          name: "statHighlight",
          title: "Bandeau de chiffres clés",
          type: "object",
          fields: [
            defineField({
              name: "items",
              title: "Indicateurs (2 à 3 recommandé)",
              type: "array",
              of: [
                defineArrayMember({
                  name: "stat",
                  title: "Indicateur",
                  type: "object",
                  fields: [
                    defineField({
                      name: "value",
                      title: "Valeur (ex. 85 %, < 15 min)",
                      type: "string",
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: "label",
                      title: "Libellé",
                      type: "string",
                      validation: (rule) => rule.required(),
                    }),
                  ],
                  preview: {
                    select: { title: "value", subtitle: "label" },
                  },
                }),
              ],
              validation: (rule) => rule.required().min(2).max(4),
            }),
          ],
          preview: {
            select: { items: "items" },
            prepare({ items }) {
              const count = Array.isArray(items) ? items.length : 0;
              return {
                title: "Bandeau de chiffres clés",
                subtitle: `${count} indicateur${count > 1 ? "s" : ""}`,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "faq",
      title: "Questions fréquentes (FAQ)",
      description:
        "Affichées en accordéon à la fin de l’article et injectées automatiquement en balisage SEO FAQPage.",
      type: "array",
      group: "editorial",
      of: [
        defineArrayMember({
          name: "faqItem",
          title: "Question / Réponse",
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Réponse",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "question", subtitle: "answer" },
          },
        }),
      ],
    }),
    defineField({
      name: "showToc",
      title: "Afficher la table des matières automatique",
      description:
        "Génère automatiquement le sommaire dans le rail gauche (desktop) et le panneau pliable (mobile) à partir des titres H2/H3.",
      type: "boolean",
      group: "layout",
      initialValue: true,
    }),
    defineField({
      name: "quickLinks",
      title: "Raccourcis d’en-tête (sous le résumé)",
      description:
        "Optionnel. Laissez vide pour afficher les raccourcis Stigma par défaut (Lire l’essentiel, Consultation 30 min, Diagnostic Loi 25).",
      type: "array",
      group: "layout",
      of: [
        defineArrayMember({
          name: "quickLink",
          title: "Raccourci",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Texte du lien",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "href",
              title: "URL ou ancre (ex. /rendez-vous ou #section)",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "href" },
          },
        }),
      ],
    }),
    defineField({
      name: "cta",
      title: "Carte d’appel à l’action (fin d’article)",
      description:
        "Optionnel. Laissez vide pour utiliser la carte exécutive Stigma par défaut.",
      type: "object",
      group: "layout",
      fields: [
        defineField({
          name: "kicker",
          title: "Surtitre (Kicker)",
          type: "string",
          placeholder: "Accompagnement Stigma Technologies · Montréal",
        }),
        defineField({
          name: "title",
          title: "Titre",
          type: "string",
          placeholder: "Vous souhaitez passer de la théorie à l’exécution ?",
        }),
        defineField({
          name: "description",
          title: "Description",
          type: "text",
          rows: 2,
        }),
        defineField({
          name: "primaryLabel",
          title: "Bouton principal — Libellé",
          type: "string",
          placeholder: "Réserver une rencontre (30 min)",
        }),
        defineField({
          name: "primaryHref",
          title: "Bouton principal — URL",
          type: "string",
          placeholder: "/rendez-vous",
        }),
        defineField({
          name: "secondaryLabel",
          title: "Lien secondaire — Libellé",
          type: "string",
          placeholder: "Découvrir l’Audit Opérationnel Gratuit FDE →",
        }),
        defineField({
          name: "secondaryHref",
          title: "Lien secondaire — URL",
          type: "string",
          placeholder: "/services/fde",
        }),
      ],
    }),
    defineField({
      name: "seoTitle",
      title: "Titre SEO personnalisé",
      type: "string",
      group: "seo",
    }),
    defineField({
      name: "seoDescription",
      title: "Meta description SEO",
      type: "text",
      rows: 2,
      group: "seo",
    }),
  ],
  orderings: [
    {
      title: "Date de publication (récent → ancien)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      author: "author.name",
      category: "category.title",
      media: "mainImage",
    },
    prepare({ title, author, category, media }) {
      return {
        title,
        subtitle: [category, author].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
