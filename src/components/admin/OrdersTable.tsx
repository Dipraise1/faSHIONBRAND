"use client";

import { useState } from "react";
import { updateFulfillmentStatus } from "@/server/actions/order.actions";
import { formatPrice, cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface Order {
  id: string;
  reference: string;
  customerName: string;
  customerEmail: string;
  total: number;
  currency: string;
  paymentStatus: string;
  fulfillmentStatus: string;
  paymentMethod: string;
  createdAt: Date;
  items: { quantity: number; product: { name: string } }[];
}

interface OrdersTableProps {
  orders: Order[];
}

const paymentColors: Record<string, string> = {
  paid: "bg-green-900/30 text-green-400",
  pending: "bg-yellow-900/30 text-yellow-400",
  failed: "bg-red-900/30 text-red-400",
};

const fulfillmentColors: Record<string, string> = {
  unfulfilled: "bg-orange-900/30 text-orange-400",
  fulfilled: "bg-blue-900/30 text-blue-400",
  shipped: "bg-green-900/30 text-green-400",
};

export function OrdersTable({ orders }: OrdersTableProps) {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "paid" | "pending" | "failed">("all");

  const filtered = orders.filter((o) => filter === "all" || o.paymentStatus === filter);

  const handleFulfillmentUpdate = async (orderId: string, status: "unfulfilled" | "fulfilled" | "shipped") => {
    await updateFulfillmentStatus(orderId, status);
    toast.success("Fulfillment updated");
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {(["all", "paid", "pending", "failed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-2 text-[10px] tracking-[0.3em] uppercase transition-colors",
              filter === f ? "bg-[#c9a96e] text-[#0a0a0a]" : "bg-[#111] text-[#f5f2ee]/40 hover:text-[#f5f2ee] border border-white/10"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-[#111] border border-white/5 overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Order</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Customer</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Items</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Total</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Payment</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Fulfillment</th>
              <th className="text-left p-4 text-[#f5f2ee]/30 text-[10px] tracking-[0.3em] uppercase">Method</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-12 text-center text-[#f5f2ee]/20 text-sm">No orders found.</td>
              </tr>
            ) : (
              filtered.map((order) => (
                <tr key={order.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                  <td className="p-4">
                    <p className="text-[#f5f2ee] text-xs font-mono">{order.reference}</p>
                    <p className="text-[#f5f2ee]/30 text-[10px] mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="p-4">
                    <p className="text-[#f5f2ee] text-sm">{order.customerName}</p>
                    <p className="text-[#f5f2ee]/30 text-xs mt-0.5">{order.customerEmail}</p>
                  </td>
                  <td className="p-4 text-[#f5f2ee]/60 text-xs">
                    {order.items.reduce((sum, i) => sum + i.quantity, 0)} items
                  </td>
                  <td className="p-4 text-[#c9a96e] text-sm">{formatPrice(order.total)}</td>
                  <td className="p-4">
                    <span className={cn("text-[9px] tracking-[0.2em] uppercase px-2 py-1", paymentColors[order.paymentStatus] || "text-[#f5f2ee]/40")}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={order.fulfillmentStatus}
                      onChange={(e) => handleFulfillmentUpdate(order.id, e.target.value as "unfulfilled" | "fulfilled" | "shipped")}
                      className={cn(
                        "bg-transparent text-[9px] tracking-[0.2em] uppercase border px-2 py-1 cursor-pointer focus:outline-none",
                        fulfillmentColors[order.fulfillmentStatus] || "border-white/10"
                      )}
                    >
                      <option value="unfulfilled" className="bg-[#111] text-[#f5f2ee]">Unfulfilled</option>
                      <option value="fulfilled" className="bg-[#111] text-[#f5f2ee]">Fulfilled</option>
                      <option value="shipped" className="bg-[#111] text-[#f5f2ee]">Shipped</option>
                    </select>
                  </td>
                  <td className="p-4 text-[#f5f2ee]/40 text-xs tracking-[0.1em] uppercase">{order.paymentMethod}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
