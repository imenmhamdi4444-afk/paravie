import Link from "next/link";
import { CONTACT_PHONE, DELIVERY_FEE, SITE_NAME } from "@/lib/constants";
import { LeafPattern } from "@/components/LeafDecoration";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-c-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      {/* Header */}
      <div className="border-b border-c-green-mid bg-white relative z-10">
        <div className="mx-auto max-w-3xl px-4 py-10">
          <span className="section-label">Nous joindre</span>
          <h1 className="page-title mt-2">Contact</h1>
          <p className="mt-2 text-sm text-c-muted">
            Une question sur un produit ou votre commande ? Nous sommes là pour vous.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="grid gap-5 sm:grid-cols-2">

          {/* Phone */}
          <div className="card p-6">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
                strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-c-green">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <h2 className="mt-4 text-sm font-bold uppercase tracking-wider text-c-text">
              Téléphone
            </h2>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="mt-2 block text-xl font-bold text-c-green transition hover:text-c-green-dark"
            >
              {CONTACT_PHONE}
            </a>
            <p className="mt-1 text-xs text-c-muted">Disponible 7j/7</p>
          </div>

          {/* Delivery */}
          <div className="card p-6">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
                strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-c-green">
                <rect x="1" y="3" width="15" height="13" rx="1"/>
                <path d="M16 8h4l3 3v5h-7V8z"/>
                <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <h2 className="mt-4 text-sm font-bold uppercase tracking-wider text-c-text">
              Livraison
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-c-muted">
              Partout en Tunisie pour{" "}
              <span className="font-bold text-c-text">{DELIVERY_FEE} DT</span>.
              Paiement à la réception.
            </p>
          </div>

          {/* Orders */}
          <div className="card p-6">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
                strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-c-green">
                <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
              </svg>
            </div>
            <h2 className="mt-4 text-sm font-bold uppercase tracking-wider text-c-text">
              Commandes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-c-muted">
              Passez votre commande en ligne — nous vous contactons sous 24 h pour confirmer
              et organiser la livraison.
            </p>
            <Link href="/catalogue" className="btn-primary mt-4 w-full !text-sm">
              Voir le catalogue
            </Link>
          </div>

          {/* About */}
          <div className="card p-6">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
                strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-c-green">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
            </div>
            <h2 className="mt-4 text-sm font-bold uppercase tracking-wider text-c-text">
              À propos
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-c-muted">
              <span className="font-semibold text-c-text">{SITE_NAME}</span> est
              votre parapharmacie naturelle en ligne, spécialisée dans les produits
              de santé, bien-être et beauté.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
