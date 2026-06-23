"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/CartContext";

type AddToCartButtonProps = {
  productId: string;
  name: string;
  price: number;
  image?: string | null;
  disabled?: boolean;
};

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

export function AddToCartButton({
  productId,
  name,
  price,
  image,
  disabled,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const router = useRouter();

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        addItem({ productId, name, price, image });
        router.push("/panier");
      }}
      className="btn-primary w-full !py-3.5 !text-base disabled:cursor-not-allowed disabled:opacity-50 disabled:!transform-none disabled:!shadow-none"
    >
      <CartIcon />
      {disabled ? "Rupture de stock" : "Ajouter au panier"}
    </button>
  );
}
