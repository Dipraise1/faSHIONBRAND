"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types";

gsap.registerPlugin(ScrollTrigger);

interface FeaturedCollectionProps {
  products: Product[];
}

export function FeaturedCollection({ products }: FeaturedCollectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.from(titleRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
        },
      });

      // Horizontal scroll
      const track = trackRef.current;
      if (!track || !sectionRef.current) return;

      const totalWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalWidth + window.innerHeight}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [products]);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[#0a0a0a]">
      <div className="px-6 pt-24 pb-8">
        <div className="flex items-end justify-between max-w-7xl mx-auto">
          <h2
            ref={titleRef}
            className="font-display text-[clamp(2.5rem,5vw,5rem)] text-[#f5f2ee] leading-[0.9]"
          >
            Featured<br />
            <em className="text-[#c9a96e] not-italic">Collection</em>
          </h2>
          <Link
            href="/shop"
            className="text-xs tracking-[0.3em] uppercase text-[#f5f2ee]/40 hover:text-[#c9a96e] transition-colors border-b border-white/10 pb-1"
          >
            View All
          </Link>
        </div>
      </div>

      <div ref={trackRef} className="flex items-center gap-6 px-6 pb-24">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="flex-shrink-0 w-[340px] md:w-[420px] group cursor-pointer"
          >
            <Link href={`/shop/${product.slug}`}>
              <div className="relative overflow-hidden bg-[#111] aspect-[3/4]">
                {product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 340px, 420px"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center">
                    <span className="text-[#f5f2ee]/10 font-display text-6xl">M</span>
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0a0a0a]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="text-[#f5f2ee] text-xs tracking-[0.4em] uppercase border border-[#f5f2ee]/60 px-6 py-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    View Piece
                  </span>
                </div>

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-[#0a0a0a]/80 text-[#c9a96e] text-[9px] tracking-[0.3em] uppercase px-3 py-1.5">
                    {product.category}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-start justify-between">
                <div>
                  <h3 className="text-[#f5f2ee] text-sm tracking-wide">{product.name}</h3>
                  <p className="text-[#f5f2ee]/40 text-xs mt-1 tracking-wide">
                    {product.variants.length} variants
                  </p>
                </div>
                <span className="text-[#c9a96e] text-sm font-light">
                  {formatPrice(product.price)}
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
