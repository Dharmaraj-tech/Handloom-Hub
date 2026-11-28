import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "HANDLOOM HUB | 100% Authentic Handloom Products Direct from Weavers Society",
  description:
    "Traditional products woven on a handloom for generations. Preserving centuries of weaving heritage in every thread. Directly connecting Weavers Societies to your home. Pure cotton bedsheets, plush bath towels, and handwoven floor furnishings with live consignment tracking.",
  icons: {
    icon: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1A1412] antialiased selection:bg-[#E5B869] selection:text-[#1A1412]">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTopButton />
        </CartProvider>
      </body>
    </html>
  );
}
