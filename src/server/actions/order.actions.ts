"use server";

import { db } from "@/lib/db";
import { CartItem } from "@/types";
import { revalidatePath } from "next/cache";

interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  paymentMethod: "stripe" | "opay" | "palmpay";
}

export async function createOrder(items: CartItem[], customer: CustomerInfo, reference: string) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shippingFee = customer.country === "Nigeria" || customer.country === "NG" ? 2000 : 15000;
  const total = subtotal + shippingFee;

  const order = await db.order.create({
    data: {
      reference,
      customerEmail: customer.email,
      customerName: `${customer.firstName} ${customer.lastName}`,
      customerPhone: customer.phone,
      shippingAddress: {
        address: customer.address,
        city: customer.city,
        state: customer.state,
        country: customer.country,
      },
      subtotal,
      shippingFee,
      total,
      currency: customer.paymentMethod === "stripe" ? "USD" : "NGN",
      paymentMethod: customer.paymentMethod,
      items: {
        create: items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
          price: item.price,
          size: item.size,
          color: item.color,
        })),
      },
    },
    include: { items: true },
  });

  return order;
}

export async function updateOrderPaymentStatus(
  reference: string,
  status: "paid" | "failed",
  paymentRef?: string
) {
  const order = await db.order.update({
    where: { reference },
    data: { paymentStatus: status, paymentRef },
  });

  if (status === "paid") {
    // Deduct stock
    const fullOrder = await db.order.findUnique({
      where: { reference },
      include: { items: true },
    });
    await Promise.all(
      (fullOrder?.items || []).map((item) =>
        db.variant.update({
          where: { id: item.variantId },
          data: { stock: { decrement: item.quantity } },
        })
      )
    );
  }

  revalidatePath("/admin/orders");
  return order;
}

export async function getOrders() {
  return db.order.findMany({
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function updateFulfillmentStatus(
  orderId: string,
  status: "unfulfilled" | "fulfilled" | "shipped"
) {
  await db.order.update({ where: { id: orderId }, data: { fulfillmentStatus: status } });
  revalidatePath("/admin/orders");
}
