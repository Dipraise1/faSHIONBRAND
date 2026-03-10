"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const items = [
  "New Collection",
  "★",
  "Bold Pieces",
  "★",
  "Premium Quality",
  "★",
  "Free Shipping Over ₦50,000",
  "★",
  "Designed in Lagos",
  "★",
  "Worn Worldwide",
  "★",
];

interface MarqueeProps {
  direction?: "left" | "right";
  speed?: number;
  className?: string;
}

export function Marquee({ direction = "left", speed = 30, className = "" }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = track.scrollWidth / 2;

    animRef.current = gsap.to(track, {
      x: direction === "left" ? -totalWidth : totalWidth,
      duration: totalWidth / speed,
      ease: "none",
      repeat: -1,
    });

    // Pause on hover
    const parent = track.parentElement;
    const pause = () => animRef.current?.pause();
    const resume = () => animRef.current?.resume();
    parent?.addEventListener("mouseenter", pause);
    parent?.addEventListener("mouseleave", resume);

    return () => {
      animRef.current?.kill();
      parent?.removeEventListener("mouseenter", pause);
      parent?.removeEventListener("mouseleave", resume);
    };
  }, [direction, speed]);

  const allItems = [...items, ...items];

  return (
    <div className={`overflow-hidden border-t border-b border-white/10 py-4 ${className}`}>
      <div ref={trackRef} className="flex whitespace-nowrap">
        {allItems.map((item, i) => (
          <span
            key={i}
            className="inline-block px-6 text-xs tracking-[0.3em] uppercase text-[#f5f2ee]/40 flex-shrink-0"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
