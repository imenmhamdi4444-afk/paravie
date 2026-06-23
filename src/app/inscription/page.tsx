import Link from "next/link";
import { redirect } from "next/navigation";
import { getUserSession } from "@/lib/auth";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { LeafPattern } from "@/components/LeafDecoration";

export default async function InscriptionPage() {
  const user = await getUserSession();
  if (user) redirect("/mon-compte");

  return (
    <div className="min-h-screen bg-c-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <div className="mx-auto max-w-md px-4 py-14 relative z-10">
        <div className="text-center mb-8">
          <span className="section-label justify-center">Espace client</span>
          <h1 className="page-title mt-3">Créer un compte</h1>
          <p className="mt-2 text-sm text-c-muted">
            Optionnel — vous pouvez commander sans inscription.
          </p>
        </div>
        <div className="card p-7">
          <RegisterForm />
        </div>
        <p className="mt-4 text-center text-sm text-c-muted">
          Déjà un compte ?{" "}
          <Link href="/connexion" className="font-semibold text-c-green hover:text-c-green-dark transition">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
