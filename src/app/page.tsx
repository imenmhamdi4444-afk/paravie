import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getCategories, getFeaturedProducts } from "@/lib/data";
import { CONTACT_PHONE, DELIVERY_FEE, SITE_TAGLINE } from "@/lib/constants";
import { LeafPattern } from "@/components/LeafDecoration";

export const revalidate = 60;

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
  ]);

  return (
    <>
      {/* ── Hero ──────────────────────────────── */}
      <section
        className="border-b border-c-green-mid relative overflow-hidden"
        style={{ background: "linear-gradient(150deg, #c8eddf 0%, #e0f5ec 40%, #f5fbf8 100%)" }}
      >
        {/* Decorative leaf pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <LeafPattern density="high" />
        </div>

        {/* Large blurred green orb */}
        <div
          className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(34,153,102,0.13) 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(0,204,153,0.10) 0%, transparent 70%)" }}
        />

        <div className="mx-auto max-w-5xl px-4 py-20 text-center md:py-32 relative z-10">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-c-green-mid bg-white/80 backdrop-blur-sm px-5 py-2 shadow-sm">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-c-green">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
                <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="text-[0.65rem] font-bold uppercase tracking-widest text-c-green-dark">
              Parapharmacie en ligne — Tunisie
            </span>
          </div>

          {/* Title */}
          <h1
            className="mx-auto mt-7 max-w-3xl font-display font-black leading-[1.08] tracking-tight text-c-text"
            style={{ fontSize: "clamp(2rem, 5.5vw, 3.5rem)" }}
          >
            Votre Espace{" "}
            <span
              className="relative inline-block"
              style={{
                background: "linear-gradient(135deg, #229966 0%, #00cc99 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Santé &amp; Bien-être
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-c-muted">
            {SITE_TAGLINE}
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/catalogue" className="btn-primary px-8 py-3 text-base" style={{ height: "auto" }}>
              Voir le catalogue
            </Link>
            <Link href="/catalogue" className="btn-soft px-8 py-3 text-base" style={{ height: "auto" }}>
              Promotions
            </Link>
          </div>

          {/* Search bar */}
          <form
            action="/catalogue"
            method="GET"
            className="mx-auto mt-8 flex max-w-xl items-center gap-0 overflow-hidden rounded-full border-2 border-c-border bg-white shadow-lg hover:shadow-xl hover:border-c-green transition-all duration-200"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-5 h-5 w-5 text-c-muted pointer-events-none shrink-0"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="search"
              name="q"
              placeholder="Rechercher un produit..."
              className="min-w-0 flex-1 border-none bg-transparent px-4 py-3.5 text-sm text-c-text outline-none placeholder:text-c-subtle"
            />
            <button type="submit" className="shrink-0 mr-1.5 btn-primary px-5 text-sm" style={{ borderRadius: "25px" }}>
              Rechercher
            </button>
          </form>

          {/* Trust badges */}
          <div className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-6">
            {[
              {
                icon: <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>,
                v: `Livraison ${DELIVERY_FEE} DT`,
                l: "partout en Tunisie",
              },
              {
                icon: <><rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
                v: "Paiement sécurisé",
                l: "à la réception",
              },
              {
                icon: <><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></>,
                v: "Produits certifiés",
                l: "100% authentiques",
              },
            ].map((s) => (
              <div key={s.v} className="flex items-center gap-2.5 rounded-2xl bg-white/70 backdrop-blur-sm border border-c-green-mid px-4 py-2.5 shadow-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-c-green-light">
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-c-green">
                    {s.icon}
                  </svg>
                </span>
                <div className="text-left">
                  <p className="text-xs font-bold text-c-text leading-tight">{s.v}</p>
                  <p className="text-[0.68rem] text-c-muted leading-tight">{s.l}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────── */}
      {categories.length > 0 && (
        <section className="bg-c-bg py-14 border-b border-c-green-mid relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-5 left-10 w-32 h-32 opacity-2 pointer-events-none">
            <svg viewBox="0 0 100 100" fill="currentColor" className="text-c-green w-full h-full" style={{ transform: 'rotate(45deg)' }}>
              <rect x="15" y="15" width="70" height="70" rx="20" ry="20" />
            </svg>
          </div>
          <div className="absolute bottom-10 right-10 w-40 h-40 opacity-2 pointer-events-none">
            <svg viewBox="0 0 100 100" fill="currentColor" className="text-c-green w-full h-full" style={{ transform: 'rotate(45deg)' }}>
              <rect x="15" y="15" width="70" height="70" rx="20" ry="20" />
            </svg>
          </div>
          {/* Small teardrop shapes */}
          <div className="absolute top-20 left-32 w-1.5 h-2.5 opacity-3 pointer-events-none">
            <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
              <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
            </svg>
          </div>
          <div className="absolute bottom-20 left-20 w-2 h-3 opacity-2 pointer-events-none">
            <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
              <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
            </svg>
          </div>
          <div className="absolute top-32 right-32 w-2.5 h-4 opacity-2 pointer-events-none">
            <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
              <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
            </svg>
          </div>
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-c-green">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12c5.16-1.26 9-6.45 9-12V7l-10-5z" />
                  </svg>
                  <span className="text-xs font-bold uppercase tracking-widest text-c-green">Accédez rapidement</span>
                </div>
                <h2 className="section-title">Par profil</h2>
              </div>
              <Link
                href="/catalogue"
                className="text-sm font-semibold text-c-green transition hover:text-c-green-dark"
              >
                Voir tout →
              </Link>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              {categories.slice(0, 7).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/catalogue?categorie=${cat.slug}`}
                  className="w-28 group flex flex-col items-center justify-center rounded-2xl border-2 border-c-green-mid bg-gradient-to-br from-c-green-light to-white px-3 py-6 text-center shadow-sm transition hover:border-c-green hover:shadow-md hover:-translate-y-1 hover:from-c-green hover:to-c-green-light"
                >
                  {/* Large letter */}
                  <span className="text-5xl font-black text-c-green group-hover:text-white transition">
                    {cat.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="mt-4 text-sm font-bold leading-tight text-c-text group-hover:text-c-white transition line-clamp-2">
                    {cat.name}
                  </span>
                  {cat.description && (
                    <span className="mt-2 text-xs leading-snug text-c-muted group-hover:text-c-white/80 transition line-clamp-1">
                      {cat.description}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Featured products ─────────────────── */}
      {products.length > 0 && (
        <section className="bg-c-white py-14 border-b border-c-green-mid relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute bottom-5 left-5 w-24 h-24 opacity-2 pointer-events-none">
            <svg viewBox="0 0 100 100" fill="currentColor" className="text-c-green w-full h-full" style={{ transform: 'rotate(45deg)' }}>
              <rect x="15" y="15" width="70" height="70" rx="20" ry="20" />
            </svg>
          </div>
          {/* Small teardrop shapes */}
          <div className="absolute top-10 right-32 w-2 h-3 opacity-3 pointer-events-none">
            <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
              <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
            </svg>
          </div>
          <div className="absolute top-40 left-10 w-2.5 h-4 opacity-2 pointer-events-none">
            <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
              <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
            </svg>
          </div>
          <div className="absolute bottom-20 right-20 w-2 h-3 opacity-2 pointer-events-none">
            <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
              <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
            </svg>
          </div>
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="section-title">Produits récents</h2>
              <Link
                href="/catalogue"
                className="text-sm font-semibold text-c-green transition hover:text-c-green-dark"
              >
                Voir tout →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {products.map((p) => (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  price={p.price}
                  image={p.image}
                  category={p.category.name}
                  inStock={p.inStock}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Why us ────────────────────────────── */}
      <section className="border-t border-c-green-mid bg-c-bg py-14 relative overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute top-10 right-10 w-48 h-48 opacity-2 pointer-events-none">
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-c-green w-full h-full" style={{ transform: 'rotate(45deg)' }}>
            <rect x="15" y="15" width="70" height="70" rx="20" ry="20" />
          </svg>
        </div>
        <div className="absolute bottom-20 left-5 w-28 h-28 opacity-2 pointer-events-none">
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-c-green w-full h-full" style={{ transform: 'rotate(45deg)' }}>
            <rect x="15" y="15" width="70" height="70" rx="20" ry="20" />
          </svg>
        </div>
        {/* Small teardrop shapes */}
        <div className="absolute top-20 left-32 w-1.5 h-2.5 opacity-3 pointer-events-none">
          <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
            <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
          </svg>
        </div>
        <div className="absolute bottom-32 right-40 w-2 h-3 opacity-2 pointer-events-none">
          <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
            <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
          </svg>
        </div>
        <div className="absolute top-40 right-20 w-2.5 h-4 opacity-2 pointer-events-none">
          <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
            <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
          </svg>
        </div>
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title mb-10 text-center">Pourquoi choisir ParaVie</h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                icon: (
                  <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
                    <rect x="8" y="12" width="48" height="40" rx="2" stroke="#229966" strokeWidth="2" fill="none"/>
                    <path d="M24 32h16M32 20v24" stroke="#229966" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="10" cy="10" r="2" fill="#229966"/>
                  </svg>
                ),
                title: "Livraison rapide",
                body:  `Partout en Tunisie pour ${DELIVERY_FEE} DT. Paiement à la réception.`,
              },
              {
                icon: (
                  <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
                    <circle cx="32" cy="32" r="28" stroke="#229966" strokeWidth="2" fill="none"/>
                    <path d="M20 32l8 8 16-16" stroke="#229966" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                title: "Produits certifiés",
                body:  "Marques parapharmaceutiques reconnues, authenticité garantie.",
              },
              {
                icon: (
                  <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
                    <circle cx="20" cy="18" r="6" stroke="#229966" strokeWidth="2"/>
                    <circle cx="44" cy="18" r="6" stroke="#229966" strokeWidth="2"/>
                    <path d="M14 28h12c2 0 3 1 3 3v18c0 2-1 3-3 3H14c-2 0-3-1-3-3V31c0-2 1-3 3-3Z" stroke="#229966" strokeWidth="2"/>
                    <path d="M38 28h12c2 0 3 1 3 3v18c0 2-1 3-3 3H38c-2 0-3-1-3-3V31c0-2 1-3 3-3Z" stroke="#229966" strokeWidth="2"/>
                  </svg>
                ),
                title: "Suivi personnalisé",
                body:  "Notre équipe vous contacte après chaque commande pour confirmer la livraison.",
              },
            ].map((f) => (
              <div key={f.title} className="card p-7 hover:shadow-lg transition duration-300 group">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-c-green group-hover:bg-c-green-dark transition">
                  <div className="text-white transition">{f.icon}</div>
                </div>
                <div className="mb-3 h-1 w-10 rounded-full bg-c-green group-hover:w-14 transition-all" />
                <h3 className="text-base font-bold text-c-text">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-c-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
