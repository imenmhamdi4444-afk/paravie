"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { OrdersTable } from "@/components/admin/OrdersTable";
import { PageLoader } from "@/components/ui/Loaders";
import { LeafDecoration } from "@/components/LeafDecoration";
import { ORDER_STATUSES } from "@/lib/constants";
import type { Order } from "@/lib/types";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/admin/orders");
    setOrders(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchStatus = statusFilter === "ALL" || o.status === statusFilter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        `${o.firstName} ${o.lastName}`.toLowerCase().includes(q) ||
        o.phone.includes(q) ||
        o.city.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [orders, search, statusFilter]);

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  }

  const pendingCount = orders.filter((o) => o.status === "PENDING").length;

  if (loading) {
    return <PageLoader label="Chargement des commandes..." />;
  }

  return (
    <div className="relative">
      {/* Decorative leaves */}
      <div className="absolute top-12 right-16 pointer-events-none opacity-15">
        <LeafDecoration size={30} style={{ transform: "rotate(-20deg)" }} />
      </div>
      <div className="absolute top-1/2 left-8 pointer-events-none opacity-10">
        <LeafDecoration size={26} style={{ transform: "rotate(40deg)" }} />
      </div>
      <div className="absolute bottom-32 right-24 pointer-events-none opacity-12">
        <LeafDecoration size={24} style={{ transform: "rotate(-60deg)" }} />
      </div>

      <AdminPageHeader
        title="Commandes"
        description={
          pendingCount > 0
            ? `${pendingCount} commande(s) en attente — contactez les clients par téléphone`
            : `${orders.length} commande(s) au total`
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap relative">
        <input
          type="search"
          placeholder="Rechercher client, téléphone, ville..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-c-border bg-white px-4 py-3 text-base shadow-sm outline-none focus:border-c-green focus:ring-2 focus:ring-c-green/10 sm:py-2.5 sm:text-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="min-h-11 w-full rounded-lg border border-c-border bg-white px-4 py-3 text-base shadow-sm outline-none focus:border-c-green sm:w-auto sm:py-2.5 sm:text-sm"
        >
          <option value="ALL">Tous les statuts</option>
          {Object.entries(ORDER_STATUSES).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <div className="absolute -bottom-16 right-0 pointer-events-none opacity-10">
          <LeafDecoration size={18} style={{ transform: "rotate(25deg)" }} />
        </div>
      </div>

      <OrdersTable
        orders={filtered}
        expandedId={expandedId}
        onToggleExpand={(id) =>
          setExpandedId(expandedId === id ? null : id)
        }
        onUpdateStatus={updateStatus}
      />
    </div>
  );
}
