import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { apiError } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { categorySchema } from "@/lib/validations";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return apiError("Non autorisé", 401);

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return NextResponse.json(categories);
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return apiError("Non autorisé", 401);

  const body = await request.json();
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Données invalides");
  }

  const existing = await prisma.category.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) return apiError("Ce slug existe déjà", 400);

  const category = await prisma.category.create({ data: parsed.data });
  revalidateTag("categories");

  return NextResponse.json(category);
}
