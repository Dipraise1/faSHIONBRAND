"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types";
import { ShoppingBag, Heart } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCartStore();
  const { toggleItem, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  // Magnetic tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);

    gsap.to(card, {
      rotateY: dx * 6,
      rotateX: -dy * 6,
      duration: 0.4,
      ease: "power1.out",
      transformPerspective: 1000,
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
    });
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const firstVariant = product.variants.find((v) => v.stock > 0);
    if (!firstVariant) {
      toast.error("Out of stock");
      return;
    }
    addItem({
      productId: product.id,
      variantId: firstVariant.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "",
      size: firstVariant.size,
      color: firstVariant.color,
      quantity: 1,
      slug: product.slug,
    });
    toast.success("Added to cart");
  };

  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transformStyle: "preserve-3d" }}
      >
        <Link href={`/shop/${product.slug}`} className="group block">
          {/* Image */}
          <div className="relative overflow-hidden bg-[#111] aspect-[3/4]">
            {product.images[0] ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center">
                <span className="text-[#f5f2ee]/5 font-display text-8xl">M</span>
              </div>
            )}

            {/* Wishlist button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleItem({
                  productId: product.id,
                  name: product.name,
                  slug: product.slug,
                  price: product.price,
                  image: product.images[0] || "",
                  category: product.category,
                });
                toast.success(wishlisted ? "Removed from wishlist" : "Saved to wishlist");
              }}
              className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-[#0a0a0a]/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-label="Toggle wishlist"
            >
              <Heart
                size={14}
                strokeWidth={1.5}
                className={cn(
                  "transition-colors",
                  wishlisted ? "fill-[#c9a96e] text-[#c9a96e]" : "text-[#f5f2ee]"
                )}
              />
            </button>

            {/* Stock badge */}
            {totalStock === 0 && (
              <div className="absolute top-3 left-3 bg-[#0a0a0a]/90 text-[#f5f2ee]/60 text-[9px] tracking-[0.3em] uppercase px-2.5 py-1.5">
                Sold Out
              </div>
            )}
            {totalStock > 0 && totalStock <= 5 && (
              <div className="absolute top-3 left-3 bg-[#c9a96e] text-[#0a0a0a] text-[9px] tracking-[0.3em] uppercase px-2.5 py-1.5">
                Low Stock
              </div>
            )}

            {/* Quick add */}
            <motion.button
              onClick={handleQuickAdd}
              whileTap={{ scale: 0.95 }}
              className="absolute bottom-0 left-0 right-0 bg-[#0a0a0a]/90 backdrop-blur-sm text-[#f5f2ee] text-xs tracking-[0.3em] uppercase py-3.5 flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.23,1,0.32,1)]"
            >
              <ShoppingBag size={14} strokeWidth={1.5} />
              Quick Add
            </motion.button>
          </div>

          {/* Info */}
          <div className="mt-4 flex items-start justify-between gap-2">
            <div>
              <h3 className="text-[#f5f2ee] text-sm font-light tracking-wide leading-snug">{product.name}</h3>
              <p className="text-[#f5f2ee]/30 text-xs mt-1 tracking-[0.1em] uppercase">{product.category}</p>
            </div>
            <span className="text-[#c9a96e] text-sm font-light flex-shrink-0">
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Color dots */}
          {product.variants.length > 0 && (
            <div className="mt-2 flex gap-1.5">
              {[...new Set(product.variants.map((v) => v.color))].slice(0, 5).map((color) => (
                <div
                  key={color}
                  className="w-3 h-3 rounded-full border border-white/20 flex-shrink-0"
                  style={{ backgroundColor: color.toLowerCase() }}
                  title={color}
                />
              ))}
            </div>
          )}
        </Link>
      </div>
    </motion.div>
  );
}
