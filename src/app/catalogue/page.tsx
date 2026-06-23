import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getCatalogueProducts, getCategories } from "@/lib/data";
import { LeafPattern } from "@/components/LeafDecoration";

type SearchParams = Promise<{ categorie?: string; q?: string }>;

export const revalidate = 60;

export default async function CataloguePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { categorie, q } = await searchParams;
  const [categories, products] = await Promise.all([
    getCategories(),
    getCatalogueProducts(categorie, q),
  ]);
  const currentCat = categories.find((c) => c.slug === categorie);

  return (
    <div className="min-h-screen bg-c-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>

      {/* Header */}
      <div className="border-b border-c-border bg-c-white relative z-10">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <nav className="mb-1 flex items-center gap-1.5 text-xs text-c-muted">
            <Link href="/" className="hover:text-c-green transition">Accueil</Link>
            <span>/</span>
            {currentCat ? (
              <>
                <Link href="/catalogue" className="hover:text-c-green transition">Catalogue</Link>
                <span>/</span>
                <span className="text-c-text">{currentCat.name}</span>
              </>
            ) : (
              <span className="text-c-text">Catalogue</span>
            )}
          </nav>
          <h1 className="page-title">{currentCat?.name ?? "Catalogue"}</h1>
          <p className="mt-1 text-sm text-c-muted">
            {products.length} produit{products.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {/* Search */}
        <form className="mb-5 flex gap-2">
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
              strokeLinecap="round"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-c-subtle"
              aria-hidden>
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              type="search" name="q" defaultValue={q ?? ""}
              placeholder="Rechercher un produit..."
              className="input-field pl-9"
            />
          </div>
          <button type="submit" className="btn-primary shrink-0">
            Rechercher
          </button>
        </form>

        {/* Category filter */}
        <div className="mb-6 flex flex-wrap gap-2">
          <Link href="/catalogue" scroll={false}
            className={`tab ${!categorie ? "tab-active" : ""}`}>
            Tous
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/catalogue?categorie=${cat.slug}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
              scroll={false}
              className={`tab ${categorie === cat.slug ? "tab-active" : ""}`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="card flex flex-col items-center py-16 text-center">
            <p className="text-sm font-semibold text-c-text">Aucun produit trouvé</p>
            <p className="mt-1 text-sm text-c-muted">
              Essayez d&apos;autres termes ou réinitialisez les filtres.
            </p>
            <Link href="/catalogue" className="btn-primary mt-5">
              Réinitialiser
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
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
        )}
      </div>
    </div>
  );
}
