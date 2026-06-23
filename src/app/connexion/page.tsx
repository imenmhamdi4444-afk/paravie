import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession, getUserSession } from "@/lib/auth";
import { LoginForm } from "@/components/auth/LoginForm";
import { LeafPattern } from "@/components/LeafDecoration";

export default async function ConnexionPage() {
  const [user, admin] = await Promise.all([getUserSession(), getAdminSession()]);
  if (admin) redirect("/admin/dashboard");
  if (user) redirect("/mon-compte");

  return (
    <div className="min-h-screen bg-c-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <div className="mx-auto max-w-md px-4 py-14 relative z-10">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-c-green">Espace client</span>
          <h1 className="text-3xl font-bold text-c-text mt-3">Connexion</h1>
          <p className="mt-2 text-sm text-c-muted">
            Connectez-vous pour suivre vos commandes.
          </p>
        </div>
        <div className="card p-7">
          <LoginForm />
        </div>
        <div className="mt-6 rounded-xl bg-c-green-light border-2 border-c-green px-5 py-4 text-center">
          <p className="text-sm text-c-text">
            Pas de compte requis pour commander.{" "}
            <Link href="/catalogue" className="font-bold text-c-green hover:text-c-green-dark transition">
              Parcourir le catalogue →
            </Link>
          </p>
        </div>
        <p className="mt-4 text-center text-sm text-c-muted">
          Pas encore de compte ?{" "}
          <Link href="/inscription" className="font-bold text-c-green hover:text-c-green-dark transition">
            Créer un compte
          </Link>
        </p>
      </div>
    </div>
  );
}
