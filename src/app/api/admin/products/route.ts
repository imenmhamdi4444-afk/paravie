import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { apiError } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { productSchema } from "@/lib/validations";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return apiError("Non autorisé", 401);

  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return apiError("Non autorisé", 401);

  const body = await request.json();
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Données invalides");
  }

  const { name, description, price, image, categoryId, inStock } = parsed.data;

  const product = await prisma.product.create({
    data: {
      name,
      description: description ?? null,
      price,
      image: image || null,
      categoryId,
      inStock: inStock !== false,
    },
    include: { category: true },
  });

  revalidateTag("products", "max");
  revalidatePath("/");
  revalidatePath("/catalogue");

  return NextResponse.json(product);
}
