import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

export const registerSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "Minimum 6 caractères"),
  firstName: z.string().min(1, "Prénom requis"),
  lastName: z.string().min(1, "Nom requis"),
  phone: z.string().optional(),
});

export const orderItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive(),
  price: z.number().positive(),
});

export const createOrderSchema = z.object({
  firstName: z.string().min(1, "Prénom requis"),
  lastName: z.string().min(1, "Nom requis"),
  phone: z.string().min(8, "Téléphone invalide"),
  address: z.string().min(3, "Adresse requise"),
  city: z.string().min(2, "Ville requise"),
  notes: z.string().optional(),
  items: z.array(orderItemSchema).min(1, "Panier vide"),
  subtotal: z.number().nonnegative(),
  deliveryFee: z.number().nonnegative(),
  total: z.number().positive(),
});

export const productSchema = z.object({
  name: z.string().min(1, "Nom requis"),
  description: z.string().nullable().optional(),
  price: z.coerce.number().positive("Prix invalide"),
  image: z
    .union([z.string().url("URL invalide"), z.literal(""), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v ?? null)),
  categoryId: z.string().min(1, "Catégorie requise"),
  inStock: z.boolean().optional(),
});

export const profileSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
});

export const categorySchema = z.object({
  name: z.string().min(1, "Nom requis"),
  slug: z.string().min(1, "Slug requis").regex(/^[a-z0-9-]+$/, "Slug invalide (lettres minuscules, chiffres, tirets)"),
  description: z.string().optional(),
});

export const orderStatusSchema = z.object({
  status: z.enum([
    "PENDING",
    "CONTACTED",
    "PREPARING",
    "DELIVERED",
    "CANCELLED",
  ]),
});
