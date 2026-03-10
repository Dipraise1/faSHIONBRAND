"use client";

import { useState } from "react";
import { bulkUpdateStock } from "@/server/actions/inventory.actions";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Save } from "lucide-react";

interface Variant {
  id: string;
  size: string;
  color: string;
  stock: number;
  sku: string;
  product: { id: string; name: string };
}

interface InventoryEditorProps {
  variants: Variant[];
}

export function InventoryEditor({ variants }: InventoryEditorProps) {
  const router = useRouter();
  const [stocks, setStocks] = useState<Record<string, number>>(
    Object.fromEntries(variants.map((v) => [v.id, v.stock]))
  );
  const [isSaving, setIsSaving] = useState(false);
  const [filter, setFilter] = useState<"all" | "low" | "out">("all");

  const filtered = variants.filter((v) => {
    if (filter === "low") return stocks[v.id] > 0 && stocks[v.id] <= 5;
    if (filter === "out") return stocks[v.id] === 0;
    return true;
  });

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await bulkUpdateStock(
        Object.entries(stocks).map(([variantId, stock]) => ({ variantId, stock }))
      );
      toast.success("Stock updated");
      router.refresh();
    } catch {
      toast.error("Failed to update stock");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {(["all", "low", "out"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2 text-[10px] tracking-[0.3em] uppercase transition-colors",
                filter === f ? "bg-[#c9a96e] text-[#0a0a0a]" : "bg-[#111] text-[#f5f2ee]/40 hover:text-[#f5f2ee] border border-white/10"
              )}
            >
              {f === "all" ? "All" : f === "low" ? "Low Stock" : "Out of Stock"}
            </button>
          ))}
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 bg-[#c9a96e] text-[#0a0a0a] px-6 py-3 text-xs tracking-[0.3em] uppercase font-medium hover:bg-[#e8d5b0] transition-colors disabled:opacity-50"
        >
          <Save size={14} />
          {isSaving ? "Saving..." : "Save All"}
        </button>
      </div>

      <div className="bg-[#111] border border-white/5 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Product</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Size</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Color</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">SKU</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Stock</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((variant) => {
              const stock = stocks[variant.id];
              return (
                <tr key={variant.id} className={cn(
                  "border-b border-white/5 transition-colors",
                  stock === 0 ? "bg-red-900/5" :
                  stock <= 5 ? "bg-yellow-900/5" : ""
                )}>
                  <td className="p-4 text-[#f5f2ee] text-sm">{variant.product.name}</td>
                  <td className="p-4 text-[#f5f2ee]/60 text-xs tracking-[0.2em] uppercase">{variant.size}</td>
                  <td className="p-4 text-[#f5f2ee]/60 text-xs">{variant.color}</td>
                  <td className="p-4 text-[#f5f2ee]/30 text-xs font-mono">{variant.sku}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="0"
                        value={stock}
                        onChange={(e) => setStocks({ ...stocks, [variant.id]: parseInt(e.target.value) || 0 })}
                        className={cn(
                          "w-20 bg-[#0a0a0a] border text-sm text-center py-1.5 focus:outline-none focus:border-[#c9a96e] transition-colors",
                          stock === 0 ? "border-red-500/40 text-red-400" :
                          stock <= 5 ? "border-yellow-500/40 text-yellow-400" :
                          "border-white/10 text-[#f5f2ee]"
                        )}
                      />
                      {stock === 0 && (
                        <span className="text-[9px] tracking-[0.2em] uppercase text-red-400">Out</span>
                      )}
                      {stock > 0 && stock <= 5 && (
                        <span className="text-[9px] tracking-[0.2em] uppercase text-yellow-400">Low</span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
