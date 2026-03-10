import crypto from "crypto";

const BASE_URL = process.env.OPAY_BASE_URL || "https://sandboxapi.opayweb.com";
const MERCHANT_ID = process.env.OPAY_MERCHANT_ID!;
const PUBLIC_KEY = process.env.OPAY_PUBLIC_KEY!;
const PRIVATE_KEY = process.env.OPAY_PRIVATE_KEY!;

function generateSignature(payload: Record<string, unknown>): string {
  const json = JSON.stringify(payload);
  const hash = crypto.createHmac("sha512", PRIVATE_KEY).update(json).digest("hex");
  return hash;
}

export async function createOpayOrder({
  reference,
  amount,
  currency = "NGN",
  redirectUrl,
  callbackUrl,
  customerName,
  customerEmail,
  customerPhone,
}: {
  reference: string;
  amount: number;
  currency?: string;
  redirectUrl: string;
  callbackUrl: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}) {
  const payload = {
    reference,
    mchShortName: "Fashion Brand",
    productName: "Fashion Order",
    productDesc: "Fashion Brand Purchase",
    supplierReference: reference,
    callbackUrl,
    returnUrl: redirectUrl,
    currency,
    amount: (amount * 100).toString(), // Opay uses kobo
    userClientIP: "127.0.0.1",
    expireAt: 30,
    userInfo: {
      userEmail: customerEmail,
      userId: reference,
      userName: customerName,
      userMobile: customerPhone,
    },
    payMethod: "",
  };

  const signature = generateSignature(payload);

  const response = await fetch(`${BASE_URL}/api/v3/payment/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${PUBLIC_KEY}`,
      MerchantId: MERCHANT_ID,
      Signature: signature,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (data.code !== "00000") {
    throw new Error(data.message || "Opay order creation failed");
  }

  return { payUrl: data.data?.cashierUrl };
}

export async function verifyOpayPayment(reference: string) {
  const payload = { reference, merchantId: MERCHANT_ID };
  const signature = generateSignature(payload);

  const response = await fetch(`${BASE_URL}/api/v3/payment/query`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${PUBLIC_KEY}`,
      MerchantId: MERCHANT_ID,
      Signature: signature,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  return data;
}
