import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { getProductById } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { LeafPattern } from "@/components/LeafDecoration";

type Params = Promise<{ id: string }>;

export const revalidate = 60;

export default async function ProductPage({ params }: { params: Params }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <div className="min-h-screen bg-surface-2 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-8 relative z-10">

        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs text-muted" aria-label="Fil d'ariane">
          <Link href="/" className="hover:text-brand-600 transition">Accueil</Link>
          <span className="text-subtle">/</span>
          <Link href="/catalogue" className="hover:text-brand-600 transition">Catalogue</Link>
          <span className="text-subtle">/</span>
          <Link
            href={`/catalogue?categorie=${product.category.slug ?? ""}`}
            className="hover:text-brand-600 transition"
          >
            {product.category.name}
          </Link>
          <span className="text-subtle">/</span>
          <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          {/* Image */}
          <div className="product-image-wrap relative aspect-square overflow-hidden rounded-2xl shadow-lg shadow-brand-900/8">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-8xl opacity-20">
                💊
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {/* Category + stock */}
            <div className="flex items-center gap-2">
              <span className="badge badge-brand">{product.category.name}</span>
              {product.inStock ? (
                <span className="badge badge-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  En stock
                </span>
              ) : (
                <span className="badge badge-red">Rupture de stock</span>
              )}
            </div>

            <h1 className="mt-4 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              {product.name}
            </h1>

            <div className="accent-line mt-4" />

            {/* Price */}
            <div className="mt-5">
              <span className="text-3xl font-bold text-brand-600 sm:text-4xl">
                {formatPrice(product.price)}
              </span>
            </div>

            {product.description && (
              <p className="mt-5 leading-relaxed text-muted text-sm">
                {product.description}
              </p>
            )}

            {/* Add to cart */}
            <div className="mt-7">
              <AddToCartButton
                productId={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                disabled={!product.inStock}
              />
            </div>

            {/* Trust points */}
            <div className="mt-6 rounded-xl border border-border-2 bg-surface p-4 space-y-3">
              {[
                { icon: "🚚", text: `Livraison partout en Tunisie — paiement à la réception` },
                { icon: "✅", text: "Produit authentique, sélection rigoureuse" },
                { icon: "📞", text: "Notre équipe vous contacte pour confirmer la livraison" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <span className="text-base">{item.icon}</span>
                  <p className="text-xs leading-relaxed text-muted">{item.text}</p>
                </div>
              ))}
            </div>

            {/* Back link */}
            <Link href="/catalogue" className="back-link mt-6">
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                <path fillRule="evenodd" d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z" clipRule="evenodd"/>
              </svg>
              Retour au catalogue
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
