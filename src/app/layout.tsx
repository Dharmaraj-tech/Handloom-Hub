import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Sri Traders | Intermediate Handloom & Home Textiles",
  description:
    "Direct intermediate handloom and home textiles platform connecting AKM Textiles, ABC Textiles, Sri Traders, and Pranav Impex. Premium Bedsheets, Towels, and Floor Mats with direct UPI payments to company bank accounts and live consignment tracking.",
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
