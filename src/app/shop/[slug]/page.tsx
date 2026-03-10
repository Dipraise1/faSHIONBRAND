import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/server/actions/product.actions";
import { ProductDetail } from "@/components/product/ProductDetail";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { Footer } from "@/components/layout/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) return { title: "Not Found" };
  return {
    title: `${product.name} — MAISON`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);

  if (!product) notFound();

  const related = await getProducts({ category: product.category })
    .then((products) =>
      products.filter((p) => p.id !== product.id).slice(0, 4)
    )
    .catch(() => []);

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <ProductDetail product={product} />
      <RelatedProducts products={related} />
      <Footer />
    </main>
  );
}
