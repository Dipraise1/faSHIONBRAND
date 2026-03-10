import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { updateOrderPaymentStatus } from "@/server/actions/order.actions";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "payment_intent.succeeded") {
    const pi = event.data.object;
    const reference = pi.metadata?.reference;
    if (reference) {
      await updateOrderPaymentStatus(reference, "paid", pi.id);
    }
  }

  if (event.type === "payment_intent.payment_failed") {
    const pi = event.data.object;
    const reference = pi.metadata?.reference;
    if (reference) {
      await updateOrderPaymentStatus(reference, "failed");
    }
  }

  return NextResponse.json({ received: true });
}
