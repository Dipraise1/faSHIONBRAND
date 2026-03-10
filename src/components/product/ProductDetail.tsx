"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { Product, Variant } from "@/types";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { formatPrice, cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(
    product.variants.find((v) => v.stock > 0) || null
  );
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();
  const { toggleItem, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  const uniqueSizes = [...new Set(product.variants.map((v) => v.size))];
  const uniqueColors = [...new Set(product.variants.map((v) => v.color))];

  const [selectedSize, setSelectedSize] = useState(selectedVariant?.size || "");
  const [selectedColor, setSelectedColor] = useState(selectedVariant?.color || "");

  const updateVariant = (size: string, color: string) => {
    const v = product.variants.find((v) => v.size === size && v.color === color);
    setSelectedVariant(v || null);
  };

  const handleAddToCart = () => {
    if (!selectedVariant) {
      toast.error("Please select a size and color");
      return;
    }
    if (selectedVariant.stock < quantity) {
      toast.error(`Only ${selectedVariant.stock} left`);
      return;
    }
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "",
      size: selectedVariant.size,
      color: selectedVariant.color,
      quantity,
      slug: product.slug,
    });
    toast.success("Added to cart");
  };

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-16">
        {/* Gallery */}
        <div className="space-y-4">
          {/* Main image */}
          <div className="relative aspect-[3/4] overflow-hidden bg-[#111]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                {product.images[activeImage] ? (
                  <Image
                    src={product.images[activeImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center">
                    <span className="text-[#f5f2ee]/5 font-display text-9xl">M</span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImage((i) => (i - 1 + product.images.length) % product.images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#0a0a0a]/60 p-2 text-[#f5f2ee] hover:bg-[#0a0a0a]/90 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setActiveImage((i) => (i + 1) % product.images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#0a0a0a]/60 p-2 text-[#f5f2ee] hover:bg-[#0a0a0a]/90 transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "relative flex-shrink-0 w-20 aspect-square overflow-hidden border transition-colors",
                    activeImage === i ? "border-[#c9a96e]" : "border-transparent"
                  )}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-8 pt-4">
          <div>
            <span className="text-[#c9a96e] text-[10px] tracking-[0.4em] uppercase">{product.category}</span>
            <h1 className="font-display text-4xl md:text-5xl text-[#f5f2ee] mt-3 leading-[0.95]">
              {product.name}
            </h1>
            <p className="font-display text-3xl text-[#c9a96e] mt-4 font-light">
              {formatPrice(product.price)}
            </p>
          </div>

          <p className="text-[#f5f2ee]/50 text-sm leading-relaxed">{product.description}</p>

          {/* Color */}
          {uniqueColors.length > 0 && (
            <div>
              <p className="text-[#f5f2ee]/40 text-xs tracking-[0.3em] uppercase mb-3">
                Color: <span className="text-[#f5f2ee]">{selectedColor}</span>
              </p>
              <div className="flex gap-3">
                {uniqueColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      setSelectedColor(color);
                      updateVariant(selectedSize, color);
                    }}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 transition-all",
                      selectedColor === color ? "border-[#c9a96e] scale-110" : "border-white/20"
                    )}
                    style={{ backgroundColor: color.toLowerCase() }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size */}
          {uniqueSizes.length > 0 && (
            <div>
              <p className="text-[#f5f2ee]/40 text-xs tracking-[0.3em] uppercase mb-3">
                Size: <span className="text-[#f5f2ee]">{selectedSize}</span>
              </p>
              <div className="flex gap-2 flex-wrap">
                {uniqueSizes.map((size) => {
                  const variant = product.variants.find(
                    (v) => v.size === size && v.color === selectedColor
                  );
                  const inStock = (variant?.stock || 0) > 0;

                  return (
                    <button
                      key={size}
                      onClick={() => {
                        setSelectedSize(size);
                        updateVariant(size, selectedColor);
                      }}
                      disabled={!inStock}
                      className={cn(
                        "px-4 py-2 text-xs tracking-[0.2em] uppercase border transition-all duration-200",
                        selectedSize === size
                          ? "bg-[#c9a96e] border-[#c9a96e] text-[#0a0a0a]"
                          : inStock
                          ? "border-white/20 text-[#f5f2ee] hover:border-[#c9a96e]"
                          : "border-white/10 text-[#f5f2ee]/20 cursor-not-allowed line-through"
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <p className="text-[#f5f2ee]/40 text-xs tracking-[0.3em] uppercase mb-3">Quantity</p>
            <div className="flex items-center gap-0 border border-white/20 w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3 text-[#f5f2ee]/50 hover:text-[#f5f2ee] transition-colors border-r border-white/20"
              >
                −
              </button>
              <span className="px-6 py-3 text-[#f5f2ee] text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3 text-[#f5f2ee]/50 hover:text-[#f5f2ee] transition-colors border-l border-white/20"
              >
                +
              </button>
            </div>
          </div>

          {/* Stock info */}
          {selectedVariant && (
            <p className="text-xs tracking-wide">
              {selectedVariant.stock === 0 ? (
                <span className="text-red-400">Out of stock</span>
              ) : selectedVariant.stock <= 5 ? (
                <span className="text-[#c9a96e]">Only {selectedVariant.stock} left</span>
              ) : (
                <span className="text-[#f5f2ee]/30">In stock</span>
              )}
            </p>
          )}

          {/* Add to cart + Wishlist */}
          <div className="flex gap-3">
            <motion.button
              onClick={handleAddToCart}
              whileTap={{ scale: 0.98 }}
              disabled={!selectedVariant || selectedVariant.stock === 0}
              className={cn(
                "flex-1 flex items-center justify-center gap-3 py-4 text-xs tracking-[0.4em] uppercase transition-all duration-300",
                selectedVariant && selectedVariant.stock > 0
                  ? "bg-[#c9a96e] text-[#0a0a0a] hover:bg-[#e8d5b0]"
                  : "bg-[#111] text-[#f5f2ee]/30 cursor-not-allowed"
              )}
            >
              <ShoppingBag size={16} strokeWidth={1.5} />
              {selectedVariant && selectedVariant.stock === 0
                ? "Sold Out"
                : "Add to Cart"}
            </motion.button>

            <motion.button
              onClick={() => {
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
              whileTap={{ scale: 0.95 }}
              className={cn(
                "w-14 flex items-center justify-center border transition-colors duration-300",
                wishlisted
                  ? "border-[#c9a96e] bg-[#c9a96e]/10"
                  : "border-white/20 hover:border-[#c9a96e]"
              )}
              aria-label="Toggle wishlist"
            >
              <Heart
                size={18}
                strokeWidth={1.5}
                className={cn(
                  "transition-colors",
                  wishlisted ? "fill-[#c9a96e] text-[#c9a96e]" : "text-[#f5f2ee]/50"
                )}
              />
            </motion.button>
          </div>

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="flex gap-2 flex-wrap pt-4 border-t border-white/5">
              {product.tags.map((tag) => (
                <span key={tag} className="text-[#f5f2ee]/20 text-xs tracking-[0.2em] uppercase">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
