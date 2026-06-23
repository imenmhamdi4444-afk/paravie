"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductModal } from "@/components/admin/ProductModal";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { PageLoader } from "@/components/ui/Loaders";
import { LeafDecoration } from "@/components/LeafDecoration";
import {
  EMPTY_PRODUCT_FORM,
  type Category,
  type Product,
  type ProductFormData,
} from "@/lib/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductFormData>(EMPTY_PRODUCT_FORM);
  const [saving, setSaving] = useState(false);

  async function load() {
    const [prodRes, catRes] = await Promise.all([
      fetch("/api/admin/products"),
      fetch("/api/categories"),
    ]);
    setProducts(await prodRes.json());
    setCategories(await catRes.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q),
    );
  }, [products, search]);

  function openCreate() {
    setEditingId(null);
    setForm({ ...EMPTY_PRODUCT_FORM, categoryId: categories[0]?.id ?? "" });
    setShowModal(true);
  }

  function openEdit(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description ?? "",
      price: String(product.price),
      image: product.image ?? "",
      categoryId: product.categoryId,
      inStock: product.inStock,
    });
    setShowModal(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: form.name,
      description: form.description || null,
      price: form.price,
      image: form.image || null,
      categoryId: form.categoryId,
      inStock: form.inStock,
    };

    const url = editingId
      ? `/api/admin/products/${editingId}`
      : "/api/admin/products";

    await fetch(url, {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);
    setShowModal(false);
    load();
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Supprimer « ${name} » ?`)) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    load();
  }

  async function toggleStock(product: Product) {
    await fetch(`/api/admin/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inStock: !product.inStock }),
    });
    load();
  }

  if (loading) {
    return <PageLoader label="Chargement des produits..." />;
  }

  return (
    <div className="relative">
      {/* Decorative leaves */}
      <div className="absolute top-8 right-12 pointer-events-none opacity-15">
        <LeafDecoration size={32} style={{ transform: "rotate(30deg)" }} />
      </div>
      <div className="absolute top-1/3 left-6 pointer-events-none opacity-10">
        <LeafDecoration size={24} style={{ transform: "rotate(-45deg)" }} />
      </div>
      <div className="absolute bottom-20 right-20 pointer-events-none opacity-12">
        <LeafDecoration size={28} style={{ transform: "rotate(60deg)" }} />
      </div>

      <AdminPageHeader
        title="Produits"
        description={`${products.length} produit(s) au catalogue`}
        action={
          <button
            type="button"
            onClick={openCreate}
            className="btn-primary"
          >
            + Ajouter un produit
          </button>
        }
      />

      <div className="mb-4 relative">
        <input
          type="search"
          placeholder="Rechercher un produit ou une catégorie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-md border border-c-border bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-c-green focus:ring-2 focus:ring-c-green/10 sm:max-w-md"
        />
        <div className="absolute -right-20 top-0 pointer-events-none opacity-10">
          <LeafDecoration size={18} />
        </div>
      </div>

      <ProductsTable
        products={filtered}
        onEdit={openEdit}
        onDelete={handleDelete}
        onToggleStock={toggleStock}
      />

      <ProductModal
        open={showModal}
        editing={!!editingId}
        form={form}
        categories={categories}
        saving={saving}
        onClose={() => setShowModal(false)}
        onChange={setForm}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
