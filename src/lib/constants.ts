export const SITE_NAME = "ParaVie";
export const SITE_TAGLINE =
  "Parapharmacie naturelle — soins, compléments et bien-être pour toute la famille";
export const DELIVERY_FEE = 7;
export const CONTACT_PHONE = "+216 22 000 000";
export const CONTACT_WHATSAPP = "+21622000000";

export const ORDER_STATUSES = {
  PENDING: "En attente",
  CONTACTED: "Contacté",
  PREPARING: "En préparation",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
} as const;

export type OrderStatus = keyof typeof ORDER_STATUSES;
