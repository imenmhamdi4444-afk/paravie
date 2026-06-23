import { ProductGridSkeleton } from "@/components/ui/Loaders";

export default function CatalogueLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="h-9 w-40 animate-pulse rounded-lg bg-gray-100" />
      <div className="mt-3 h-5 w-80 max-w-full animate-pulse rounded bg-gray-100" />
      <div className="mt-6 h-11 animate-pulse rounded-xl bg-gray-100" />
      <div className="mt-6 flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-8 w-24 animate-pulse rounded-full bg-gray-100" />
        ))}
      </div>
      <div className="mt-8">
        <ProductGridSkeleton count={12} />
      </div>
    </div>
  );
}
