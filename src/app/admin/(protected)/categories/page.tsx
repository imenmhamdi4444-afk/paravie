"use client";

import { FormEvent, useEffect, useState } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { PageLoader } from "@/components/ui/Loaders";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  _count: { products: number };
};

const EMPTY = { name: "", slug: "", description: "" };

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/admin/categories");
    setCategories(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY);
    setError("");
    setShowModal(true);
  }

  function openEdit(cat: Category) {
    setEditingId(cat.id);
    setForm({ name: cat.name, slug: cat.slug, description: cat.description ?? "" });
    setError("");
    setShowModal(true);
  }

  // Auto-generate slug from name
  function handleNameChange(name: string) {
    const slug = name
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    setForm((f) => ({ ...f, name, ...(editingId ? {} : { slug }) }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const url = editingId ? `/api/admin/categories/${editingId}` : "/api/admin/categories";
    const res = await fetch(url, {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Erreur");
      setSaving(false);
      return;
    }

    setSaving(false);
    setShowModal(false);
    load();
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Supprimer « ${name} » ?`)) return;
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json();
      alert(data.error ?? "Erreur");
      return;
    }
    load();
  }

  if (loading) return <PageLoader label="Chargement des catégories..." />;

  return (
    <div>
      <AdminPageHeader
        title="Catégories"
        description={`${categories.length} catégorie(s)`}
        action={
          <button type="button" onClick={openCreate} className="btn-primary">
            + Ajouter une catégorie
          </button>
        }
      />

      <div className="card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead style={{ background: "#229966", borderBottom: "2px solid #0d5a3a" }}>
            <tr>
              {["Nom", "Slug", "Description", "Produits", "Actions"].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-white">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-c-border-lt">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-sm text-c-muted">
                  Aucune catégorie.
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-c-bg/50 transition">
                  <td className="px-5 py-3 font-medium text-c-text">{cat.name}</td>
                  <td className="px-5 py-3 font-mono text-xs text-c-muted">{cat.slug}</td>
                  <td className="px-5 py-3 text-c-muted">{cat.description ?? "—"}</td>
                  <td className="px-5 py-3">
                    <span className="rounded bg-c-green-light px-2 py-0.5 text-xs font-medium text-c-green">
                      {cat._count.products} produit(s)
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => openEdit(cat)}
                        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#0d5a3a"; (e.currentTarget as HTMLButtonElement).style.color = "#d4f0e6"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#d4f0e6"; (e.currentTarget as HTMLButtonElement).style.color = "#0d5a3a"; }}
                        style={{ background: "#d4f0e6", color: "#0d5a3a" }}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition">
                        <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" stroke="currentColor" strokeWidth="2"><path d="M11.5 2.5l2 2-8 8H3.5v-2l8-8z"/></svg>
                        Modifier
                      </button>
                      <button type="button" onClick={() => handleDelete(cat.id, cat.name)}
                        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#dc2626"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#fef2f2"; (e.currentTarget as HTMLButtonElement).style.color = "#dc2626"; }}
                        style={{ background: "#fef2f2", color: "#dc2626" }}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition">
                        <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" stroke="currentColor" strokeWidth="2"><path d="M3 4h10M6 4V3h4v1M5 4v8h6V4"/></svg>
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="card w-full max-w-md p-6">
            <h2 className="mb-5 text-lg font-bold text-c-text">
              {editingId ? "Modifier la catégorie" : "Nouvelle catégorie"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="input-label">Nom *</label>
                <input
                  className="input-field"
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="input-label">Slug *</label>
                <input
                  className="input-field font-mono text-sm"
                  value={form.slug}
                  onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                  required
                  placeholder="ex: soins-visage"
                />
                <p className="mt-1 text-xs text-c-muted">Lettres minuscules, chiffres et tirets uniquement</p>
              </div>
              <div>
                <label className="input-label">Description</label>
                <input
                  className="input-field"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Optionnel"
                />
              </div>
              {error && <p className="text-sm text-c-red">{error}</p>}
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                  Annuler
                </button>
                <button type="submit" disabled={saving} className="btn-primary">
                  {saving ? "Enregistrement..." : editingId ? "Modifier" : "Créer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
