"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function BrandStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const img1Ref = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1,
          pin: true,
        },
      });

      // Text slides in
      tl.from(textRef.current, { x: -80, opacity: 0, duration: 1, ease: "power3.out" }, 0);

      // Image 1 reveals
      tl.from(img1Ref.current, { clipPath: "inset(100% 0 0 0)", duration: 1.2, ease: "power4.out" }, 0.2);

      // Image 2 fades in
      tl.from(img2Ref.current, { opacity: 0, scale: 0.95, duration: 1, ease: "power3.out" }, 0.6);

      // Counter ticks
      if (counterRef.current) {
        gsap.to(counterRef.current, {
          innerHTML: "2026",
          duration: 2,
          snap: { innerHTML: 1 },
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="story" className="h-screen bg-[#0a0a0a] overflow-hidden">
      <div className="h-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div ref={textRef} className="space-y-8">
          <div>
            <span className="text-[#c9a96e] text-xs tracking-[0.5em] uppercase">Our Story</span>
            <h2 className="font-display text-[clamp(2.5rem,4vw,4.5rem)] text-[#f5f2ee] leading-[0.95] mt-4">
              Fashion that<br />
              <em className="text-[#c9a96e] not-italic">speaks</em><br />
              before you do.
            </h2>
          </div>

          <p className="text-[#f5f2ee]/50 text-sm leading-relaxed max-w-sm">
            Born from the streets of Lagos, shaped by the runways of Milan.
            MAISON is the intersection of African identity and global craft —
            pieces that hold meaning, worn by people who live with intention.
          </p>

          <div className="flex items-center gap-10 pt-4">
            <div>
              <span className="font-display text-4xl text-[#c9a96e]">500+</span>
              <p className="text-[#f5f2ee]/30 text-xs tracking-[0.2em] uppercase mt-1">Pieces Sold</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <span className="font-display text-4xl text-[#c9a96e]">12</span>
              <p className="text-[#f5f2ee]/30 text-xs tracking-[0.2em] uppercase mt-1">Countries</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <span className="font-display text-4xl text-[#c9a96e]">
                <span ref={counterRef}>2024</span>
              </span>
              <p className="text-[#f5f2ee]/30 text-xs tracking-[0.2em] uppercase mt-1">Est.</p>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="relative h-[70vh] hidden md:block">
          <div
            ref={img1Ref}
            className="absolute inset-0 rounded-none overflow-hidden"
            style={{ clipPath: "inset(0 0 0 0)" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
              alt="Fashion story"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />
          </div>

          <div
            ref={img2Ref}
            className="absolute bottom-6 -left-8 w-48 h-64 overflow-hidden border border-[#c9a96e]/30 shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80"
              alt="Detail shot"
              fill
              className="object-cover"
            />
          </div>

          {/* Large background number */}
          <div className="absolute -top-4 -right-4 font-display text-[12rem] leading-none text-white/3 pointer-events-none select-none">
            01
          </div>
        </div>
      </div>
    </section>
  );
}
