import { client } from "./client";
import { isSanityConfigured } from "../env";

export interface TestimonialItem {
  _id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  serviceTag?: string;
  featured?: boolean;
}

const FALLBACK_TESTIMONIALS: TestimonialItem[] = [
  {
    _id: "fallback-testimonial-1",
    quote:
      "Ce qui fait toute la différence avec Stigma, c'est leur proactivité et leur rigueur. Nos TI fonctionnent sans interruption, notre conformité Loi 25 a été réglée de façon exemplaire et nous savons que nos données sont protégées 24/7 par de vrais experts.",
    authorName: "Marc-André Tremblay",
    authorRole: "Directeur des opérations",
    company: "Secteur Manufacturier, Québec",
    serviceTag: "Services TI gérés 24/7",
    featured: true,
  },
  {
    _id: "fallback-testimonial-2",
    quote:
      "L'approche FDE de Stigma est radicalement différente : aucun rapport théorique qui dort sur une tablette. En 30 jours, notre agent IA traitait déjà nos bons de commande et le montage Scale AI a financé 70 % du projet.",
    authorName: "Martin Bélanger",
    authorRole: "Vice-président aux opérations",
    company: "Distributeur B2B & Logistique, Rive-Sud de Montréal",
    serviceTag: "Agents IA & Subventions",
    featured: true,
  },
  {
    _id: "fallback-testimonial-3",
    quote:
      "Enfin des spécialistes en cybersécurité qui comprennent les réalités d'affaires des entreprises d'ici. Leur soutien Helpdesk est ultrarapide et leur accompagnement stratégique nous donne une vraie longueur d'avance face aux cybermenaces.",
    authorName: "Guillaume Roy",
    authorRole: "Associé principal",
    company: "Cabinet Conseil & Services professionnels, Montréal",
    serviceTag: "Cybersécurité Zero-Trust",
    featured: true,
  },
];

const TESTIMONIALS_QUERY = `*[_type == "testimonial"] | order(featured desc, _createdAt desc)[0...6] {
  _id,
  quote,
  authorName,
  authorRole,
  company,
  serviceTag,
  featured
}`;

export async function getAllTestimonials(): Promise<TestimonialItem[]> {
  if (!isSanityConfigured || !client) {
    return FALLBACK_TESTIMONIALS;
  }

  try {
    const raw = await client.fetch<TestimonialItem[]>(
      TESTIMONIALS_QUERY,
      {},
      { next: { revalidate: 60 } }
    );

    if (!Array.isArray(raw) || raw.length === 0) {
      return FALLBACK_TESTIMONIALS;
    }

    const valid = raw.filter(
      (item) => item?.quote && item?.authorName && item?.company
    );

    return valid.length > 0 ? valid : FALLBACK_TESTIMONIALS;
  } catch {
    return FALLBACK_TESTIMONIALS;
  }
}
