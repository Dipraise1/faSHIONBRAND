"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const words = ["Bold.", "Refined.", "Yours."];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Animate each word in headline
      wordsRef.current.filter(Boolean).forEach((word, i) => {
        tl.from(
          word,
          {
            y: 120,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
          },
          i * 0.15
        );
      });

      // Subtitle
      tl.from(
        subRef.current,
        { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" },
        0.6
      );

      // SVG line draw
      if (lineRef.current) {
        const length = lineRef.current.getTotalLength?.() || 800;
        gsap.set(lineRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        tl.to(
          lineRef.current,
          { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" },
          0.8
        );
      }

      // Parallax on scroll
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background image with parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 scale-110"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/40 to-[#0a0a0a]" />
      </div>

      {/* SVG decorative line */}
      <svg
        className="absolute bottom-32 left-0 w-full h-px overflow-visible"
        style={{ zIndex: 2 }}
      >
        <line
          ref={lineRef}
          x1="0"
          y1="0"
          x2="100%"
          y2="0"
          stroke="#c9a96e"
          strokeWidth="0.5"
          opacity="0.6"
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="overflow-hidden mb-2">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-[#c9a96e] text-xs tracking-[0.5em] uppercase mb-8 font-light"
          >
            New Collection 2026
          </motion.p>
        </div>

        <h1
          ref={headlineRef}
          className="font-display text-[clamp(4rem,12vw,11rem)] leading-[0.9] tracking-tight mb-8 text-[#f5f2ee]"
        >
          {words.map((word, i) => (
            <span key={i} className="block overflow-hidden">
              <span
                ref={(el) => { wordsRef.current[i] = el; }}
                className="block"
              >
                {word}
              </span>
            </span>
          ))}
        </h1>

        <p
          ref={subRef}
          className="text-[#f5f2ee]/60 text-lg font-light tracking-wide max-w-md mx-auto mb-12 leading-relaxed"
        >
          Pieces crafted for those who know exactly who they are.
        </p>

        <div className="flex items-center justify-center gap-6">
          <Link
            href="/shop"
            className="group relative inline-flex items-center gap-3 border border-[#c9a96e] text-[#c9a96e] px-10 py-4 text-xs tracking-[0.3em] uppercase overflow-hidden transition-colors duration-500 hover:text-[#0a0a0a]"
          >
            <span className="absolute inset-0 bg-[#c9a96e] translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)]" />
            <span className="relative">Shop Now</span>
          </Link>

          <Link
            href="/#story"
            className="text-[#f5f2ee]/50 text-xs tracking-[0.3em] uppercase hover:text-[#f5f2ee] transition-colors duration-300"
          >
            Our Story
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#f5f2ee]/30 text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-[#c9a96e]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
