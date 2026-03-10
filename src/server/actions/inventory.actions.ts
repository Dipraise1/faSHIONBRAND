"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function updateStock(variantId: string, stock: number) {
  await db.variant.update({
    where: { id: variantId },
    data: { stock },
  });
  revalidatePath("/admin/inventory");
}

export async function bulkUpdateStock(updates: { variantId: string; stock: number }[]) {
  await Promise.all(
    updates.map(({ variantId, stock }) =>
      db.variant.update({ where: { id: variantId }, data: { stock } })
    )
  );
  revalidatePath("/admin/inventory");
}

export async function getAllVariants() {
  return db.variant.findMany({
    include: { product: { select: { name: true, id: true } } },
    orderBy: { product: { name: "asc" } },
  });
}
