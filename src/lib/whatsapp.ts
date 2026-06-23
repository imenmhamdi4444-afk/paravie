export function buildWhatsAppOrderLink(
  clientPhone: string,
  order: {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
    city: string;
    total: number;
    items: { quantity: number; product: { name: string } }[];
  },
) {
  const cleanPhone = clientPhone.replace(/\D/g, "");
  const lines = [
    `Bonjour ${order.firstName},`,
    ``,
    `Concernant votre commande ParaVie (réf. ${order.id.slice(0, 8)}).`,
    `Total : ${order.total.toFixed(3)} DT — paiement à la livraison.`,
    `Adresse : ${order.address}, ${order.city}`,
    ``,
    `Pouvez-vous confirmer votre disponibilité ?`,
    ``,
    `Merci,`,
    `ParaVie`,
  ];

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}
