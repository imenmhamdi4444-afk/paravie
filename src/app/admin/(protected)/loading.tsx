import { TableSkeleton } from "@/components/ui/Loaders";

export default function AdminLoading() {
  return (
    <div>
      <div className="mb-6 h-9 w-56 animate-pulse rounded-lg bg-slate-100" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl bg-slate-100" />
        ))}
      </div>
      <div className="mt-8">
        <TableSkeleton rows={6} />
      </div>
    </div>
  );
}
