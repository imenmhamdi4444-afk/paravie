import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";
import { LeafPattern } from "@/components/LeafDecoration";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getAdminSession();
  if (!admin) redirect("/connexion");

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "linear-gradient(160deg, #d4f0e6 0%, #e8f7f0 40%, #f0f8f4 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <LeafPattern density="medium" />
      </div>
      <AdminNav />
      <main className="mx-auto max-w-6xl px-4 py-6 lg:px-6 lg:py-8 relative z-10">
        {children}
      </main>
    </div>
  );
}
