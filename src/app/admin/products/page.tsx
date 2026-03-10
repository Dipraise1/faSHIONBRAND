import Link from "next/link";
import Image from "next/image";
import { getAllProducts } from "@/server/actions/product.actions";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import { formatPrice } from "@/lib/utils";
import { Plus } from "lucide-react";

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-4xl text-[#f5f2ee]">Products</h1>
          <p className="text-[#f5f2ee]/30 text-sm mt-1">{products.length} total products</p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 bg-[#c9a96e] text-[#0a0a0a] px-6 py-3 text-xs tracking-[0.3em] uppercase font-medium hover:bg-[#e8d5b0] transition-colors"
        >
          <Plus size={14} />
          Add Product
        </Link>
      </div>

      <div className="bg-[#111] border border-white/5 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Product</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Category</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Price</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Stock</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Status</th>
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-12 text-center text-[#f5f2ee]/20 text-sm">
                  No products yet. <Link href="/admin/products/new" className="text-[#c9a96e] hover:underline">Add your first product.</Link>
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
                return (
                  <tr key={product.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="relative w-10 h-12 bg-[#0a0a0a] overflow-hidden flex-shrink-0">
                          {product.images[0] ? (
                            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="text-[#f5f2ee]/10 text-xs font-display">M</span>
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-[#f5f2ee] text-sm">{product.name}</p>
                          <p className="text-[#f5f2ee]/30 text-xs mt-0.5">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-[#f5f2ee]/50 text-xs tracking-[0.1em] uppercase">{product.category}</td>
                    <td className="p-4 text-[#c9a96e] text-sm">{formatPrice(product.price)}</td>
                    <td className="p-4">
                      <span className={`text-xs font-medium ${
                        totalStock === 0 ? "text-red-400" :
                        totalStock <= 10 ? "text-yellow-400" :
                        "text-green-400"
                      }`}>
                        {totalStock} units
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`text-[9px] tracking-[0.2em] uppercase px-2 py-1 ${
                        product.isActive ? "bg-green-900/30 text-green-400" : "bg-red-900/30 text-red-400"
                      }`}>
                        {product.isActive ? "Active" : "Hidden"}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-4 justify-end">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="text-[#f5f2ee]/40 text-xs tracking-[0.2em] uppercase hover:text-[#c9a96e] transition-colors"
                        >
                          Edit
                        </Link>
                        <DeleteProductButton id={product.id} />
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
