import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MAISON — Premium Fashion",
  description: "Curated fashion for the bold. Premium pieces crafted with intention.",
  openGraph: {
    title: "MAISON — Premium Fashion",
    description: "Curated fashion for the bold.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased grain`}
      >
        <Providers>
          <Navbar />
          <CartDrawer />
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#111111",
                color: "#f5f2ee",
                border: "1px solid #c9a96e",
                borderRadius: "0px",
                fontFamily: "var(--font-geist-sans)",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
