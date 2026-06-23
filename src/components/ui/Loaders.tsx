export function PageLoader({ label = "Chargement..." }: { label?: string }) {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="flex items-center gap-3 text-slate-500">
        <span className="h-5 w-5 animate-spin rounded-full border-2 spinner-brand" />
        <span className="text-muted">{label}</span>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="animate-pulse space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-10 rounded-lg bg-slate-100" />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid animate-pulse grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-gray-100 bg-white p-3">
          <div className="aspect-square rounded-xl bg-gray-100" />
          <div className="mt-3 h-4 rounded bg-gray-100" />
          <div className="mt-2 h-4 w-2/3 rounded bg-gray-100" />
        </div>
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-4 py-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="aspect-square rounded-2xl bg-gray-100" />
        <div className="space-y-4">
          <div className="h-4 w-24 rounded bg-gray-100" />
          <div className="h-10 w-3/4 rounded bg-gray-100" />
          <div className="h-8 w-32 rounded bg-gray-100" />
          <div className="h-20 rounded bg-gray-100" />
          <div className="h-12 w-40 rounded-xl bg-gray-100" />
        </div>
      </div>
    </div>
  );
}
