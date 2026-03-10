import { z } from "zod";

export const variantSchema = z.object({
  size: z.string().min(1),
  color: z.string().min(1),
  stock: z.number().min(0),
  sku: z.string().min(1),
});

export const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.number().positive("Price must be positive"),
  category: z.string().min(1, "Category is required"),
  tags: z.array(z.string()),
  images: z.array(z.string()).min(1, "At least one image required"),
  isActive: z.boolean(),
  variants: z.array(variantSchema).min(1, "At least one variant required"),
});

export const checkoutSchema = z.object({
  firstName: z.string().min(2, "First name required"),
  lastName: z.string().min(2, "Last name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone number required"),
  address: z.string().min(5, "Address required"),
  city: z.string().min(2, "City required"),
  state: z.string().min(2, "State required"),
  country: z.string().min(2, "Country required"),
  paymentMethod: z.enum(["stripe", "opay", "palmpay"]),
});

export const stockUpdateSchema = z.object({
  variantId: z.string(),
  stock: z.number().min(0),
});

export type ProductFormData = z.infer<typeof productSchema>;
export type CheckoutFormData = z.infer<typeof checkoutSchema>;
export type StockUpdate = z.infer<typeof stockUpdateSchema>;
