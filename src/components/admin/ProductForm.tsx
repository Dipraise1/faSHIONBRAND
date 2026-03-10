"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, ProductFormData } from "@/lib/validations";
import { createProduct, updateProduct } from "@/server/actions/product.actions";
import { generateSKU, cn } from "@/lib/utils";
import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Product } from "@/types";

interface ProductFormProps {
  product?: Product;
}

const categories = ["tops", "bottoms", "dresses", "outerwear", "accessories", "shoes"];
const standardSizes = ["XS", "S", "M", "L", "XL", "XXL"];

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: product
      ? {
          name: product.name,
          description: product.description,
          price: product.price,
          category: product.category,
          tags: product.tags,
          images: product.images,
          isActive: product.isActive,
          variants: product.variants.map((v) => ({
            size: v.size,
            color: v.color,
            stock: v.stock,
            sku: v.sku,
          })),
        }
      : {
          name: "",
          description: "",
          price: 0,
          category: "tops",
          tags: [],
          images: [],
          isActive: true,
          variants: [{ size: "M", color: "Black", stock: 10, sku: "" }],
        },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "variants" });
  const tags = watch("tags");
  const images = watch("images");

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    try {
      if (product) {
        await updateProduct(product.id, data);
        toast.success("Product updated");
      } else {
        await createProduct(data);
        toast.success("Product created");
      }
      router.push("/admin/products");
    } catch (e) {
      toast.error("Failed to save product");
    } finally {
      setIsSubmitting(false);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setValue("tags", [...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const addImageUrl = () => {
    const url = prompt("Enter image URL:");
    if (url?.trim()) {
      setValue("images", [...images, url.trim()]);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10 max-w-3xl">
      {/* Basic Info */}
      <div className="bg-[#111] border border-white/5 p-6 space-y-6">
        <h2 className="text-[#f5f2ee]/60 text-xs tracking-[0.4em] uppercase">Basic Info</h2>

        <div className="space-y-4">
          <div>
            <label className="text-[#f5f2ee]/40 text-xs tracking-[0.2em] uppercase block mb-2">Name</label>
            <input
              {...register("name")}
              className={cn("w-full bg-[#0a0a0a] border text-[#f5f2ee] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors",
                errors.name ? "border-red-500/50" : "border-white/10")}
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="text-[#f5f2ee]/40 text-xs tracking-[0.2em] uppercase block mb-2">Description</label>
            <textarea
              {...register("description")}
              rows={4}
              className={cn("w-full bg-[#0a0a0a] border text-[#f5f2ee] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors resize-none",
                errors.description ? "border-red-500/50" : "border-white/10")}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[#f5f2ee]/40 text-xs tracking-[0.2em] uppercase block mb-2">Price (₦)</label>
              <input
                {...register("price", { valueAsNumber: true })}
                type="number"
                className={cn("w-full bg-[#0a0a0a] border text-[#f5f2ee] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors",
                  errors.price ? "border-red-500/50" : "border-white/10")}
              />
            </div>

            <div>
              <label className="text-[#f5f2ee]/40 text-xs tracking-[0.2em] uppercase block mb-2">Category</label>
              <select
                {...register("category")}
                className="w-full bg-[#0a0a0a] border border-white/10 text-[#f5f2ee] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors"
              >
                {categories.map((c) => (
                  <option key={c} value={c} className="bg-[#0a0a0a]">{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="text-[#f5f2ee]/40 text-xs tracking-[0.2em] uppercase block mb-2">Tags</label>
            <div className="flex gap-2 flex-wrap mb-2">
              {tags.map((tag) => (
                <span key={tag} className="bg-[#c9a96e]/20 text-[#c9a96e] text-xs px-3 py-1 flex items-center gap-2">
                  {tag}
                  <button type="button" onClick={() => setValue("tags", tags.filter((t) => t !== tag))} className="hover:opacity-70">×</button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                placeholder="Add tag..."
                className="flex-1 bg-[#0a0a0a] border border-white/10 text-[#f5f2ee] px-4 py-2 text-sm focus:outline-none focus:border-[#c9a96e]"
              />
              <button type="button" onClick={addTag} className="bg-[#c9a96e]/20 text-[#c9a96e] px-4 py-2 text-xs tracking-[0.2em] uppercase">
                Add
              </button>
            </div>
          </div>

          {/* Images */}
          <div>
            <label className="text-[#f5f2ee]/40 text-xs tracking-[0.2em] uppercase block mb-2">Images</label>
            <div className="flex gap-2 flex-wrap mb-2">
              {images.map((img, i) => (
                <div key={i} className="relative w-16 h-20 bg-[#0a0a0a] overflow-hidden border border-white/10">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setValue("images", images.filter((_, idx) => idx !== i))}
                    className="absolute top-0.5 right-0.5 bg-red-900/80 text-white text-[9px] w-4 h-4 flex items-center justify-center"
                  >×</button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addImageUrl}
              className="border border-dashed border-white/20 text-[#f5f2ee]/40 px-6 py-3 text-xs tracking-[0.2em] uppercase hover:border-[#c9a96e] hover:text-[#c9a96e] transition-colors"
            >
              + Add Image URL
            </button>
            {errors.images && <p className="text-red-400 text-xs mt-1">{errors.images.message as string}</p>}
          </div>

          {/* Active toggle */}
          <div className="flex items-center gap-3">
            <input {...register("isActive")} type="checkbox" id="isActive" className="w-4 h-4 accent-[#c9a96e]" />
            <label htmlFor="isActive" className="text-[#f5f2ee]/60 text-xs tracking-[0.2em] uppercase cursor-pointer">
              Active (visible in shop)
            </label>
          </div>
        </div>
      </div>

      {/* Variants */}
      <div className="bg-[#111] border border-white/5 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[#f5f2ee]/60 text-xs tracking-[0.4em] uppercase">Variants</h2>
          <button
            type="button"
            onClick={() => append({ size: "M", color: "Black", stock: 10, sku: "" })}
            className="flex items-center gap-2 text-[#c9a96e] text-xs tracking-[0.2em] uppercase hover:opacity-70"
          >
            <Plus size={12} /> Add Variant
          </button>
        </div>

        <div className="space-y-4">
          {fields.map((field, index) => (
            <div key={field.id} className="grid grid-cols-4 gap-3 items-start">
              <div>
                <label className="text-[#f5f2ee]/30 text-[9px] tracking-[0.2em] uppercase block mb-1">Size</label>
                <select
                  {...register(`variants.${index}.size`)}
                  className="w-full bg-[#0a0a0a] border border-white/10 text-[#f5f2ee] px-3 py-2 text-xs focus:outline-none focus:border-[#c9a96e]"
                >
                  {standardSizes.map((s) => <option key={s} value={s} className="bg-[#0a0a0a]">{s}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[#f5f2ee]/30 text-[9px] tracking-[0.2em] uppercase block mb-1">Color</label>
                <input
                  {...register(`variants.${index}.color`)}
                  className="w-full bg-[#0a0a0a] border border-white/10 text-[#f5f2ee] px-3 py-2 text-xs focus:outline-none focus:border-[#c9a96e]"
                />
              </div>

              <div>
                <label className="text-[#f5f2ee]/30 text-[9px] tracking-[0.2em] uppercase block mb-1">Stock</label>
                <input
                  {...register(`variants.${index}.stock`, { valueAsNumber: true })}
                  type="number"
                  min="0"
                  className="w-full bg-[#0a0a0a] border border-white/10 text-[#f5f2ee] px-3 py-2 text-xs focus:outline-none focus:border-[#c9a96e]"
                />
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className="text-[#f5f2ee]/30 text-[9px] tracking-[0.2em] uppercase block mb-1">SKU</label>
                  <input
                    {...register(`variants.${index}.sku`)}
                    className="w-full bg-[#0a0a0a] border border-white/10 text-[#f5f2ee] px-3 py-2 text-xs focus:outline-none focus:border-[#c9a96e]"
                  />
                </div>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="p-2 text-red-400/50 hover:text-red-400 transition-colors mb-0.5"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        {errors.variants && <p className="text-red-400 text-xs">{errors.variants.message as string}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-[#c9a96e] text-[#0a0a0a] px-12 py-4 text-xs tracking-[0.4em] uppercase font-medium hover:bg-[#e8d5b0] transition-colors disabled:opacity-50"
      >
        {isSubmitting ? "Saving..." : product ? "Update Product" : "Create Product"}
      </button>
    </form>
  );
}
