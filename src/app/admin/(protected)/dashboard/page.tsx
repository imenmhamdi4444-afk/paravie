import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { LeafDecoration } from "@/components/LeafDecoration";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [productCount, orderCount, pendingCount, recentOrders, totalRevenue] =
    await Promise.all([
      prisma.product.count(),
      prisma.order.count(),
      prisma.order.count({ where: { status: "PENDING" } }),
      prisma.order.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        include: { items: { include: { product: true } } },
      }),
      prisma.order.aggregate({ _sum: { total: true } }),
    ]);

  const revenue = totalRevenue._sum.total ?? 0;

  const stats = [
    { label: "Produits",          value: productCount,       href: "/admin/produits" },
    { label: "Commandes",         value: orderCount,         href: "/admin/commandes" },
    { label: "En attente",        value: pendingCount,       href: "/admin/commandes" },
    { label: "Chiffre d'affaires", value: formatPrice(revenue), href: "/admin/commandes" },
  ];

  return (
    <div className="relative">
      {/* Decorative leaves */}
      <div className="absolute top-20 right-10 pointer-events-none opacity-25">
        <LeafDecoration size={40} />
      </div>
      <div className="absolute bottom-40 left-8 pointer-events-none opacity-20">
        <LeafDecoration size={36} style={{ transform: "rotate(-30deg)" }} />
      </div>
      <div className="absolute top-1/2 right-20 pointer-events-none opacity-15">
        <LeafDecoration size={48} style={{ transform: "rotate(45deg)" }} />
      </div>

      <AdminPageHeader
        title="Tableau de bord"
        description="Vue d'ensemble de votre parapharmacie"
      />

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 relative">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}
            style={{ borderLeft: "4px solid #229966", background: "linear-gradient(135deg, rgba(212,240,230,0.6) 0%, #ffffff 100%)" }}
            className="card p-6 hover:shadow-md transition">
            <p className="text-xs font-semibold uppercase tracking-wide text-c-muted">{s.label}</p>
            <p className="mt-4 text-3xl lg:text-4xl font-bold" style={{ color: "#229966" }}>{s.value}</p>
          </Link>
        ))}
      </div>

      {/* Recent orders table */}
      <div className="mt-12 card overflow-hidden relative">
        <div className="absolute top-4 right-8 pointer-events-none opacity-15">
          <LeafDecoration size={20} style={{ transform: "rotate(-20deg)" }} />
        </div>
        <div className="flex items-center justify-between border-b-2 px-6 py-5"
          style={{ background: "#d4f0e6", borderBottomColor: "#229966" }}>
          <h2 className="text-lg font-bold" style={{ color: "#0d5a3a" }}>Commandes récentes</h2>
          <Link href="/admin/commandes" className="text-sm font-medium hover:opacity-70" style={{ color: "#229966" }}>
            Voir tout →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead style={{ background: "#d4f0e6", borderBottom: "1px solid #99ddcc" }}>
              <tr>
                {["Client", "Téléphone", "Articles", "Total", "Statut", "Date"].map((h) => (
                  <th key={h} className="px-6 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: "#0d5a3a" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-c-border-lt">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-c-muted">
                    Aucune commande pour le moment.
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-c-bg/50 transition">
                    <td className="px-6 py-4 font-medium text-c-text">
                      {order.firstName} {order.lastName}
                    </td>
                    <td className="px-6 py-4">
                      <a href={`tel:${order.phone}`}
                        className="font-medium text-c-green hover:text-c-green-dark">
                        {order.phone}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-c-muted">
                      {order.items.reduce((s, i) => s + i.quantity, 0)} art.
                    </td>
                    <td className="px-6 py-4 font-medium text-c-green">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-6 py-4 text-c-muted text-xs">
                      {new Date(order.createdAt).toLocaleDateString("fr-TN")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
