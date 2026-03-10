import { NextRequest, NextResponse } from "next/server";
import { createOpayOrder } from "@/lib/opay";
import { createOrder } from "@/server/actions/order.actions";
import { nanoid } from "nanoid";

export async function POST(req: NextRequest) {
  try {
    const { items, customer } = await req.json();
    const reference = nanoid(12);
    const order = await createOrder(items, customer, reference);

    const appUrl = process.env.NEXT_PUBLIC_APP_URL!;
    const result = await createOpayOrder({
      reference,
      amount: order.total,
      currency: "NGN",
      redirectUrl: `${appUrl}/checkout/success?ref=${reference}`,
      callbackUrl: `${appUrl}/api/webhooks/opay`,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
    });

    return NextResponse.json({ payUrl: result.payUrl, reference });
  } catch (error) {
    console.error("Opay checkout error:", error);
    return NextResponse.json({ error: "Opay payment initialization failed" }, { status: 500 });
  }
}
