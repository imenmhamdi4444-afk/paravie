import Image from "next/image";
import Link from "next/link";
import { ProductCardActions } from "@/components/ProductCardActions";
import { formatPrice } from "@/lib/format";

type Props = {
  id: string;
  name: string;
  price: number;
  image?: string | null;
  category?: string;
  inStock?: boolean;
};

export function ProductCard({ id, name, price, image, category, inStock = true }: Props) {
  return (
    <article className="product-card group">
      <Link href={`/produit/${id}`} tabIndex={-1} aria-hidden>
        <div className="product-img-wrap aspect-square bg-c-bg relative overflow-hidden">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, 25vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.75"
                className="h-14 w-14 text-c-border-lt" aria-hidden>
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M3 9h18M9 21V9"/>
              </svg>
            </div>
          )}

          {!inStock && (
            <div className="absolute inset-x-0 bottom-0 bg-c-red/90 py-2 text-center text-xs font-bold text-white">
              Rupture de stock
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {category && (
          <span className="text-[0.65rem] font-bold uppercase tracking-wider text-c-green">
            {category}
          </span>
        )}
        <Link href={`/produit/${id}`}>
          <h3 className="mt-1.5 line-clamp-2 text-[0.8rem] font-semibold leading-snug text-c-text hover:text-c-green-accent transition-colors">
            {name}
          </h3>
        </Link>
        <p className="mt-2 text-sm font-bold text-c-green">
          {formatPrice(price)}
        </p>
        <ProductCardActions
          productId={id}
          name={name}
          price={price}
          image={image}
          inStock={inStock}
        />
      </div>
    </article>
  );
}
