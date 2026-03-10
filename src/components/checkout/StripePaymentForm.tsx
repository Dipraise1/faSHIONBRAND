"use client";

import { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

interface StripePaymentFormProps {
  total: number;
  onSuccess: () => void;
}

export function StripePaymentForm({ total, onSuccess }: StripePaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      toast.error(error.message || "Payment failed");
      setIsLoading(false);
    } else {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <motion.button
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={!stripe || isLoading}
        className="w-full bg-[#c9a96e] text-[#0a0a0a] py-4 text-xs tracking-[0.4em] uppercase font-medium hover:bg-[#e8d5b0] transition-colors disabled:opacity-50"
      >
        {isLoading ? "Processing..." : `Pay ${formatPrice(total)}`}
      </motion.button>
    </form>
  );
}
