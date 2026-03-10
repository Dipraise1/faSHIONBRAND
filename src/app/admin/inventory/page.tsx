import { getAllVariants } from "@/server/actions/inventory.actions";
import { InventoryEditor } from "@/components/admin/InventoryEditor";

export default async function InventoryPage() {
  const variants = await getAllVariants();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl text-[#f5f2ee]">Inventory</h1>
        <p className="text-[#f5f2ee]/30 text-sm mt-1">Manage stock levels across all variants</p>
      </div>
      <InventoryEditor variants={variants as any} />
    </div>
  );
}
