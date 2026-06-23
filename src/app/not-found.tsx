import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-c-green-light border border-c-green-mid">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" className="h-9 w-9 text-c-green" aria-hidden>
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
          <path d="M8 11h6M11 8v6" opacity="0.5"/>
        </svg>
      </div>

      <p className="mt-5 text-6xl font-extrabold text-c-green-mid select-none">404</p>
      <h1 className="-mt-2 text-2xl font-bold text-c-text">Page introuvable</h1>
      <p className="mt-2 text-sm text-c-muted">
        Cette page n&apos;existe pas sur {SITE_NAME}.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Retour à l&apos;accueil
        </Link>
        <Link href="/catalogue" className="btn-outline">
          Voir le catalogue
        </Link>
      </div>
    </div>
  );
}
