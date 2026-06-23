"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import type { Category, ProductFormData } from "@/lib/types";

type ProductModalProps = {
  open: boolean;
  editing: boolean;
  form: ProductFormData;
  categories: Category[];
  saving: boolean;
  onClose: () => void;
  onChange: (form: ProductFormData) => void;
  onSubmit: (e: FormEvent) => void;
};

export function ProductModal({
  open,
  editing,
  form,
  categories,
  saving,
  onClose,
  onChange,
  onSubmit,
}: ProductModalProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  if (!open) return null;

  async function handleFileUpload(file: File) {
    setUploading(true);
    setUploadError("");

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
    const data = await res.json();

    if (!res.ok) {
      setUploadError(data.error ?? "Erreur upload");
      setUploading(false);
      return;
    }

    onChange({ ...form, image: data.url });
    setUploading(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-bold text-slate-900">
          {editing ? "Modifier le produit" : "Nouveau produit"}
        </h2>
        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Nom *</label>
            <input
              required
              value={form.name}
              onChange={(e) => onChange({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Prix (DT) *
              </label>
              <input
                required
                type="number"
                step="0.001"
                value={form.price}
                onChange={(e) => onChange({ ...form, price: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Catégorie *
              </label>
              <select
                required
                value={form.categoryId}
                onChange={(e) =>
                  onChange({ ...form, categoryId: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                onChange({ ...form, description: e.target.value })
              }
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Image du produit
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(file);
              }}
              className="mt-1 w-full text-sm"
            />
            <p className="mt-1 text-xs text-slate-500">
              Ou collez une URL ci-dessous (max 5 Mo)
            </p>
            <input
              type="url"
              placeholder="https://..."
              value={form.image}
              onChange={(e) => onChange({ ...form, image: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
            {uploading && (
              <p className="mt-1 text-sm text-teal-600">Upload en cours...</p>
            )}
            {uploadError && (
              <p className="mt-1 text-sm text-red-600">{uploadError}</p>
            )}
            {form.image && (
              <div className="relative mt-2 h-24 w-24 overflow-hidden rounded-lg border">
                <Image
                  src={form.image}
                  alt="Aperçu"
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
            )}
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.inStock}
              onChange={(e) => onChange({ ...form, inStock: e.target.checked })}
            />
            En stock
          </label>
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-11 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 sm:w-auto"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="min-h-11 w-full rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50 sm:w-auto"
            >
              {saving ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
