import { HeroSection } from "@/components/home/HeroSection";
import { Marquee } from "@/components/home/Marquee";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { BrandStory } from "@/components/home/BrandStory";
import { CollectionGrid } from "@/components/home/CollectionGrid";
import { Newsletter } from "@/components/home/Newsletter";
import { Footer } from "@/components/layout/Footer";
import { getProducts } from "@/server/actions/product.actions";

export default async function HomePage() {
  const products = await getProducts().catch(() => []);
  const featured = products.slice(0, 8);

  return (
    <main>
      <HeroSection />
      <Marquee className="my-0" />
      <FeaturedCollection products={featured} />
      <BrandStory />
      <CollectionGrid />
      <Newsletter />
      <Marquee direction="right" className="my-0" />
      <Footer />
    </main>
  );
}
