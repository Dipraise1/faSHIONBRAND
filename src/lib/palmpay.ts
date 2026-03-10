import crypto from "crypto";

const BASE_URL = process.env.PALMPAY_BASE_URL || "https://api.palmpay.com.ng";
const MERCHANT_ID = process.env.PALMPAY_MERCHANT_ID!;
const APP_ID = process.env.PALMPAY_APP_ID!;
const PRIVATE_KEY = process.env.PALMPAY_PRIVATE_KEY!;

function generateSignature(payload: Record<string, unknown>): string {
  const sorted = Object.keys(payload)
    .sort()
    .map((k) => `${k}=${payload[k]}`)
    .join("&");
  return crypto.createHmac("sha256", PRIVATE_KEY).update(sorted).digest("hex");
}

export async function createPalmpayOrder({
  reference,
  amount,
  currency = "NGN",
  redirectUrl,
  callbackUrl,
  customerName,
  customerEmail,
}: {
  reference: string;
  amount: number;
  currency?: string;
  redirectUrl: string;
  callbackUrl: string;
  customerName: string;
  customerEmail: string;
}) {
  const payload = {
    appId: APP_ID,
    merchantId: MERCHANT_ID,
    orderSn: reference,
    orderAmount: amount.toString(),
    currency,
    subject: "Fashion Brand Order",
    detail: `Order ${reference}`,
    returnUrl: redirectUrl,
    notifyUrl: callbackUrl,
    goodsType: "1",
    payerName: customerName,
    payerEmail: customerEmail,
    timestamp: Date.now().toString(),
  };

  const signature = generateSignature(payload as Record<string, unknown>);

  const response = await fetch(`${BASE_URL}/api/v2/create-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      sign: signature,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (data.respCode !== "0000") {
    throw new Error(data.respMsg || "Palmpay order creation failed");
  }

  return { payUrl: data.data?.webCheckoutUrl };
}

export async function verifyPalmpayPayment(reference: string) {
  const payload = {
    appId: APP_ID,
    merchantId: MERCHANT_ID,
    orderSn: reference,
    timestamp: Date.now().toString(),
  };

  const signature = generateSignature(payload as Record<string, unknown>);

  const response = await fetch(`${BASE_URL}/api/v2/query-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      sign: signature,
    },
    body: JSON.stringify(payload),
  });

  return response.json();
}
