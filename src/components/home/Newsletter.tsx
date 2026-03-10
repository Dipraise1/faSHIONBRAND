"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    toast.success("You're on the list.");
    setEmail("");
  };

  return (
    <section className="py-28 bg-[#0d0d0d] border-t border-white/5">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="text-[#c9a96e] text-[10px] tracking-[0.5em] uppercase">
            Stay Connected
          </span>
          <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] text-[#f5f2ee] mt-4 mb-4 leading-[0.95]">
            The edit,
            <br />
            <em className="not-italic text-[#c9a96e]">in your inbox.</em>
          </h2>
          <p className="text-[#f5f2ee]/40 text-sm leading-relaxed mb-10 max-w-sm mx-auto">
            New arrivals, exclusive drops, and styling notes — curated for
            those who know.
          </p>

          {submitted ? (
            <motion.p
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-[#c9a96e] text-xs tracking-[0.5em] uppercase py-4"
            >
              ✦ Welcome to the list
            </motion.p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex max-w-sm mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 min-w-0 bg-transparent border border-white/20 border-r-0 text-[#f5f2ee] px-5 py-4 text-sm placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors"
              />
              <button
                type="submit"
                className="bg-[#c9a96e] text-[#0a0a0a] px-6 py-4 flex items-center gap-2 hover:bg-[#e8d5b0] transition-colors flex-shrink-0"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
