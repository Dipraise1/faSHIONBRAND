import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import Link from "next/link";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await db.product.findUnique({
    where: { id },
    include: { variants: true },
  });

  if (!product) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/products" className="text-[#f5f2ee]/30 text-xs tracking-[0.3em] uppercase hover:text-[#c9a96e] transition-colors">
          ← Products
        </Link>
        <h1 className="font-display text-4xl text-[#f5f2ee] mt-4">Edit Product</h1>
        <p className="text-[#f5f2ee]/30 text-sm mt-1">{product.name}</p>
      </div>
      <ProductForm product={product as any} />
    </div>
  );
}
