"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Check } from "lucide-react";

export default function SuccessPage() {
  const checkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(checkRef.current, {
        scale: 0,
        rotation: -180,
        duration: 0.8,
        ease: "back.out(1.7)",
        delay: 0.3,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="text-center max-w-md"
      >
        <div ref={checkRef} className="w-20 h-20 rounded-full bg-[#c9a96e]/20 border border-[#c9a96e]/40 flex items-center justify-center mx-auto mb-8">
          <Check size={36} strokeWidth={1.5} className="text-[#c9a96e]" />
        </div>

        <h1 className="font-display text-5xl text-[#f5f2ee] mb-4">Order Confirmed</h1>
        <p className="text-[#f5f2ee]/50 text-sm leading-relaxed mb-10">
          Thank you for shopping with MAISON. You&apos;ll receive a confirmation email shortly.
          Your piece will be with you soon.
        </p>

        <div className="flex flex-col gap-4">
          <Link
            href="/shop"
            className="bg-[#c9a96e] text-[#0a0a0a] py-4 text-xs tracking-[0.4em] uppercase font-medium hover:bg-[#e8d5b0] transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="text-[#f5f2ee]/40 text-xs tracking-[0.3em] uppercase hover:text-[#f5f2ee] transition-colors py-2"
          >
            Return Home
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
