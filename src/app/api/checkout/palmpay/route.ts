import { NextRequest, NextResponse } from "next/server";
import { createPalmpayOrder } from "@/lib/palmpay";
import { createOrder } from "@/server/actions/order.actions";
import { nanoid } from "nanoid";

export async function POST(req: NextRequest) {
  try {
    const { items, customer } = await req.json();
    const reference = nanoid(12);
    const order = await createOrder(items, customer, reference);

    const appUrl = process.env.NEXT_PUBLIC_APP_URL!;
    const result = await createPalmpayOrder({
      reference,
      amount: order.total,
      currency: "NGN",
      redirectUrl: `${appUrl}/checkout/success?ref=${reference}`,
      callbackUrl: `${appUrl}/api/webhooks/palmpay`,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
    });

    return NextResponse.json({ payUrl: result.payUrl, reference });
  } catch (error) {
    console.error("Palmpay checkout error:", error);
    return NextResponse.json({ error: "Palmpay payment initialization failed" }, { status: 500 });
  }
}
