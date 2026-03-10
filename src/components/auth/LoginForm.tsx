"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/admin";
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      toast.error("Invalid credentials");
      setIsLoading(false);
    } else {
      router.push(callbackUrl);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="w-full bg-[#111] border border-white/10 text-[#f5f2ee] px-4 py-4 text-sm placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors"
        />
      </div>
      <div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="w-full bg-[#111] border border-white/10 text-[#f5f2ee] px-4 py-4 text-sm placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors"
        />
      </div>

      <motion.button
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isLoading}
        className="w-full bg-[#c9a96e] text-[#0a0a0a] py-4 text-xs tracking-[0.4em] uppercase font-medium hover:bg-[#e8d5b0] transition-colors disabled:opacity-50 mt-2"
      >
        {isLoading ? "Signing in..." : "Sign In"}
      </motion.button>
    </motion.form>
  );
}
