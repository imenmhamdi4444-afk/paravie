import { Fragment } from "react";
import { ORDER_STATUSES } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { buildWhatsAppOrderLink } from "@/lib/whatsapp";
import { StatusBadge } from "./StatusBadge";
import type { Order } from "@/lib/types";

type Props = {
  orders: Order[];
  expandedId: string | null;
  onToggleExpand: (id: string) => void;
  onUpdateStatus: (id: string, status: string) => void;
};

export function OrdersTable({ orders, expandedId, onToggleExpand, onUpdateStatus }: Props) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto overscroll-x-contain">
        <p className="border-b border-c-border-lt px-5 py-2 text-xs text-c-muted md:hidden">
          Faites défiler pour voir toutes les colonnes →
        </p>
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead style={{ background: "#229966", borderBottom: "2px solid #0d5a3a" }}>
            <tr>
              {["Réf.", "Client", "Téléphone", "Ville", "Total", "Date", "Statut", "Détails", "Contact"].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-white">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-c-border-lt">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-5 py-12 text-center text-sm text-c-muted">
                  Aucune commande trouvée.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <Fragment key={order.id}>
                  <tr className="hover:bg-c-bg/50 transition">
                    <td className="px-5 py-3.5 font-mono text-xs text-c-muted">
                      {order.id.slice(0, 8)}…
                    </td>
                    <td className="px-5 py-3.5 font-medium text-c-text">
                      {order.firstName} {order.lastName}
                    </td>
                    <td className="px-5 py-3.5">
                      <a href={`tel:${order.phone}`}
                        className="font-medium text-c-green hover:text-c-green-dark">
                        {order.phone}
                      </a>
                    </td>
                    <td className="px-5 py-3.5 text-c-text-2">{order.city}</td>
                    <td className="px-5 py-3.5 font-semibold text-c-green">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-c-muted">
                      {new Date(order.createdAt).toLocaleDateString("fr-TN")}
                      <br />
                      {new Date(order.createdAt).toLocaleTimeString("fr-TN", {
                        hour: "2-digit", minute: "2-digit",
                      })}
                    </td>
                    <td className="px-5 py-3.5">
                      <select
                        value={order.status}
                        onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                        className="rounded border border-c-border bg-white px-2 py-1.5 text-xs text-c-text outline-none transition focus:border-c-green focus:ring-1 focus:ring-c-green/20"
                      >
                        {Object.entries(ORDER_STATUSES).map(([key, label]) => (
                          <option key={key} value={key}>{label}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-3.5">
                      <button type="button"
                        onClick={() => onToggleExpand(order.id)}
                        className="text-xs font-medium text-c-green hover:text-c-green-dark">
                        {expandedId === order.id ? "Masquer" : "Voir"}
                      </button>
                    </td>
                    <td className="px-5 py-3.5">
                      <a
                        href={buildWhatsAppOrderLink(order.phone, order)}
                        target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded bg-[#25d366] px-2.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
                      >
                        {/* WhatsApp icon */}
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden>
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.542 5.879L0 24l6.305-1.657A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.846 0-3.574-.478-5.078-1.314l-.364-.217-3.742.983 1.001-3.656-.238-.378A9.941 9.941 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                        </svg>
                        WA
                      </a>
                    </td>
                  </tr>

                  {expandedId === order.id && (
                    <tr style={{ background: "rgba(212,240,230,0.4)" }}>
                      <td colSpan={9} className="px-5 py-4">
                        <OrderDetails order={order} />
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrderDetails({ order }: { order: Order }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-c-muted">
          Livraison
        </p>
        <p className="text-sm text-c-text">{order.address}, {order.city}</p>
        {order.notes && (
          <p className="mt-2 text-sm italic text-c-muted">Note : {order.notes}</p>
        )}
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-c-muted">
          Produits
        </p>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-c-muted">
              <th className="pb-1.5">Article</th>
              <th className="pb-1.5">Qté</th>
              <th className="pb-1.5 text-right">Prix</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-c-border-lt">
            {order.items.map((item, i) => (
              <tr key={i}>
                <td className="py-1.5">{item.product.name}</td>
                <td className="py-1.5 text-c-muted">{item.quantity}</td>
                <td className="py-1.5 text-right">{formatPrice(item.price * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-c-border-lt text-c-muted">
              <td colSpan={2} className="pt-2">Sous-total</td>
              <td className="pt-2 text-right">{formatPrice(order.subtotal)}</td>
            </tr>
            <tr className="text-c-muted">
              <td colSpan={2}>Livraison</td>
              <td className="text-right">{formatPrice(order.deliveryFee)}</td>
            </tr>
            <tr className="font-bold text-c-text">
              <td colSpan={2}>Total</td>
              <td className="text-right text-c-green">{formatPrice(order.total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
