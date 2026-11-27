// ponytail: CTAs open email until buyer/supplier sign-up ships on production.
export const CONTACT_EMAIL = "orexmine97@gmail.com";
export const mailto = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
export const BUYER_CTA = mailto("Buyer application");
export const SUPPLIER_CTA = mailto("Supplier registration");

export const COMMODITY: Record<string, { label: string; img: string }> = {
  gold: { label: "Gold concentrate", img: "/assets/landing/gold.webp" },
  tin: { label: "Cassiterite (tin)", img: "/assets/landing/cassiterite.webp" },
  coltan: { label: "Columbite–tantalite", img: "/assets/landing/coltan.webp" },
  leadzinc: { label: "Lead–zinc concentrate", img: "/assets/landing/lead-zinc.webp" },
};
