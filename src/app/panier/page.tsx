"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { DELIVERY_FEE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { LeafPattern } from "@/components/LeafDecoration";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const total = subtotal + (items.length > 0 ? DELIVERY_FEE : 0);

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-c-green-light text-4xl">
          🛒
        </div>
        <h1 className="mt-5 text-2xl font-bold text-c-text">Votre panier est vide</h1>
        <p className="mt-2 text-sm text-c-muted">Ajoutez des produits depuis notre catalogue.</p>
        <Link href="/catalogue" className="btn-primary mt-6">
          Parcourir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-c-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <div className="mx-auto max-w-5xl px-4 py-10 relative z-10">

        <h1 className="text-3xl font-bold text-c-text mb-8">
          Panier
          <span className="ml-3 text-lg font-normal text-c-muted">
            ({items.length} article{items.length > 1 ? "s" : ""})
          </span>
        </h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Items list */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.productId} className="card p-5 hover:shadow-md transition">
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-c-green-light">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-3xl opacity-40">💊</div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-base font-bold text-c-text">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-lg font-bold text-c-green">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  {/* Line total – hidden on small */}
                  <p className="hidden shrink-0 text-lg font-bold text-c-text sm:block">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>

                {/* Controls */}
                <div className="mt-4 flex items-center justify-between gap-4 border-t border-c-border pt-4">
                  {/* Qty stepper */}
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="h-9 w-9 rounded-lg border-2 border-c-border bg-c-white flex items-center justify-center font-bold text-c-text hover:bg-c-green hover:text-white hover:border-c-green transition"
                      aria-label="Diminuer"
                    >−</button>
                    <span className="w-8 text-center text-lg font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="h-9 w-9 rounded-lg border-2 border-c-border bg-c-white flex items-center justify-center font-bold text-c-text hover:bg-c-green hover:text-white hover:border-c-green transition"
                      aria-label="Augmenter"
                    >+</button>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Line total on mobile */}
                    <p className="text-lg font-bold text-c-text sm:hidden">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="flex items-center gap-1.5 text-sm font-medium text-c-red transition hover:text-c-red hover:font-bold"
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                        <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clipRule="evenodd"/>
                      </svg>
                      Retirer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-28 p-6 shadow-lg">
              <h2 className="text-lg font-bold text-c-text">Récapitulatif</h2>

              <div className="mt-5 space-y-3">
                <div className="flex justify-between text-base text-c-muted">
                  <span>Sous-total</span>
                  <span className="tabular-nums font-semibold text-c-text">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-base text-c-muted">
                  <span>Livraison</span>
                  <span className="tabular-nums font-semibold text-c-text">{formatPrice(DELIVERY_FEE)} DT</span>
                </div>
              </div>

              <div className="mt-6 flex justify-between border-t border-c-border pt-6">
                <span className="text-lg font-bold text-c-text">Total</span>
                <span className="text-2xl font-bold text-c-green tabular-nums">{formatPrice(total)} DT</span>
              </div>

              <Link href="/commande" className="btn-primary mt-6 w-full inline-flex items-center justify-center py-3 font-bold text-base">
                Passer la commande →
              </Link>

              <p className="mt-4 text-center text-xs text-c-muted">
                Paiement à la livraison · Aucun frais caché
              </p>

              <div className="mt-5 border-t border-c-border pt-5">
                <Link
                  href="/catalogue"
                  className="flex items-center justify-center gap-1.5 text-sm font-medium text-c-green transition hover:text-c-green-dark hover:font-bold"
                >
                  ← Continuer mes achats
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
