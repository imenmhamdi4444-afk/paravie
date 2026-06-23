"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";

const NAV = [
  { href: "/admin/dashboard",   label: "Tableau de bord" },
  { href: "/admin/produits",    label: "Produits" },
  { href: "/admin/categories",  label: "Catégories" },
  { href: "/admin/commandes",   label: "Commandes" },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
      strokeLinecap="round" className="h-5 w-5" aria-hidden>
      {open
        ? <><path d="M6 6l12 12"/><path d="M18 6L6 18"/></>
        : <><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></>}
    </svg>
  );
}

export function AdminNav() {
  const pathname = usePathname();
  const router   = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setOpen(false);
    router.push("/connexion");
    router.refresh();
  }

  return (
    <header style={{ background: "#f0faf5", borderBottom: "1px solid #c8e8d8" }} className="sticky top-0 z-50 shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">

        <Logo variant="dark" href="/admin/dashboard" />

        <nav className="hidden items-center gap-2 md:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}
              style={pathname === item.href
                ? { background: "#d4f0e6", color: "#0d5a3a", fontWeight: 700 }
                : { color: "#2d3d38" }
              }
              className="text-sm px-3 py-1.5 rounded-md transition-all hover:text-c-green">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/" className="hidden text-sm font-medium text-c-muted transition hover:text-c-green md:block">
            ← Voir le site
          </Link>
          <button type="button" onClick={logout}
            className="hidden rounded px-4 py-2 text-sm font-medium text-c-text border border-c-border hover:bg-c-green-light hover:text-c-green md:block transition">
            Déconnexion
          </button>

          <button type="button"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-c-border text-c-text md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fermer" : "Menu"}>
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open && (
        <>
          <button type="button" className="fixed inset-0 z-40 bg-black/25 md:hidden" onClick={() => setOpen(false)} aria-label="Fermer" />
          <nav style={{ background: "#f0faf5", borderTop: "1px solid #c8e8d8" }} className="relative z-50 px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                  style={pathname === item.href
                    ? { background: "#d4f0e6", color: "#0d5a3a", fontWeight: 600 }
                    : { color: "#5a6b65" }
                  }
                  className="flex min-h-11 items-center rounded-md px-3 text-sm transition hover:text-c-green">
                  {item.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-c-border-lt" />
              <Link href="/" onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-md px-3 text-sm text-c-muted hover:bg-c-green-light hover:text-c-green transition">
                ← Voir le site
              </Link>
              <button type="button" onClick={logout}
                className="flex min-h-11 items-center rounded-md px-3 text-left text-sm text-c-muted hover:bg-c-green-light hover:text-c-green transition">
                Déconnexion
              </button>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
