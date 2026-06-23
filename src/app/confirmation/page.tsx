import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { DELIVERY_FEE } from "@/lib/constants";
import { LeafPattern } from "@/components/LeafDecoration";

type SearchParams = Promise<{ id?: string }>;

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { id } = await searchParams;

  const order = id
    ? await prisma.order.findUnique({
        where: { id },
        include: { items: { include: { product: true } } },
      })
    : null;

  return (
    <div className="min-h-screen bg-c-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <div className="mx-auto max-w-2xl px-4 py-16 relative z-10">

        <div className="flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-c-green shadow-lg" style={{ boxShadow: "0 8px 24px rgba(34,153,102,0.35)" }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10" aria-hidden>
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold text-c-text sm:text-4xl">
            Commande enregistrée !
          </h1>

          <p className="mt-3 max-w-sm text-sm leading-relaxed text-c-muted">
            Merci pour votre confiance. Notre équipe vous contactera très bientôt
            pour confirmer la livraison. Paiement de{" "}
            <strong className="text-c-text">{formatPrice(order?.total ?? DELIVERY_FEE)}</strong>{" "}
            à la réception.
          </p>
        </div>

        {order && (
          <div className="card mt-8 overflow-hidden">
            <div className="border-b border-c-green-mid px-5 py-3" style={{ background: "#d4f0e6" }}>
              <p className="text-xs font-bold uppercase tracking-wider text-c-green-dark">
                Détails de la commande
              </p>
            </div>

            <div className="p-5 space-y-4 text-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-c-subtle mb-1">
                    Référence
                  </p>
                  <p className="font-mono text-xs text-c-text break-all">{order.id}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-c-subtle mb-1">
                    Client
                  </p>
                  <p className="font-medium text-c-text">
                    {order.firstName} {order.lastName}
                  </p>
                  <p className="text-c-muted">{order.phone}</p>
                </div>
              </div>

              <div className="border-t border-c-border-lt pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-c-subtle mb-1">
                  Adresse
                </p>
                <p className="text-c-text">{order.address}, {order.city}</p>
              </div>

              <div className="border-t border-c-border-lt pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-c-subtle mb-2">
                  Articles
                </p>
                <ul className="space-y-1.5">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between gap-3">
                      <span className="text-c-muted">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-c-text tabular-nums">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-c-border-lt pt-3 font-bold">
                  <span>Total</span>
                  <span className="text-c-green tabular-nums">{formatPrice(order.total)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 card p-5">
          <h2 className="mb-3 text-sm font-bold text-c-text">Prochaines étapes</h2>
          <div className="space-y-3">
            {[
              { num: "1", text: "Notre équipe reçoit votre commande" },
              { num: "2", text: "Nous vous appelons pour confirmer la livraison" },
              { num: "3", text: "Vous payez à la réception de votre colis" },
            ].map((step) => (
              <div key={step.num} className="flex items-center gap-3">
                <span className="step-num">{step.num}</span>
                <p className="text-sm text-c-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/catalogue" className="btn-primary">
            Continuer mes achats
          </Link>
          <Link href="/" className="btn-outline">
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
