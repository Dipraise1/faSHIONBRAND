import { NextRequest, NextResponse } from "next/server";
import { verifyOpayPayment } from "@/lib/opay";
import { updateOrderPaymentStatus } from "@/server/actions/order.actions";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { reference } = body;

    if (!reference) {
      return NextResponse.json({ error: "Missing reference" }, { status: 400 });
    }

    const verification = await verifyOpayPayment(reference);

    if (verification.code === "00000" && verification.data?.status === "SUCCESS") {
      await updateOrderPaymentStatus(reference, "paid", verification.data?.orderNo);
    } else {
      await updateOrderPaymentStatus(reference, "failed");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Opay webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
