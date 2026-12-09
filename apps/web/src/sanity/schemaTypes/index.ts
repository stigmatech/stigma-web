import type { SchemaTypeDefinition } from "sanity";
import { authorType } from "./authorType";
import { caseStudyType } from "./caseStudyType";
import { categoryType } from "./categoryType";
import { postType } from "./postType";
import { siteSettingsType } from "./siteSettingsType";
import { testimonialType } from "./testimonialType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    postType,
    categoryType,
    authorType,
    caseStudyType,
    testimonialType,
    siteSettingsType,
  ],
};
