import { ProductForm } from "@/components/admin/ProductForm";
import Link from "next/link";

export default function NewProductPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/products" className="text-[#f5f2ee]/30 text-xs tracking-[0.3em] uppercase hover:text-[#c9a96e] transition-colors">
          ← Products
        </Link>
        <h1 className="font-display text-4xl text-[#f5f2ee] mt-4">New Product</h1>
      </div>
      <ProductForm />
    </div>
  );
}
