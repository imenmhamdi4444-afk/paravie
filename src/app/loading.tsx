import { ProductGridSkeleton } from "@/components/ui/Loaders";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="h-9 w-48 animate-pulse rounded-lg bg-gray-100" />
      <div className="mt-3 h-5 w-96 max-w-full animate-pulse rounded bg-gray-100" />
      <div className="mt-8">
        <ProductGridSkeleton count={8} />
      </div>
    </div>
  );
}
