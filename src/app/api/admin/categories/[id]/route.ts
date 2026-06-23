import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { apiError } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { categorySchema } from "@/lib/validations";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (!admin) return apiError("Non autorisé", 401);

  const { id } = await params;
  const body = await request.json();
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Données invalides");
  }

  const existing = await prisma.category.findFirst({
    where: { slug: parsed.data.slug, NOT: { id } },
  });
  if (existing) return apiError("Ce slug existe déjà", 400);

  const category = await prisma.category.update({ where: { id }, data: parsed.data });
  revalidateTag("categories");

  return NextResponse.json(category);
}

export async function DELETE(_req: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (!admin) return apiError("Non autorisé", 401);

  const { id } = await params;

  const count = await prisma.product.count({ where: { categoryId: id } });
  if (count > 0) {
    return apiError(`Impossible — ${count} produit(s) utilisent cette catégorie`, 400);
  }

  await prisma.category.delete({ where: { id } });
  revalidateTag("categories");

  return NextResponse.json({ ok: true });
}
