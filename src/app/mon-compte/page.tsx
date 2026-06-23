"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/format";
import { ORDER_STATUSES } from "@/lib/constants";
import { LeafPattern } from "@/components/LeafDecoration";
import type { SafeUser } from "@/lib/auth";

type Order = {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  items: { quantity: number; product: { name: string } }[];
};

export default function MonComptePage() {
  const router = useRouter();
  const [user, setUser] = useState<SafeUser | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      const [userRes, ordersRes] = await Promise.all([
        fetch("/api/auth/profile"),
        fetch("/api/orders/mine"),
      ]);

      if (!userRes.ok) {
        router.push("/connexion");
        return;
      }

      const userData = await userRes.json();
      setUser(userData.user);

      if (ordersRes.ok) {
        setOrders(await ordersRes.json());
      }
      setLoading(false);
    }
    load();
  }, [router]);

  async function handleProfileSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: form.get("firstName"),
        lastName: form.get("lastName"),
        phone: form.get("phone"),
        address: form.get("address"),
        city: form.get("city"),
      }),
    });

    if (res.ok) {
      const data = await res.json();
      setUser(data.user);
      setMessage("Profil mis à jour");
    }
    setSaving(false);
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  if (loading || !user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-gray-500">
        Chargement...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-c-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <div className="mx-auto max-w-3xl px-4 py-10 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mon compte</h1>
            <p className="mt-1 text-gray-600">
              Bonjour {user.firstName}, bienvenue dans votre espace client.
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
          >
            Déconnexion
          </button>
        </div>

        <div className="mt-8 grid gap-6">
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-gray-900">Mes informations</h2>
            <form onSubmit={handleProfileSubmit} className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Prénom</label>
                  <input
                    name="firstName"
                    defaultValue={user.firstName}
                    required
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nom</label>
                  <input
                    name="lastName"
                    defaultValue={user.lastName}
                    required
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  value={user.email}
                  disabled
                  className="mt-1 w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-2.5 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Téléphone</label>
                <input
                  name="phone"
                  defaultValue={user.phone ?? ""}
                  className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Adresse</label>
                <input
                  name="address"
                  defaultValue={user.address ?? ""}
                  className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Ville</label>
                <input
                  name="city"
                  defaultValue={user.city ?? ""}
                  className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5"
                />
              </div>
              {message && <p className="text-sm text-c-green">{message}</p>}
              <button
                type="submit"
                disabled={saving}
                className="btn-primary"
              >
                {saving ? "Enregistrement..." : "Enregistrer"}
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Mes commandes</h2>
              <Link href="/catalogue" className="text-sm text-c-green hover:underline">
                Commander →
              </Link>
            </div>
            {orders.length === 0 ? (
              <p className="mt-4 text-sm text-gray-500">
                Aucune commande pour le moment.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-gray-100">
                {orders.map((order) => (
                  <li key={order.id} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-medium text-gray-900">
                          {formatPrice(order.total)}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleString("fr-TN")}
                        </p>
                      </div>
                      <span className="rounded-full bg-c-green-light px-3 py-1 text-xs font-medium text-c-green">
                        {ORDER_STATUSES[order.status as keyof typeof ORDER_STATUSES] ?? order.status}
                      </span>
                    </div>
                    <p className="mt-2 break-words text-sm text-gray-600">
                      {order.items
                        .map((i) => `${i.product.name} × ${i.quantity}`)
                        .join(", ")}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
