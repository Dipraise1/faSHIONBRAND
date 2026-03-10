"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  sort: string;
  onSortChange: (sort: string) => void;
  sortOptions: { value: string; label: string }[];
  count: number;
}

export function FilterBar({
  categories,
  activeCategory,
  onCategoryChange,
  sort,
  onSortChange,
  sortOptions,
  count,
}: FilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 pb-6 border-b border-white/10">
      {/* Category pills */}
      <div className="flex items-center gap-1 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "relative px-4 py-2 text-[10px] tracking-[0.3em] uppercase transition-colors duration-300 rounded-none",
              activeCategory === cat
                ? "text-[#0a0a0a]"
                : "text-[#f5f2ee]/50 hover:text-[#f5f2ee]"
            )}
          >
            {activeCategory === cat && (
              <motion.span
                layoutId="active-filter"
                className="absolute inset-0 bg-[#c9a96e]"
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            )}
            <span className="relative z-10">{cat === "all" ? "All" : cat}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-6">
        <span className="text-[#f5f2ee]/30 text-xs tracking-[0.2em] uppercase">
          {count} pieces
        </span>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="bg-transparent text-[#f5f2ee]/50 text-xs tracking-[0.2em] uppercase border border-white/10 px-3 py-2 cursor-pointer focus:outline-none focus:border-[#c9a96e]"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#111]">
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
