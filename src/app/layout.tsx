import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "LoomVeda | Intermediate Handloom Weavers Marketplace",
  description:
    "Direct-to-Weaver handloom marketplace. Buy authentic GI-tagged Kanchipuram silk, Pochampally Ikat, Chanderi, and Kashmiri Pashmina with direct UPI payments to artisan society bank accounts and real-time live order tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#faf6f0] text-[#2b1f1d] antialiased selection:bg-handloom-200 selection:text-handloom-900">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
