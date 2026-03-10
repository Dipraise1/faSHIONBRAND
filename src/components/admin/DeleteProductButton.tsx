"use client";

import { useState } from "react";
import { deleteProduct } from "@/server/actions/product.actions";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export function DeleteProductButton({ id }: { id: string }) {
  const [confirm, setConfirm] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    await deleteProduct(id);
    toast.success("Product hidden");
    router.refresh();
  };

  if (confirm) {
    return (
      <div className="flex items-center gap-2">
        <button onClick={handleDelete} className="text-red-400 text-xs tracking-[0.2em] uppercase hover:opacity-70">
          Confirm
        </button>
        <button onClick={() => setConfirm(false)} className="text-[#f5f2ee]/30 text-xs tracking-[0.2em] uppercase">
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirm(true)}
      className="text-[#f5f2ee]/20 text-xs tracking-[0.2em] uppercase hover:text-red-400 transition-colors"
    >
      Delete
    </button>
  );
}
