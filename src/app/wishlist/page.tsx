"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Footer } from "@/components/layout/Footer";
import toast from "react-hot-toast";

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const { addItem } = useCartStore();

  const handleMoveToCart = (item: (typeof items)[number]) => {
    addItem({
      productId: item.productId,
      variantId: item.productId + "-default",
      name: item.name,
      price: item.price,
      image: item.image,
      size: "M",
      color: "Default",
      quantity: 1,
      slug: item.slug,
    });
    removeItem(item.productId);
    toast.success("Moved to cart");
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
        <div className="mb-3">
          <span className="text-[#c9a96e] text-[10px] tracking-[0.5em] uppercase">
            Saved
          </span>
        </div>
        <div className="flex items-end justify-between">
          <h1 className="font-display text-[clamp(3rem,7vw,6rem)] text-[#f5f2ee] leading-[0.9]">
            Wishlist
          </h1>
          <span className="text-[#f5f2ee]/30 text-sm mb-2">
            {items.length} {items.length === 1 ? "piece" : "pieces"}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-32">
        <AnimatePresence mode="popLayout">
          {items.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-32 text-center"
            >
              <Heart
                size={48}
                strokeWidth={0.8}
                className="text-[#f5f2ee]/10 mx-auto mb-6"
              />
              <p className="font-display text-4xl text-[#f5f2ee]/10 mb-4">
                Nothing saved yet.
              </p>
              <p className="text-[#f5f2ee]/30 text-sm mb-10 tracking-wide">
                Heart pieces you love to save them here.
              </p>
              <Link
                href="/shop"
                className="inline-block border border-[#c9a96e] text-[#c9a96e] px-10 py-4 text-xs tracking-[0.3em] uppercase hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-all duration-500"
              >
                Shop Now
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12"
            >
              {items.map((item, i) => (
                <motion.div
                  key={item.productId}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Link
                    href={`/shop/${item.slug}`}
                    className="group block relative"
                  >
                    <div className="relative overflow-hidden bg-[#111] aspect-[3/4]">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 640px) 50vw, 25vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center">
                          <span className="text-[#f5f2ee]/5 font-display text-6xl">
                            M
                          </span>
                        </div>
                      )}

                      {/* Actions overlay */}
                      <div className="absolute bottom-0 left-0 right-0 flex opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            handleMoveToCart(item);
                          }}
                          className="flex-1 bg-[#0a0a0a]/90 backdrop-blur-sm text-[#f5f2ee] text-[10px] tracking-[0.3em] uppercase py-3.5 flex items-center justify-center gap-2"
                        >
                          <ShoppingBag size={12} strokeWidth={1.5} />
                          Add to Cart
                        </button>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            removeItem(item.productId);
                            toast.success("Removed from wishlist");
                          }}
                          className="bg-[#0a0a0a]/90 backdrop-blur-sm text-[#f5f2ee]/60 px-4 py-3.5 border-l border-white/10 hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-between items-start gap-2">
                      <div>
                        <h3 className="text-[#f5f2ee] text-sm font-light tracking-wide leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-[#f5f2ee]/30 text-xs mt-1 tracking-[0.1em] uppercase">
                          {item.category}
                        </p>
                      </div>
                      <span className="text-[#c9a96e] text-sm flex-shrink-0">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Footer />
    </main>
  );
}
