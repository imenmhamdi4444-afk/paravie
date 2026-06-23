"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT_PHONE, DELIVERY_FEE, SITE_NAME } from "@/lib/constants";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-c-green-mid bg-c-bg relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-10 left-10 w-20 h-20 opacity-2 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-c-green w-full h-full" style={{ transform: 'rotate(45deg)' }}>
          <rect x="15" y="15" width="70" height="70" rx="20" ry="20" />
        </svg>
      </div>
      <div className="absolute bottom-20 right-5 w-32 h-32 opacity-2 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-c-green w-full h-full" style={{ transform: 'rotate(45deg)' }}>
          <rect x="15" y="15" width="70" height="70" rx="20" ry="20" />
        </svg>
      </div>
      {/* Small teardrop shapes */}
      <div className="absolute top-20 right-20 w-2 h-3 opacity-2 pointer-events-none">
        <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
          <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
        </svg>
      </div>
      <div className="absolute bottom-10 left-20 w-2.5 h-4 opacity-2 pointer-events-none">
        <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
          <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
        </svg>
      </div>
      <div className="absolute top-32 left-5 w-2 h-3 opacity-3 pointer-events-none">
        <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
          <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
        </svg>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-c-green">
                <svg viewBox="0 0 28 28" fill="none" className="h-5 w-5" aria-hidden>
                  <rect x="11" y="3"  width="6" height="22" rx="1" fill="white"/>
                  <rect x="3"  y="11" width="22" height="6"  rx="1" fill="white"/>
                </svg>
              </span>
              <span className="font-display text-base font-bold text-c-text">{SITE_NAME}</span>
            </div>
            <p className="text-sm leading-relaxed text-c-muted">
              Votre parapharmacie en ligne de confiance.
            </p>
            <p className="mt-2 text-xs text-c-muted">
              Produits bien-être, beauté et santé
            </p>
            <p className="mt-2 text-xs font-medium text-c-green">
              Livraison {DELIVERY_FEE} DT — Tunisie
            </p>
          </div>

          {/* Produits */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-c-green">
              Produits
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/catalogue", label: "Promotions" },
                { href: "/catalogue", label: "Nouveaux produits" },
                { href: "/catalogue", label: "Nos coffrets" },
                { href: "/catalogue", label: "Nos marques" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href}
                    className="text-sm text-c-muted transition hover:text-c-green hover:font-medium">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-c-green">
              Information
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/contact",          label: "Contact" },
                { href: "/connexion",        label: "Connexion" },
                { href: "/inscription",      label: "Inscription" },
                { href: "/cgv",              label: "Conditions générales" },
                { href: "/mentions-legales", label: "Mentions légales" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="text-sm text-c-muted transition hover:text-c-green hover:font-medium">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-c-green">
              Service client
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-c-text mb-1">Livraison</p>
                <a href={`tel:${CONTACT_PHONE}`}
                  className="text-sm font-bold text-c-green transition hover:text-c-green-dark">
                  {CONTACT_PHONE}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold text-c-text mb-1">Horaires</p>
                <p className="text-sm text-c-muted">24h / 24 — 7j / 7</p>
                <p className="text-sm text-c-muted">Tunisie</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-c-green-mid bg-c-green-dark">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p className="text-xs text-c-green-light">
            © {new Date().getFullYear()} {SITE_NAME}. Tous droits réservés.
          </p>
          <p className="text-xs font-medium text-white">Paiement à la livraison</p>
        </div>
      </div>
    </footer>
  );
}
