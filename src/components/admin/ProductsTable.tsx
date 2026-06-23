import Image from "next/image";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

type Props = {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string, name: string) => void;
  onToggleStock: (product: Product) => void;
};

export function ProductsTable({ products, onEdit, onDelete, onToggleStock }: Props) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto overscroll-x-contain">
        <p className="border-b border-c-border-lt px-5 py-2 text-xs text-c-muted md:hidden">
          Faites défiler pour voir toutes les colonnes →
        </p>
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead style={{ background: "#229966", borderBottom: "2px solid #0d5a3a" }}>
            <tr>
              {["Image", "Produit", "Catégorie", "Prix", "Stock", "Actions"].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-white">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-c-border-lt">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-sm text-c-muted">
                  Aucun produit trouvé.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="hover:bg-c-bg/50 transition">
                  <td className="px-5 py-3">
                    <div className="relative h-11 w-11 overflow-hidden rounded-md bg-c-bg border border-c-border-lt">
                      {p.image ? (
                        <Image src={p.image} alt={p.name} fill className="object-cover" sizes="44px" />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="0.75" className="h-6 w-6 text-c-border-lt" aria-hidden>
                            <rect x="3" y="3" width="18" height="18" rx="2"/>
                          </svg>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-c-text">{p.name}</p>
                    {p.description && (
                      <p className="mt-0.5 line-clamp-1 text-xs text-c-muted">
                        {p.description}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <span className="rounded bg-c-green-light px-2 py-0.5 text-xs font-medium text-c-green">
                      {p.category.name}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-semibold text-c-text">
                    {formatPrice(p.price)}
                  </td>
                  <td className="px-5 py-3">
                    <button
                      type="button"
                      onClick={() => onToggleStock(p)}
                      className={p.inStock ? "badge-in cursor-pointer" : "badge-out cursor-pointer"}
                    >
                      {p.inStock ? "En stock" : "Rupture"}
                    </button>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => onEdit(p)}
                        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#0d5a3a"; (e.currentTarget as HTMLButtonElement).style.color = "#d4f0e6"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#d4f0e6"; (e.currentTarget as HTMLButtonElement).style.color = "#0d5a3a"; }}
                        style={{ background: "#d4f0e6", color: "#0d5a3a" }}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition">
                        <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" stroke="currentColor" strokeWidth="2"><path d="M11.5 2.5l2 2-8 8H3.5v-2l8-8z"/></svg>
                        Modifier
                      </button>
                      <button type="button" onClick={() => onDelete(p.id, p.name)}
                        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#dc2626"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#fef2f2"; (e.currentTarget as HTMLButtonElement).style.color = "#dc2626"; }}
                        style={{ background: "#fef2f2", color: "#dc2626" }}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition">
                        <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" stroke="currentColor" strokeWidth="2"><path d="M3 4h10M6 4V3h4v1M5 4v8h6V4"/></svg>
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
