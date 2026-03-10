"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { Product } from "@/types";
import { FilterBar } from "./FilterBar";

interface ProductGridProps {
  products: Product[];
  initialCategory?: string;
  initialSearch?: string;
}

const categories = [
  "all",
  "new",
  "tops",
  "bottoms",
  "dresses",
  "outerwear",
  "accessories",
  "shoes",
  "sale",
];

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function ProductGrid({
  products,
  initialCategory = "all",
  initialSearch = "",
}: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : "all"
  );
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState(initialSearch);

  const filtered = useMemo(() => {
    return products
      .filter((p) => {
        if (activeCategory === "all") return true;
        if (activeCategory === "new") return true; // sorted by newest below
        if (activeCategory === "sale") return p.tags.includes("sale");
        return p.category === activeCategory;
      })
      .filter((p) => {
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sort === "price-asc") return a.price - b.price;
        if (sort === "price-desc") return b.price - a.price;
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
  }, [products, activeCategory, sort, search]);

  return (
    <div>
      {/* Search */}
      <div className="relative mb-6">
        <Search
          size={14}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#f5f2ee]/30 pointer-events-none"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search pieces..."
          className="w-full bg-[#111] border border-white/10 text-[#f5f2ee] pl-10 pr-10 py-3 text-sm placeholder-[#f5f2ee]/20 focus:outline-none focus:border-[#c9a96e] transition-colors"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#f5f2ee]/30 hover:text-[#f5f2ee] transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <FilterBar
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        sort={sort}
        onSortChange={setSort}
        sortOptions={sortOptions}
        count={filtered.length}
      />

      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-32 text-center"
          >
            <p className="font-display text-4xl text-[#f5f2ee]/10">
              No pieces found.
            </p>
            <p className="text-[#f5f2ee]/30 text-sm mt-4 tracking-wide">
              Try a different category or check back soon.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
