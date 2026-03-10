import { getOrders } from "@/server/actions/order.actions";
import { OrdersTable } from "@/components/admin/OrdersTable";
import { formatPrice } from "@/lib/utils";

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl text-[#f5f2ee]">Orders</h1>
        <p className="text-[#f5f2ee]/30 text-sm mt-1">{orders.length} total orders</p>
      </div>
      <OrdersTable orders={orders as any} />
    </div>
  );
}
