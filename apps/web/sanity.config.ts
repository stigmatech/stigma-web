"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import {
  IconAuthor,
  IconBlog,
  IconCaseStudy,
  IconDraft,
  IconQuote,
  IconSettings,
  IconStar,
  IconTag,
  StigmaStudioMark,
} from "./src/sanity/studioIcons";

export default defineConfig({
  name: "stigma-technologies-studio",
  title: "Stigma Technologies",
  subtitle: "CMS & Contenu éditorial",
  icon: StigmaStudioMark,
  basePath: "/studio",
  projectId: projectId || "demo-project-id",
  dataset,
  apiVersion,
  schema,
  plugins: [
    structureTool({
      title: "Contenu",
      structure: (S) =>
        S.list()
          .title("Espace éditorial")
          .items([
            // 1. BLOGUE & ÉDITORIAL (avec vues filtrées rapides)
            S.listItem()
              .title("Blogue & Articles")
              .icon(IconBlog)
              .child(
                S.list()
                  .title("Gestion du blogue")
                  .items([
                    S.documentTypeListItem("post")
                      .title("Tous les articles")
                      .icon(IconBlog),
                    S.listItem()
                      .title("Articles à la une")
                      .icon(IconStar)
                      .child(
                        S.documentList()
                          .title("Articles à la une")
                          .schemaType("post")
                          .filter('_type == "post" && featured == true')
                      ),
                    S.listItem()
                      .title("Brouillons en cours")
                      .icon(IconDraft)
                      .child(
                        S.documentList()
                          .title("Brouillons en cours")
                          .schemaType("post")
                          .filter('_type == "post" && _id in path("drafts.**")')
                      ),
                    S.divider(),
                    S.listItem()
                      .title("Filtrer par catégorie")
                      .icon(IconTag)
                      .child(
                        S.documentTypeList("category")
                          .title("Articles par catégorie")
                          .child((categoryId) =>
                            S.documentList()
                              .title("Articles de cette catégorie")
                              .schemaType("post")
                              .filter(
                                '_type == "post" && $categoryId in categories[]._ref'
                              )
                              .params({ categoryId })
                          )
                      ),
                  ])
              ),
            S.documentTypeListItem("category")
              .title("Catégories")
              .icon(IconTag),
            S.documentTypeListItem("author")
              .title("Auteurs")
              .icon(IconAuthor),

            S.divider(),

            // 2. PREUVE SOCIALE & CLIENTS
            S.documentTypeListItem("caseStudy")
              .title("Études de cas")
              .icon(IconCaseStudy),
            S.documentTypeListItem("testimonial")
              .title("Témoignages clients")
              .icon(IconQuote),

            S.divider(),

            // 3. CONFIGURATION DU SITE (SINGLETON)
            S.listItem()
              .title("Bannière & Paramètres")
              .id("siteSettings")
              .icon(IconSettings)
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings")
                  .title("Paramètres globaux & Bannière d’annonce")
              ),
          ]),
    }),
  ],
});
