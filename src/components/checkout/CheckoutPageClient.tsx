"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart";
import { checkoutSchema, CheckoutFormData } from "@/lib/validations";
import { formatPrice, cn } from "@/lib/utils";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { StripePaymentForm } from "./StripePaymentForm";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const paymentMethods = [
  { id: "stripe", label: "Card", description: "Visa, Mastercard, Amex", icon: "💳" },
  { id: "opay", label: "Opay", description: "Pay with Opay", icon: "🟢" },
  { id: "palmpay", label: "Palmpay", description: "Pay with Palmpay", icon: "🌴" },
];

export function CheckoutPageClient() {
  const { items, totalPrice, clearCart } = useCartStore();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "opay" | "palmpay">("stripe");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<"form" | "payment">("form");

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: "stripe" },
  });

  const subtotal = totalPrice();
  const shippingFee = 2000;
  const total = subtotal + shippingFee;

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    setIsProcessing(true);

    try {
      if (data.paymentMethod === "stripe") {
        const res = await fetch("/api/checkout/stripe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items, customer: data }),
        });
        const { clientSecret: cs } = await res.json();
        setClientSecret(cs);
        setStep("payment");
      } else {
        const endpoint = data.paymentMethod === "opay" ? "/api/checkout/opay" : "/api/checkout/palmpay";
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items, customer: data }),
        });
        const { payUrl, reference } = await res.json();
        clearCart();
        window.location.href = payUrl;
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0 && step === "form") {
    return (
      <div className="max-w-md mx-auto px-6 py-32 text-center">
        <p className="font-display text-4xl text-[#f5f2ee]/10">Cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <span className="text-[#c9a96e] text-[10px] tracking-[0.5em] uppercase">Checkout</span>
        <h1 className="font-display text-5xl text-[#f5f2ee] mt-2">Complete Order</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Form / Payment */}
        <div>
          <AnimatePresence mode="wait">
            {step === "form" ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-8"
              >
                {/* Customer Info */}
                <div>
                  <h2 className="text-[#f5f2ee]/60 text-xs tracking-[0.4em] uppercase mb-6">
                    Contact & Shipping
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input
                        {...register("firstName")}
                        placeholder="First Name"
                        className={cn("w-full bg-[#111] border text-[#f5f2ee] text-sm px-4 py-3 placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors",
                          errors.firstName ? "border-red-500/50" : "border-white/10")}
                      />
                      {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName.message}</p>}
                    </div>
                    <div>
                      <input
                        {...register("lastName")}
                        placeholder="Last Name"
                        className={cn("w-full bg-[#111] border text-[#f5f2ee] text-sm px-4 py-3 placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors",
                          errors.lastName ? "border-red-500/50" : "border-white/10")}
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="Email Address"
                        className={cn("w-full bg-[#111] border text-[#f5f2ee] text-sm px-4 py-3 placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors",
                          errors.email ? "border-red-500/50" : "border-white/10")}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                    <div className="col-span-2">
                      <input
                        {...register("phone")}
                        placeholder="Phone Number"
                        className={cn("w-full bg-[#111] border text-[#f5f2ee] text-sm px-4 py-3 placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors",
                          errors.phone ? "border-red-500/50" : "border-white/10")}
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        {...register("address")}
                        placeholder="Street Address"
                        className={cn("w-full bg-[#111] border text-[#f5f2ee] text-sm px-4 py-3 placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors",
                          errors.address ? "border-red-500/50" : "border-white/10")}
                      />
                    </div>
                    <div>
                      <input
                        {...register("city")}
                        placeholder="City"
                        className={cn("w-full bg-[#111] border text-[#f5f2ee] text-sm px-4 py-3 placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors",
                          errors.city ? "border-red-500/50" : "border-white/10")}
                      />
                    </div>
                    <div>
                      <input
                        {...register("state")}
                        placeholder="State"
                        className={cn("w-full bg-[#111] border text-[#f5f2ee] text-sm px-4 py-3 placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors",
                          errors.state ? "border-red-500/50" : "border-white/10")}
                      />
                    </div>
                    <div className="col-span-2">
                      <select
                        {...register("country")}
                        className={cn("w-full bg-[#111] border text-[#f5f2ee] text-sm px-4 py-3 focus:outline-none focus:border-[#c9a96e] transition-colors",
                          errors.country ? "border-red-500/50" : "border-white/10")}
                      >
                        <option value="" className="bg-[#111]">Select Country</option>
                        <option value="Nigeria" className="bg-[#111]">Nigeria</option>
                        <option value="Ghana" className="bg-[#111]">Ghana</option>
                        <option value="UK" className="bg-[#111]">United Kingdom</option>
                        <option value="US" className="bg-[#111]">United States</option>
                        <option value="Canada" className="bg-[#111]">Canada</option>
                        <option value="Other" className="bg-[#111]">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <h2 className="text-[#f5f2ee]/60 text-xs tracking-[0.4em] uppercase mb-6">
                    Payment Method
                  </h2>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <label
                        key={method.id}
                        className={cn(
                          "flex items-center gap-4 p-4 border cursor-pointer transition-colors",
                          paymentMethod === method.id
                            ? "border-[#c9a96e] bg-[#c9a96e]/5"
                            : "border-white/10 hover:border-white/20"
                        )}
                      >
                        <input
                          type="radio"
                          value={method.id}
                          {...register("paymentMethod")}
                          onChange={() => setPaymentMethod(method.id as "stripe" | "opay" | "palmpay")}
                          className="hidden"
                        />
                        <div className={cn(
                          "w-4 h-4 rounded-full border-2 flex-shrink-0 transition-colors",
                          paymentMethod === method.id ? "border-[#c9a96e] bg-[#c9a96e]" : "border-white/30"
                        )} />
                        <span className="text-xl">{method.icon}</span>
                        <div>
                          <p className="text-[#f5f2ee] text-sm font-light">{method.label}</p>
                          <p className="text-[#f5f2ee]/30 text-xs">{method.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-[#c9a96e] text-[#0a0a0a] py-4 text-xs tracking-[0.4em] uppercase font-medium hover:bg-[#e8d5b0] transition-colors disabled:opacity-50"
                >
                  {isProcessing ? "Processing..." : `Continue to Payment — ${formatPrice(total)}`}
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <button
                  onClick={() => setStep("form")}
                  className="text-[#f5f2ee]/40 text-xs tracking-[0.3em] uppercase hover:text-[#f5f2ee] transition-colors"
                >
                  ← Back to Details
                </button>

                {clientSecret && (
                  <Elements
                    stripe={stripePromise}
                    options={{
                      clientSecret,
                      appearance: {
                        theme: "night",
                        variables: {
                          colorPrimary: "#c9a96e",
                          colorBackground: "#111111",
                          colorText: "#f5f2ee",
                          fontFamily: "var(--font-geist-sans)",
                          borderRadius: "0px",
                        },
                      },
                    }}
                  >
                    <StripePaymentForm
                      total={total}
                      onSuccess={() => {
                        clearCart();
                        router.push("/checkout/success");
                      }}
                    />
                  </Elements>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Order summary */}
        <div className="space-y-6">
          <h2 className="text-[#f5f2ee]/60 text-xs tracking-[0.4em] uppercase">Order Summary</h2>

          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.variantId} className="flex gap-4">
                <div className="relative w-16 h-20 flex-shrink-0 bg-[#111] overflow-hidden">
                  {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
                  <div className="absolute -top-1.5 -right-1.5 bg-[#c9a96e] text-[#0a0a0a] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {item.quantity}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-[#f5f2ee] text-sm">{item.name}</p>
                  <p className="text-[#f5f2ee]/40 text-xs mt-1">{item.size} · {item.color}</p>
                </div>
                <span className="text-[#f5f2ee] text-sm">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-[#f5f2ee]/50">Subtotal</span>
              <span className="text-[#f5f2ee]">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#f5f2ee]/50">Shipping</span>
              <span className="text-[#f5f2ee]">{formatPrice(shippingFee)}</span>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-3">
              <span className="text-[#f5f2ee] tracking-[0.1em] uppercase text-xs">Total</span>
              <span className="font-display text-2xl text-[#c9a96e]">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
