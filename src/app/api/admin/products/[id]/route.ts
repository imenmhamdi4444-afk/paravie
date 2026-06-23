import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { apiError } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { productSchema } from "@/lib/validations";

type Params = Promise<{ id: string }>;

export async function PUT(
  request: Request,
  { params }: { params: Params },
) {
  const admin = await requireAdmin();
  if (!admin) return apiError("Non autorisé", 401);

  const { id } = await params;
  const body = await request.json();
  const parsed = productSchema.partial().safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Données invalides");
  }

  const data = parsed.data;
  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.price !== undefined && { price: data.price }),
      ...(data.image !== undefined && { image: data.image || null }),
      ...(data.categoryId !== undefined && { categoryId: data.categoryId }),
      ...(data.inStock !== undefined && { inStock: data.inStock }),
    },
    include: { category: true },
  });

  revalidateTag("products", "max");
  revalidateTag(`product-${id}`, "max");
  revalidatePath("/");
  revalidatePath("/catalogue");
  revalidatePath(`/produit/${id}`);

  return NextResponse.json(product);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Params },
) {
  const admin = await requireAdmin();
  if (!admin) return apiError("Non autorisé", 401);

  const { id } = await params;
  await prisma.product.delete({ where: { id } });

  revalidateTag("products", "max");
  revalidateTag(`product-${id}`, "max");
  revalidatePath("/");
  revalidatePath("/catalogue");
  revalidatePath(`/produit/${id}`);

  return NextResponse.json({ ok: true });
}
