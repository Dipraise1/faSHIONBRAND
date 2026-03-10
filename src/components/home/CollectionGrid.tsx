"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    name: "Tops",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    href: "/shop?category=tops",
    count: "24 pieces",
  },
  {
    name: "Bottoms",
    image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=600&q=80",
    href: "/shop?category=bottoms",
    count: "18 pieces",
  },
  {
    name: "Outerwear",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
    href: "/shop?category=outerwear",
    count: "12 pieces",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80",
    href: "/shop?category=accessories",
    count: "30 pieces",
  },
];

export function CollectionGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.filter(Boolean).forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
          delay: i * 0.1,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 flex items-end justify-between">
          <h2 className="font-display text-[clamp(2rem,4vw,4rem)] text-[#f5f2ee]">
            Shop by<br />
            <em className="text-[#c9a96e] not-italic">Category</em>
          </h2>
          <p className="text-[#f5f2ee]/30 text-xs tracking-[0.3em] uppercase hidden md:block">
            Every occasion, every mood.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <div
              key={cat.name}
              ref={(el) => { cardsRef.current[i] = el; }}
            >
              <Link href={cat.href} className="group block relative overflow-hidden">
                <div className="aspect-[3/4] relative overflow-hidden bg-[#111]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110"
                    style={{ backgroundImage: `url('${cat.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-[#0a0a0a]/20 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-display text-[#f5f2ee] text-xl mb-1">{cat.name}</h3>
                    <p className="text-[#f5f2ee]/50 text-xs tracking-[0.2em] uppercase translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                      {cat.count}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
