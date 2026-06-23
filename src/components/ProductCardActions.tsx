"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";

type Props = {
  productId: string;
  name: string;
  price: number;
  image?: string | null;
  inStock?: boolean;
};

export function ProductCardActions({ productId, name, price, image, inStock = true }: Props) {
  const { addItem } = useCart();

  return (
    <div className="mt-2.5 flex gap-1.5">
      <Link
        href={`/produit/${productId}`}
        className="flex h-8 flex-1 items-center justify-center rounded border border-c-border text-xs font-medium text-c-muted transition hover:border-c-green hover:text-c-green"
      >
        Voir
      </Link>
      <button
        type="button"
        disabled={!inStock}
        onClick={() => addItem({ productId, name, price, image })}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-c-green text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label={inStock ? "Ajouter au panier" : "Rupture"}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
          strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden>
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
      </button>
    </div>
  );
}
