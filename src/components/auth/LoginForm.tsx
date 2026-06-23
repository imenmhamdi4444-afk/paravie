"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export function LoginForm() {
  const router = useRouter();
  const { refreshAuth } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Erreur de connexion");
      setLoading(false);
      return;
    }

    const data = await res.json();
    await refreshAuth();
    if (data.role === "admin") {
      router.push("/admin/dashboard");
    } else {
      router.push("/mon-compte");
    }
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 input-field"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="mt-1 input-field"
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary mt-2 w-full"
      >
        {loading ? "Connexion..." : "Se connecter"}
      </button>
      <p className="text-center text-sm text-c-gray-500">
        Pas de compte ?{" "}
        <Link href="/inscription" className="font-semibold text-c-green hover:text-c-green-dark">
          Créer un compte
        </Link>{" "}
        <span className="text-c-muted">(optionnel)</span>
      </p>
    </form>
  );
}
