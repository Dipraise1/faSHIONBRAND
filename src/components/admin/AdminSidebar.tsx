"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingBag, BarChart3, LogOut, Layers } from "lucide-react";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/inventory", label: "Inventory", icon: Layers },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-[#0d0d0d] border-r border-white/5 flex flex-col z-40">
      <div className="p-8 border-b border-white/5">
        <Link href="/" className="font-display text-xl text-[#f5f2ee] tracking-[0.3em] uppercase">
          MAISON
        </Link>
        <p className="text-[#f5f2ee]/20 text-[10px] tracking-[0.3em] uppercase mt-1">Admin Panel</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-xs tracking-[0.15em] uppercase relative transition-colors duration-200",
                isActive
                  ? "text-[#c9a96e]"
                  : "text-[#f5f2ee]/40 hover:text-[#f5f2ee]"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="admin-active"
                  className="absolute inset-0 bg-[#c9a96e]/10 border-l-2 border-[#c9a96e]"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <item.icon size={16} strokeWidth={1.5} className="relative z-10" />
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-3 px-4 py-3 text-xs tracking-[0.15em] uppercase text-[#f5f2ee]/30 hover:text-red-400 transition-colors w-full"
        >
          <LogOut size={16} strokeWidth={1.5} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
