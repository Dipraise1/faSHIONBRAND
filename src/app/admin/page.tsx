import { db } from "@/lib/db";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { Package, ShoppingBag, TrendingUp, AlertTriangle } from "lucide-react";

export default async function AdminDashboard() {
  const [products, orders, variants] = await Promise.all([
    db.product.count({ where: { isActive: true } }),
    db.order.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    db.variant.findMany({ where: { stock: { lte: 5 } }, include: { product: true } }),
  ]);

  const totalRevenue = await db.order.aggregate({
    where: { paymentStatus: "paid" },
    _sum: { total: true },
  });

  const pendingOrders = await db.order.count({ where: { paymentStatus: "pending" } });

  const stats = [
    { label: "Active Products", value: products, icon: Package, href: "/admin/products" },
    { label: "Pending Orders", value: pendingOrders, icon: ShoppingBag, href: "/admin/orders" },
    { label: "Total Revenue", value: formatPrice(totalRevenue._sum.total || 0), icon: TrendingUp, href: "/admin/orders" },
    { label: "Low Stock Items", value: variants.length, icon: AlertTriangle, href: "/admin/inventory" },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-4xl text-[#f5f2ee]">Dashboard</h1>
        <p className="text-[#f5f2ee]/30 text-sm mt-2">Welcome back, here&apos;s your overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <div className="bg-[#111] border border-white/5 p-6 hover:border-[#c9a96e]/30 transition-colors group">
              <div className="flex items-start justify-between mb-4">
                <stat.icon size={20} strokeWidth={1.5} className="text-[#c9a96e]" />
              </div>
              <div className="font-display text-3xl text-[#f5f2ee] mb-1">{stat.value}</div>
              <p className="text-[#f5f2ee]/30 text-xs tracking-[0.2em] uppercase">{stat.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-[#111] border border-white/5 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[#f5f2ee] text-sm tracking-[0.2em] uppercase">Recent Orders</h2>
            <Link href="/admin/orders" className="text-[#c9a96e] text-xs tracking-[0.2em] uppercase hover:opacity-70">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="text-[#f5f2ee]/20 text-sm text-center py-8">No orders yet.</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="flex items-center justify-between py-3 border-b border-white/5">
                  <div>
                    <p className="text-[#f5f2ee] text-sm">{order.customerName}</p>
                    <p className="text-[#f5f2ee]/30 text-xs mt-0.5">{order.reference}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#c9a96e] text-sm">{formatPrice(order.total)}</p>
                    <span className={`text-[9px] tracking-[0.2em] uppercase px-2 py-0.5 mt-1 inline-block ${
                      order.paymentStatus === "paid" ? "bg-green-900/30 text-green-400" :
                      order.paymentStatus === "failed" ? "bg-red-900/30 text-red-400" :
                      "bg-yellow-900/30 text-yellow-400"
                    }`}>
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-[#111] border border-white/5 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[#f5f2ee] text-sm tracking-[0.2em] uppercase">Low Stock Alert</h2>
            <Link href="/admin/inventory" className="text-[#c9a96e] text-xs tracking-[0.2em] uppercase hover:opacity-70">
              Manage
            </Link>
          </div>
          <div className="space-y-3">
            {variants.length === 0 ? (
              <p className="text-[#f5f2ee]/20 text-sm text-center py-8">All items well stocked.</p>
            ) : (
              variants.slice(0, 6).map((v) => (
                <div key={v.id} className="flex items-center justify-between py-2 border-b border-white/5">
                  <div>
                    <p className="text-[#f5f2ee] text-xs">{v.product.name}</p>
                    <p className="text-[#f5f2ee]/30 text-[10px] mt-0.5">{v.size} · {v.color}</p>
                  </div>
                  <span className={`text-xs font-bold ${v.stock === 0 ? "text-red-400" : "text-yellow-400"}`}>
                    {v.stock} left
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
