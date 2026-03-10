import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

interface RelatedProductsProps {
  products: Product[];
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section className="border-t border-white/5 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-[#c9a96e] text-[10px] tracking-[0.5em] uppercase">
            You May Also Like
          </span>
          <h2 className="font-display text-3xl text-[#f5f2ee] mt-2">
            Related Pieces
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
          {products.map((product) => {
            const totalStock = product.variants.reduce(
              (sum, v) => sum + v.stock,
              0
            );
            return (
              <Link
                key={product.id}
                href={`/shop/${product.slug}`}
                className="group block"
              >
                <div className="relative overflow-hidden bg-[#111] aspect-[3/4]">
                  {product.images[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center">
                      <span className="text-[#f5f2ee]/5 font-display text-6xl">
                        M
                      </span>
                    </div>
                  )}
                  {totalStock === 0 && (
                    <div className="absolute top-3 left-3 bg-[#0a0a0a]/90 text-[#f5f2ee]/60 text-[9px] tracking-[0.3em] uppercase px-2.5 py-1.5">
                      Sold Out
                    </div>
                  )}
                </div>

                <div className="mt-4 flex justify-between items-start gap-2">
                  <div>
                    <h3 className="text-[#f5f2ee] text-sm font-light tracking-wide leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-[#f5f2ee]/30 text-xs mt-1 tracking-[0.1em] uppercase">
                      {product.category}
                    </p>
                  </div>
                  <span className="text-[#c9a96e] text-sm flex-shrink-0">
                    {formatPrice(product.price)}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
