import { ReactNode } from "react";
import { LeafDecoration } from "@/components/LeafDecoration";

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b-2 border-b-c-green pb-6 relative">
      <div className="flex-1">
        <h1 className="text-3xl font-bold text-c-text">{title}</h1>
        {description && (
          <p className="mt-2 text-sm text-c-muted">{description}</p>
        )}
      </div>
      {action && <div className="flex items-center">{action}</div>}
      
      {/* Decorative leaf accent */}
      <div className="absolute -bottom-3 left-1/2 pointer-events-none opacity-12">
        <LeafDecoration size={14} />
      </div>
    </div>
  );
}
