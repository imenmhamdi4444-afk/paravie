"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

const NAV = [
  { href: "/",          label: "Accueil" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/contact",   label: "Contact" },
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

export function Header() {
  const pathname = usePathname();
  const router   = useRouter();
  const { itemCount } = useCart();
  const { user, isAdmin, refreshAuth } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    await refreshAuth();
    router.push("/");
    router.refresh();
  }

  return (
    <header style={{ background: "#f0faf5", borderBottom: "1px solid #c8e8d8" }} className="sticky top-0 z-50 shadow-sm backdrop-blur-md relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-2 right-20 w-16 h-16 opacity-3 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-c-green w-full h-full" style={{ transform: 'rotate(45deg)' }}>
          <rect x="15" y="15" width="70" height="70" rx="20" ry="20" />
        </svg>
      </div>
      {/* Small teardrop shapes */}
      <div className="absolute top-5 left-5 w-2 h-3 opacity-3 pointer-events-none">
        <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
          <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
        </svg>
      </div>
      <div className="absolute bottom-3 right-10 w-2.5 h-4 opacity-2 pointer-events-none">
        <svg viewBox="0 0 10 15" fill="currentColor" className="text-c-green w-full h-full">
          <path d="M5 1 Q7 4 7 7 Q7 11 5 14 Q3 11 3 7 Q3 4 5 1 Z" />
        </svg>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">

        <Logo variant="dark" />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href}
              className={[
                "text-sm font-medium transition-colors",
                pathname === l.href
                  ? "font-bold text-c-green"
                  : "text-c-text hover:text-c-green",
              ].join(" ")}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">

          {/* Auth — desktop */}
          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                <Link href="/mon-compte"
                  className="text-sm font-medium text-c-text transition hover:text-c-green">
                  Mon compte
                </Link>
                <button type="button" onClick={logout}
                  className="text-sm font-medium text-c-text transition hover:text-c-green">
                  Déconnexion
                </button>
              </>
            ) : (
              <Link href="/connexion"
                className="btn-soft">
                Connexion
              </Link>
            )}
          </div>

          {/* Back to dashboard — only when logged in as admin */}
          {isAdmin && (
            <Link href="/admin/dashboard"
              className="btn-soft hidden sm:inline-flex text-xs px-3 py-2 whitespace-nowrap">
              Dashboard
            </Link>
          )}

          {/* Cart */}
          <Link href="/panier"
            className="relative flex h-11 items-center gap-2 rounded-full bg-white px-5 text-base font-bold text-c-green border-2 border-c-green transition hover:bg-c-green-light hover:border-c-green-dark hover:-translate-y-0.5 shadow-md hover:shadow-lg">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span className="inline">Panier</span>
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-c-green text-sm font-bold text-white shadow-lg">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </Link>

          {/* Hamburger */}
          <button type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-c-border text-c-text transition hover:bg-c-green-light hover:border-c-green md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fermer" : "Menu"}>
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <>
          <button type="button"
            className="fixed inset-0 z-40 bg-black/25 md:hidden"
            onClick={() => setOpen(false)} aria-label="Fermer" />
          <nav className="relative z-50 border-t border-c-border-lt bg-c-white px-4 py-3 shadow-md md:hidden">
            <div className="flex flex-col gap-0.5">
              {NAV.map((l) => (
                <Link key={l.href} href={l.href}
                  onClick={() => setOpen(false)}
                  className={[
                    "flex min-h-11 items-center rounded-md px-3 text-sm transition",
                    pathname === l.href
                      ? "bg-c-green-lt font-semibold text-c-green"
                      : "text-c-muted hover:bg-c-bg hover:text-c-text",
                  ].join(" ")}>
                  {l.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-c-border-lt" />
              {user ? (
                <>
                  <Link href="/mon-compte" onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-md px-3 text-sm text-c-muted hover:bg-c-green-light hover:text-c-green transition">
                    Mon compte
                  </Link>
                  <button type="button" onClick={logout}
                    className="flex min-h-11 items-center rounded-md px-3 text-left text-sm text-c-muted hover:bg-c-green-light hover:text-c-green transition">
                    Déconnexion
                  </button>
                </>
              ) : (
                <Link href="/connexion" onClick={() => setOpen(false)}
                  className="btn-soft my-1">
                  Connexion
                </Link>
              )}
              {isAdmin && (
                <Link href="/admin/dashboard" onClick={() => setOpen(false)}
                  className="mt-1 flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-c-green hover:bg-c-green-light transition">
                  Dashboard admin
                </Link>
              )}
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
