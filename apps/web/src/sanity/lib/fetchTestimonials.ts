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

const FALLBACK_TESTIMONIALS_EN: TestimonialItem[] = [
  {
    _id: "fallback-testimonial-en-1",
    quote:
      "What sets Stigma apart is their proactivity and rigor. Our IT runs without interruption, our Law 25 compliance was handled seamlessly, and we know our data is protected 24/7 by true experts.",
    authorName: "Marc-André Tremblay",
    authorRole: "Director of Operations",
    company: "Manufacturing Sector, Quebec",
    serviceTag: "24/7 Managed IT Services",
    featured: true,
  },
  {
    _id: "fallback-testimonial-en-2",
    quote:
      "Stigma's FDE approach is radically different: no theoretical slide deck sitting on a shelf. Within 30 days, our AI agent was processing purchase orders and Scale AI funding covered 70% of the project.",
    authorName: "Martin Bélanger",
    authorRole: "VP of Operations",
    company: "B2B Distribution & Logistics, Montreal South Shore",
    serviceTag: "AI Agents & Grants",
    featured: true,
  },
  {
    _id: "fallback-testimonial-en-3",
    quote:
      "Finally, cybersecurity specialists who understand the business realities of local SMBs. Their helpdesk is ultra-responsive and their strategic guidance gives us a real edge against cyber threats.",
    authorName: "Guillaume Roy",
    authorRole: "Managing Partner",
    company: "Advisory & Professional Services, Montreal",
    serviceTag: "Zero-Trust Cybersecurity",
    featured: true,
  },
];

const TESTIMONIALS_QUERY = `*[_type == "testimonial" && coalesce(language, "fr") == $lang] | order(featured desc, _createdAt desc)[0...6] {
  _id,
  quote,
  authorName,
  authorRole,
  company,
  serviceTag,
  featured
}`;

export async function getAllTestimonials(
  lang: "fr" | "en" = "fr"
): Promise<TestimonialItem[]> {
  const fallback =
    lang === "en" ? FALLBACK_TESTIMONIALS_EN : FALLBACK_TESTIMONIALS;

  if (!isSanityConfigured || !client) {
    return fallback;
  }

  try {
    const raw = await client.fetch<TestimonialItem[]>(
      TESTIMONIALS_QUERY,
      { lang },
      { next: { revalidate: 60 } }
    );

    if (!Array.isArray(raw) || raw.length === 0) {
      return fallback;
    }

    const valid = raw.filter(
      (item) => item?.quote && item?.authorName && item?.company
    );

    return valid.length > 0 ? valid : fallback;
  } catch {
    return fallback;
  }
}
