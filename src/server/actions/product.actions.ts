"use server";

import { db } from "@/lib/db";
import { slugify } from "@/lib/utils";
import { productSchema } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export async function getProducts(filters?: {
  category?: string;
  tags?: string[];
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}) {
  return db.product.findMany({
    where: {
      isActive: true,
      ...(filters?.category && { category: filters.category }),
      ...(filters?.search && {
        OR: [
          { name: { contains: filters.search, mode: "insensitive" } },
          { description: { contains: filters.search, mode: "insensitive" } },
        ],
      }),
      ...(filters?.minPrice || filters?.maxPrice
        ? {
            price: {
              ...(filters.minPrice && { gte: filters.minPrice }),
              ...(filters.maxPrice && { lte: filters.maxPrice }),
            },
          }
        : {}),
    },
    include: { variants: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductBySlug(slug: string) {
  return db.product.findUnique({
    where: { slug, isActive: true },
    include: { variants: true },
  });
}

export async function getAllProducts() {
  return db.product.findMany({
    include: { variants: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function createProduct(data: z.infer<typeof productSchema>) {
  const validated = productSchema.parse(data);
  const slug = slugify(validated.name);

  const product = await db.product.create({
    data: {
      name: validated.name,
      slug,
      description: validated.description,
      price: validated.price,
      category: validated.category,
      tags: validated.tags,
      images: validated.images,
      isActive: validated.isActive,
      variants: {
        create: validated.variants,
      },
    },
    include: { variants: true },
  });

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return product;
}

export async function updateProduct(id: string, data: z.infer<typeof productSchema>) {
  const validated = productSchema.parse(data);

  // Delete existing variants and recreate
  await db.variant.deleteMany({ where: { productId: id } });

  const product = await db.product.update({
    where: { id },
    data: {
      name: validated.name,
      description: validated.description,
      price: validated.price,
      category: validated.category,
      tags: validated.tags,
      images: validated.images,
      isActive: validated.isActive,
      variants: {
        create: validated.variants,
      },
    },
    include: { variants: true },
  });

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return product;
}

export async function deleteProduct(id: string) {
  await db.product.update({
    where: { id },
    data: { isActive: false },
  });
  revalidatePath("/shop");
  revalidatePath("/admin/products");
}
