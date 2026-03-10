import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const products = [
  {
    name: "Oversized Linen Blazer",
    slug: "oversized-linen-blazer",
    description:
      "A structured yet effortlessly relaxed blazer crafted from premium European linen. The perfect balance of tailored elegance and comfortable wear.",
    price: 85000,
    category: "outerwear",
    tags: ["linen", "blazer", "summer", "premium"],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4857?w=800&q=80",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80",
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&q=80",
    ],
    variants: [
      { size: "XS", color: "Ivory", stock: 8, sku: "OLB-XSIV-001" },
      { size: "S", color: "Ivory", stock: 12, sku: "OLB-SIV-001" },
      { size: "M", color: "Ivory", stock: 15, sku: "OLB-MIV-001" },
      { size: "L", color: "Ivory", stock: 10, sku: "OLB-LIV-001" },
      { size: "S", color: "Black", stock: 6, sku: "OLB-SBK-001" },
      { size: "M", color: "Black", stock: 9, sku: "OLB-MBK-001" },
    ],
  },
  {
    name: "Wide Leg Trousers",
    slug: "wide-leg-trousers",
    description:
      "High-waisted wide-leg trousers with a fluid drape and clean silhouette. Crafted from a premium crepe blend that moves beautifully.",
    price: 55000,
    category: "bottoms",
    tags: ["trousers", "wide-leg", "formal", "versatile"],
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80",
      "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=800&q=80",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80",
    ],
    variants: [
      { size: "XS", color: "Black", stock: 10, sku: "WLT-XSBK-001" },
      { size: "S", color: "Black", stock: 14, sku: "WLT-SBK-001" },
      { size: "M", color: "Black", stock: 16, sku: "WLT-MBK-001" },
      { size: "L", color: "Black", stock: 11, sku: "WLT-LBK-001" },
      { size: "M", color: "Camel", stock: 7, sku: "WLT-MCM-001" },
      { size: "L", color: "Camel", stock: 5, sku: "WLT-LCM-001" },
    ],
  },
  {
    name: "Silk Slip Dress",
    slug: "silk-slip-dress",
    description:
      "A timeless silk slip dress that transitions effortlessly from day to night. Features a bias-cut silhouette that celebrates the natural form.",
    price: 95000,
    category: "dresses",
    tags: ["silk", "dress", "evening", "luxury"],
    images: [
      "https://images.unsplash.com/photo-1566479179817-0b9285c77ab5?w=800&q=80",
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&q=80",
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=800&q=80",
    ],
    variants: [
      { size: "XS", color: "Champagne", stock: 4, sku: "SSD-XSCH-001" },
      { size: "S", color: "Champagne", stock: 8, sku: "SSD-SCH-001" },
      { size: "M", color: "Champagne", stock: 6, sku: "SSD-MCH-001" },
      { size: "S", color: "Midnight", stock: 3, sku: "SSD-SMN-001" },
      { size: "M", color: "Midnight", stock: 5, sku: "SSD-MMN-001" },
    ],
  },
  {
    name: "Cotton Crew Tee",
    slug: "cotton-crew-tee",
    description:
      "A perfectly weighted cotton jersey tee with a relaxed fit. Made from 100% Egyptian cotton for an incomparably soft hand feel.",
    price: 25000,
    category: "tops",
    tags: ["cotton", "tee", "basics", "casual"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80",
    ],
    variants: [
      { size: "XS", color: "White", stock: 20, sku: "CCT-XSWH-001" },
      { size: "S", color: "White", stock: 25, sku: "CCT-SWH-001" },
      { size: "M", color: "White", stock: 30, sku: "CCT-MWH-001" },
      { size: "L", color: "White", stock: 22, sku: "CCT-LWH-001" },
      { size: "XL", color: "White", stock: 15, sku: "CCT-XLWH-001" },
      { size: "S", color: "Black", stock: 0, sku: "CCT-SBK-001" },
      { size: "M", color: "Black", stock: 18, sku: "CCT-MBK-001" },
    ],
  },
  {
    name: "Structured Tote Bag",
    slug: "structured-tote-bag",
    description:
      "A refined structured tote crafted from full-grain leather with brass hardware. Spacious interior with deliberate compartments.",
    price: 120000,
    category: "accessories",
    tags: ["bag", "leather", "tote", "accessories"],
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&q=80",
    ],
    variants: [
      { size: "OS", color: "Tan", stock: 12, sku: "STB-OSTAN-001" },
      { size: "OS", color: "Black", stock: 8, sku: "STB-OSBK-001" },
    ],
  },
  {
    name: "Ribbed Knit Set",
    slug: "ribbed-knit-set",
    description:
      "A co-ord set featuring a cropped ribbed tank and matching midi skirt. Crafted from a luxuriously soft viscose-blend knit.",
    price: 72000,
    category: "tops",
    tags: ["knit", "set", "co-ord", "casual"],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    ],
    variants: [
      { size: "XS", color: "Ecru", stock: 6, sku: "RKS-XSEC-001" },
      { size: "S", color: "Ecru", stock: 10, sku: "RKS-SEC-001" },
      { size: "M", color: "Ecru", stock: 8, sku: "RKS-MEC-001" },
      { size: "L", color: "Ecru", stock: 4, sku: "RKS-LEC-001" },
    ],
  },
  {
    name: "Leather Belt",
    slug: "leather-belt",
    description:
      "A minimalist leather belt with a sleek rectangular buckle. Finished in full-grain vegetable-tanned leather that ages beautifully.",
    price: 18000,
    category: "accessories",
    tags: ["belt", "leather", "accessories", "minimal"],
    images: [
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80",
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
      "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800&q=80",
    ],
    variants: [
      { size: "S", color: "Black", stock: 15, sku: "LB-SBK-001" },
      { size: "M", color: "Black", stock: 18, sku: "LB-MBK-001" },
      { size: "L", color: "Black", stock: 12, sku: "LB-LBK-001" },
      { size: "M", color: "Tan", stock: 10, sku: "LB-MTN-001" },
    ],
  },
  {
    name: "Trench Coat",
    slug: "trench-coat",
    description:
      "A modern interpretation of the classic trench. Double-breasted with a belted waist and storm flap, crafted from water-resistant cotton gabardine.",
    price: 185000,
    category: "outerwear",
    tags: ["trench", "coat", "outerwear", "classic"],
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=800&q=80",
      "https://images.unsplash.com/photo-1548544149-4112d838cf3d?w=800&q=80",
    ],
    variants: [
      { size: "XS", color: "Camel", stock: 3, sku: "TC-XSCM-001" },
      { size: "S", color: "Camel", stock: 5, sku: "TC-SCM-001" },
      { size: "M", color: "Camel", stock: 7, sku: "TC-MCM-001" },
      { size: "L", color: "Camel", stock: 4, sku: "TC-LCM-001" },
      { size: "M", color: "Black", stock: 2, sku: "TC-MBK-001" },
    ],
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Admin user — try create, skip if exists
  try {
    const exists = await prisma.adminUser.findUnique({
      where: { email: "admin@maison.com" },
    });
    if (!exists) {
      const passwordHash = await bcrypt.hash("admin123", 12);
      await prisma.adminUser.create({
        data: {
          email: "admin@maison.com",
          passwordHash,
          name: "MAISON Admin",
        },
      });
      console.log("✅ Admin user created");
    } else {
      console.log("⏭️  Admin user exists");
    }
  } catch (e) {
    console.warn("⚠️  Could not create admin user:", (e as Error).message);
  }

  // Products — create new, update images on existing
  for (const product of products) {
    const { variants, ...productData } = product;

    try {
      const existing = await prisma.product.findUnique({
        where: { slug: productData.slug },
      });

      if (!existing) {
        await prisma.product.create({
          data: {
            ...productData,
            variants: { create: variants },
          },
        });
        console.log("✅ Created:", productData.name);
      } else {
        // Non-transactional image update
        await prisma.product.update({
          where: { slug: productData.slug },
          data: { images: productData.images },
        });
        console.log("🖼️  Images updated:", productData.name);
      }
    } catch (e) {
      console.warn("⚠️  Skipped:", productData.name, (e as Error).message);
    }
  }

  console.log("🎉 Done!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
