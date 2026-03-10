import { getProducts } from "@/server/actions/product.actions";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Shop — MAISON",
  description: "Browse our curated collection of premium fashion pieces.",
};

const categoryLabels: Record<string, string> = {
  new: "New Arrivals",
  sale: "Sale",
  tops: "Tops",
  bottoms: "Bottoms",
  dresses: "Dresses",
  outerwear: "Outerwear",
  accessories: "Accessories",
  shoes: "Shoes",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { category, search } = await searchParams;
  const products = await getProducts().catch(() => []);

  const pageTitle =
    category && category !== "all"
      ? (categoryLabels[category] ?? category)
      : "Shop All";

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
        <div className="mb-3">
          <span className="text-[#c9a96e] text-[10px] tracking-[0.5em] uppercase">
            Collection
          </span>
        </div>
        <h1 className="font-display text-[clamp(3rem,7vw,7rem)] text-[#f5f2ee] leading-[0.9]">
          {pageTitle}
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-32">
        <ProductGrid
          products={products}
          initialCategory={category || "all"}
          initialSearch={search || ""}
        />
      </div>

      <Footer />
    </main>
  );
}
