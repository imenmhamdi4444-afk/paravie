"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { DELIVERY_FEE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { LeafPattern } from "@/components/LeafDecoration";
import type { SafeUser } from "@/lib/auth";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState<SafeUser | null>(null);

  const total = subtotal + (items.length > 0 ? DELIVERY_FEE : 0);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user));
  }, []);

  if (items.length === 0) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
        <span className="text-4xl">🛒</span>
        <p className="mt-4 text-lg font-semibold text-foreground">Votre panier est vide</p>
      </div>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName:   form.get("firstName"),
          lastName:    form.get("lastName"),
          phone:       form.get("phone"),
          address:     form.get("address"),
          city:        form.get("city"),
          notes:       form.get("notes") || undefined,
          items: items.map((i) => ({
            productId: i.productId,
            quantity:  i.quantity,
            price:     i.price,
          })),
          subtotal,
          deliveryFee: DELIVERY_FEE,
          total,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Erreur lors de la commande");
      }

      const data = await res.json();
      clearCart();
      router.push(`/confirmation?id=${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-surface-2 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <div className="mx-auto max-w-5xl px-4 py-8 relative z-10">
        <h1 className="page-title mb-2">Passer commande</h1>
        <p className="text-sm text-muted">
          Remplissez vos coordonnées. Notre équipe vous contactera pour confirmer la livraison.
          Paiement à la réception.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5" key={user?.id ?? "guest"}>

              <div className="card p-5">
                <h2 className="mb-4 text-sm font-bold text-foreground uppercase tracking-wider">
                  Coordonnées
                </h2>

                {user && (
                  <p className="mb-4 rounded-lg bg-brand-50 px-3 py-2 text-xs text-brand-700">
                    Informations pré-remplies depuis votre compte.
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="input-label">Prénom *</label>
                    <input id="firstName" name="firstName" required
                      defaultValue={user?.firstName ?? ""} className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="input-label">Nom *</label>
                    <input id="lastName" name="lastName" required
                      defaultValue={user?.lastName ?? ""} className="input-field" />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="phone" className="input-label">Téléphone *</label>
                  <input id="phone" name="phone" type="tel" required
                    defaultValue={user?.phone ?? ""} placeholder="+216 XX XXX XXX"
                    className="input-field" />
                </div>
              </div>

              <div className="card p-5">
                <h2 className="mb-4 text-sm font-bold text-foreground uppercase tracking-wider">
                  Adresse de livraison
                </h2>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="address" className="input-label">Adresse *</label>
                    <input id="address" name="address" required
                      defaultValue={user?.address ?? ""} className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="city" className="input-label">Ville *</label>
                    <input id="city" name="city" required
                      defaultValue={user?.city ?? ""} placeholder="Tunis, Sfax, Sousse..."
                      className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="notes" className="input-label">
                      Notes <span className="font-normal text-subtle">(optionnel)</span>
                    </label>
                    <textarea id="notes" name="notes" rows={3} className="input-field" />
                  </div>
                </div>
              </div>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full !py-3.5"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 spinner-brand" />
                    Envoi en cours...
                  </span>
                ) : (
                  "Confirmer la commande →"
                )}
              </button>
            </form>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="card sticky top-24 p-5">
              <h2 className="mb-4 text-sm font-bold text-foreground">Récapitulatif</h2>

              <ul className="space-y-2.5">
                {items.map((i) => (
                  <li key={i.productId} className="flex items-start justify-between gap-3 text-sm">
                    <span className="text-muted leading-snug">
                      {i.name}
                      <span className="font-medium text-foreground"> × {i.quantity}</span>
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums text-foreground">
                      {formatPrice(i.price * i.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2 border-t border-border-2 pt-4 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Sous-total</span>
                  <span className="tabular-nums text-foreground">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Livraison</span>
                  <span className="tabular-nums text-foreground">{formatPrice(DELIVERY_FEE)}</span>
                </div>
              </div>

              <div className="mt-3 flex justify-between border-t border-border-2 pt-3">
                <span className="font-bold text-foreground">Total</span>
                <span className="text-xl font-bold text-brand-600 tabular-nums">
                  {formatPrice(total)}
                </span>
              </div>

              <div className="mt-4 rounded-lg bg-brand-50 p-3 text-xs text-brand-700">
                💳 Paiement à la livraison — aucune carte requise.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
