export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  variants: Variant[];
}

export interface Variant {
  id: string;
  productId: string;
  size: string;
  color: string;
  stock: number;
  sku: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  slug: string;
}

export interface Order {
  id: string;
  reference: string;
  customerEmail: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: "pending" | "paid" | "failed";
  fulfillmentStatus: "unfulfilled" | "fulfilled" | "shipped";
  paymentRef?: string;
  createdAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string;
  quantity: number;
  price: number;
  size: string;
  color: string;
  product: Product;
}

export interface ShippingAddress {
  address: string;
  city: string;
  state: string;
  country: string;
}

export type PaymentMethod = "stripe" | "opay" | "palmpay";
export type Category = "tops" | "bottoms" | "dresses" | "outerwear" | "accessories" | "shoes";
