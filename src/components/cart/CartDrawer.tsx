"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 35 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0d0d0d] border-l border-white/10 z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} strokeWidth={1.5} className="text-[#c9a96e]" />
                <span className="text-xs tracking-[0.3em] uppercase text-[#f5f2ee]">
                  Cart ({items.length})
                </span>
              </div>
              <button
                onClick={closeCart}
                className="text-[#f5f2ee]/40 hover:text-[#f5f2ee] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6" data-lenis-prevent>
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full gap-4 py-24"
                  >
                    <ShoppingBag size={48} strokeWidth={0.8} className="text-[#f5f2ee]/10" />
                    <p className="text-[#f5f2ee]/30 text-sm tracking-wide">Your cart is empty.</p>
                    <button
                      onClick={closeCart}
                      className="text-xs tracking-[0.3em] uppercase text-[#c9a96e] hover:opacity-70 transition-opacity"
                    >
                      Continue Shopping
                    </button>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.variantId}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="flex gap-5 py-5 border-b border-white/5"
                    >
                      {/* Image */}
                      <div className="relative w-20 h-24 flex-shrink-0 bg-[#111] overflow-hidden">
                        {item.image ? (
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-[#f5f2ee]/10 font-display text-2xl">M</span>
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[#f5f2ee] text-sm font-light truncate">{item.name}</p>
                            <p className="text-[#f5f2ee]/40 text-xs mt-1 tracking-wide">
                              {item.size} · {item.color}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.variantId)}
                            className="text-[#f5f2ee]/20 hover:text-[#f5f2ee]/60 transition-colors ml-2"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3 border border-white/10">
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="px-2 py-1 text-[#f5f2ee]/50 hover:text-[#f5f2ee] transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-[#f5f2ee] text-xs w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="px-2 py-1 text-[#f5f2ee]/50 hover:text-[#f5f2ee] transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="text-[#c9a96e] text-sm">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-8 py-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[#f5f2ee]/50 text-xs tracking-[0.2em] uppercase">Subtotal</span>
                  <span className="font-display text-xl text-[#f5f2ee]">
                    {formatPrice(totalPrice())}
                  </span>
                </div>
                <p className="text-[#f5f2ee]/30 text-xs">Shipping calculated at checkout</p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full bg-[#c9a96e] text-[#0a0a0a] text-xs tracking-[0.4em] uppercase py-4 text-center font-medium hover:bg-[#e8d5b0] transition-colors duration-300"
                >
                  Checkout
                </Link>
                <button
                  onClick={closeCart}
                  className="block w-full text-[#f5f2ee]/40 text-xs tracking-[0.3em] uppercase py-2 text-center hover:text-[#f5f2ee] transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
