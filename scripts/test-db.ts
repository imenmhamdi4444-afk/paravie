import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = await prisma.category.count();
  const admins = await prisma.admin.count();
  const users = await prisma.user.count();
  console.log(`OK — ${categories} catégories, ${admins} admin, ${users} clients`);
}

main()
  .catch((e) => {
    console.error("ERREUR:", e.message);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
