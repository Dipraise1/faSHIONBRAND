import { NextRequest, NextResponse } from "next/server";
import { verifyPalmpayPayment } from "@/lib/palmpay";
import { updateOrderPaymentStatus } from "@/server/actions/order.actions";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderSn } = body;

    if (!orderSn) {
      return NextResponse.json({ error: "Missing order reference" }, { status: 400 });
    }

    const verification = await verifyPalmpayPayment(orderSn);

    if (verification.respCode === "0000" && verification.data?.tradeStatus === "SUCCESS") {
      await updateOrderPaymentStatus(orderSn, "paid", verification.data?.tradeNo);
    } else {
      await updateOrderPaymentStatus(orderSn, "failed");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Palmpay webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
