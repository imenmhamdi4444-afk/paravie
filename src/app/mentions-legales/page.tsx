import { SITE_NAME } from "@/lib/constants";
import { LeafPattern } from "@/components/LeafDecoration";

export default function MentionsLegalesPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <div className="mx-auto max-w-3xl px-4 py-12 prose prose-teal relative z-10">
      <h1>Mentions légales</h1>

      <h2>Éditeur du site</h2>
      <p>
        <strong>{SITE_NAME}</strong>
        <br />
        Parapharmacie en ligne — Tunisie
        <br />
        {/* À compléter par la cliente : raison sociale, MF, adresse */}
        [Raison sociale et adresse à compléter]
      </p>

      <h2>Hébergement</h2>
      <p>
        Données hébergées via Supabase et déployées sur une plateforme cloud
        sécurisée (HTTPS).
      </p>

      <h2>Données personnelles</h2>
      <p>
        Les données collectées (nom, téléphone, adresse) servent uniquement au
        traitement des commandes. Elles ne sont pas vendues à des tiers.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L&apos;ensemble du contenu du site (textes, images, logo) est la propriété
        de {SITE_NAME} ou de ses partenaires.
      </p>
      </div>
    </div>
  );
}
