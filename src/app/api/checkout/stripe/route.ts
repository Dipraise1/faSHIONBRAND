import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createOrder } from "@/server/actions/order.actions";
import { nanoid } from "nanoid";

export async function POST(req: NextRequest) {
  try {
    const { items, customer } = await req.json();

    const reference = nanoid(12);
    const order = await createOrder(items, customer, reference);

    const amountInCents = Math.round(order.total * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: "usd",
      metadata: { reference, orderId: order.id },
    });

    return NextResponse.json({ clientSecret: paymentIntent.client_secret, reference });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json({ error: "Payment initialization failed" }, { status: 500 });
  }
}
