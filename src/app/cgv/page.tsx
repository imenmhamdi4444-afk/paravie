import { DELIVERY_FEE, SITE_NAME } from "@/lib/constants";
import { LeafPattern } from "@/components/LeafDecoration";

export default function CgvPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <div className="mx-auto max-w-3xl px-4 py-12 prose prose-teal relative z-10">
      <h1>Conditions générales de vente</h1>
      <p className="text-gray-600">
        Dernière mise à jour : {new Date().toLocaleDateString("fr-TN")}
      </p>

      <h2>1. Objet</h2>
      <p>
        Les présentes conditions régissent les commandes passées sur le site{" "}
        {SITE_NAME}, parapharmacie en ligne livrant en Tunisie.
      </p>

      <h2>2. Commandes</h2>
      <p>
        Toute commande vaut acceptation des prix et descriptions des produits.
        La commande est confirmée après contact téléphonique de notre équipe.
      </p>

      <h2>3. Prix et paiement</h2>
      <p>
        Les prix sont indiqués en dinars tunisiens (DT). Le paiement s&apos;effectue
        à la livraison, en espèces, sauf accord contraire.
      </p>

      <h2>4. Livraison</h2>
      <p>
        Livraison disponible dans toute la Tunisie. Frais de livraison fixes :{" "}
        {DELIVERY_FEE} DT. Les délais sont communiqués lors de la confirmation
        téléphonique.
      </p>

      <h2>5. Droit de rétractation</h2>
      <p>
        Conformément à la réglementation en vigueur, le client dispose d&apos;un
        délai de rétractation pour les produits éligibles. Contactez-nous pour
        toute demande de retour.
      </p>

      <h2>6. Contact</h2>
      <p>
        Pour toute question : page{" "}
        <a href="/contact" className="text-c-green underline">
          Contact
        </a>
        .
      </p>
      </div>
    </div>
  );
}
