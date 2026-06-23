import { unstable_cache } from "next/cache";
import { prisma } from "./prisma";

const REVALIDATE = 60;

export const getCategories = unstable_cache(
  async () => prisma.category.findMany({ orderBy: { name: "asc" } }),
  ["categories"],
  { revalidate: REVALIDATE, tags: ["categories"] },
);

export const getFeaturedProducts = unstable_cache(
  async () =>
    prisma.product.findMany({
      where: { inStock: true },
      include: { category: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
  ["featured-products"],
  { revalidate: REVALIDATE, tags: ["products"] },
);

export async function getCatalogueProducts(categorie?: string, q?: string) {
  const cacheKey = `catalogue-${categorie ?? "all"}-${q ?? ""}`;

  return unstable_cache(
    async () =>
      prisma.product.findMany({
        where: {
          ...(categorie ? { category: { slug: categorie } } : {}),
          ...(q
            ? {
                OR: [
                  { name: { contains: q } },
                  { description: { contains: q } },
                ],
              }
            : {}),
        },
        include: { category: true },
        orderBy: { name: "asc" },
      }),
    [cacheKey],
    { revalidate: REVALIDATE, tags: ["products"] },
  )();
}

export async function getProductById(id: string) {
  return unstable_cache(
    async () =>
      prisma.product.findUnique({
        where: { id },
        include: { category: true },
      }),
    ["product", id],
    { revalidate: REVALIDATE, tags: ["products", `product-${id}`] },
  )();
}
