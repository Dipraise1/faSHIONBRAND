import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-display text-3xl text-[#f5f2ee] tracking-[0.3em] uppercase">
              MAISON
            </Link>
            <p className="text-[#f5f2ee]/30 text-xs leading-relaxed mt-6 max-w-xs">
              Premium fashion born in Lagos, worn worldwide. Every piece is crafted with intention.
            </p>
          </div>

          <div>
            <h4 className="text-[#f5f2ee]/60 text-[10px] tracking-[0.4em] uppercase mb-6">Shop</h4>
            <div className="space-y-4">
              {["New Arrivals", "Tops", "Bottoms", "Outerwear", "Accessories"].map((item) => (
                <Link
                  key={item}
                  href={`/shop?category=${item.toLowerCase().replace(" ", "-")}`}
                  className="block text-[#f5f2ee]/40 text-xs tracking-wide hover:text-[#c9a96e] transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[#f5f2ee]/60 text-[10px] tracking-[0.4em] uppercase mb-6">Info</h4>
            <div className="space-y-4">
              {["Our Story", "Sustainability", "Sizing Guide", "Returns", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={`#`}
                  className="block text-[#f5f2ee]/40 text-xs tracking-wide hover:text-[#c9a96e] transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[#f5f2ee]/60 text-[10px] tracking-[0.4em] uppercase mb-6">Follow</h4>
            <div className="space-y-4">
              {["Instagram", "TikTok", "Twitter/X", "Pinterest"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="block text-[#f5f2ee]/40 text-xs tracking-wide hover:text-[#c9a96e] transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#f5f2ee]/20 text-xs tracking-wide">
            © 2026 MAISON. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-[#f5f2ee]/20 text-xs hover:text-[#f5f2ee]/40 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-[#f5f2ee]/20 text-xs hover:text-[#f5f2ee]/40 transition-colors">
              Terms of Service
            </Link>
            <Link href="/admin" className="text-[#f5f2ee]/10 text-xs hover:text-[#f5f2ee]/20 transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
