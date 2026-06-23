import { ORDER_STATUSES, type OrderStatus } from "@/lib/constants";

const cls: Record<string, string> = {
  PENDING:   "inline-flex items-center gap-2 rounded-full bg-c-amber-lt px-4 py-2 text-xs font-black text-c-amber border-2 border-c-amber/50 drop-shadow-md",
  CONTACTED: "inline-flex items-center gap-2 rounded-full bg-c-blue-lt px-4 py-2 text-xs font-black text-c-blue border-2 border-c-blue/50 drop-shadow-md",
  PREPARING: "inline-flex items-center gap-2 rounded-full bg-c-violet-lt px-4 py-2 text-xs font-black text-c-violet border-2 border-c-violet/50 drop-shadow-md",
  DELIVERED: "inline-flex items-center gap-2 rounded-full bg-c-green-light px-4 py-2 text-xs font-black text-c-green border-2 border-c-green/50 drop-shadow-md",
  CANCELLED: "inline-flex items-center gap-2 rounded-full bg-c-red-lt px-4 py-2 text-xs font-black text-c-red border-2 border-c-red/50 drop-shadow-md",
};

export function StatusBadge({ status }: { status: string }) {
  const label = ORDER_STATUSES[status as OrderStatus] ?? status;
  const icons: Record<string, string> = {
    PENDING: "⏱️",
    CONTACTED: "📞",
    PREPARING: "📦",
    DELIVERED: "✅",
    CANCELLED: "❌",
  };
  return (
    <span className={cls[status] ?? "badge-in"}>
      {icons[status] && <span className="text-sm">{icons[status]}</span>}
      {label}
    </span>
  );
}
