import { CheckoutPageClient } from "@/components/checkout/CheckoutPageClient";

export const metadata = {
  title: "Checkout — MAISON",
};

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-24">
      <CheckoutPageClient />
    </main>
  );
}
