import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  { name: "Bébés", slug: "bebes", description: "0-3 ans" },
  { name: "Enfants", slug: "enfants", description: "3-12 ans" },
  { name: "Femmes", slug: "femmes", description: "Soins & Éclat" },
  { name: "Hommes", slug: "hommes", description: "Performance" },
  { name: "Séniors", slug: "seniors", description: "Santé & Forme" },
  { name: "Compléments", slug: "complements", description: "Vitamines & minéraux" },
  { name: "Soins", slug: "soins", description: "Hygiène & bien-être" },
];

async function main() {
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@paravie.tn";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "changeme123";
  const hashed = await bcrypt.hash(adminPassword, 10);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: { password: hashed },
    create: { email: adminEmail, password: hashed },
  });

  console.log("Seed terminé — catégories + admin créés");
  console.log(`Admin: ${adminEmail}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
