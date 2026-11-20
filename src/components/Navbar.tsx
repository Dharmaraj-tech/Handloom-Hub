"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  Truck,
  Building2,
  Menu,
  X,
  CreditCard,
  ShieldCheck,
  Search,
  Lock,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?query=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const navLinks = [
    { name: "All Products", href: "/products" },
    { name: "Bedsheets", href: "/products?category=Bedsheet" },
    { name: "Towels", href: "/products?category=Towels" },
    { name: "Floor Mats", href: "/products?category=Floor mat" },
    { name: "Companies", href: "/companies" },
    {
      name: "Track Order",
      href: "/track-order",
      highlight: true,
      icon: Truck,
    },
    {
      name: "Admin Portal",
      href: "/admin",
      icon: Lock,
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#faf6f0]/95 backdrop-blur-md border-b border-[#ebdecb] shadow-sm">
      {/* Top Banner: Direct UPI to Companies */}
      <div className="bg-[#2b1f1d] text-[#fdf8f4] text-xs py-2 px-4 border-b border-[#3c2a27]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-goldenZari-400 shrink-0" />
            <span>
              <strong>Direct UPI Payments:</strong> Money transfers directly to the verified bank account of AKM Textiles, ABC Textiles, Sri Traders, or Pranav Impex.
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-4 text-handloom-200">
            <span>Bedsheets • Towels • Floor Mats</span>
            <span className="text-gray-400">|</span>
            <span className="flex items-center gap-1 text-goldenZari-400">
              <CreditCard className="w-3.5 h-3.5" /> Instant Bank Routing
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Platform Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-handloom-900 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <span className="font-serif font-black text-goldenZari-400 text-lg">ST</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-2xl font-bold tracking-tight text-handloom-950">
                  Sri Traders
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold bg-handloom-100 text-handloom-800 px-2 py-0.5 rounded border border-handloom-300">
                  Direct Market
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-medium">
                Intermediate Textile & Handloom Commerce
              </p>
            </div>
          </Link>

          {/* Search Bar (Desktop) */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-xs mx-6">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search bedsheets, towels, mats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-white rounded-full border border-handloom-200 focus:outline-none focus:ring-2 focus:ring-handloom-600 focus:border-handloom-600 shadow-inner"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </form>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                    link.highlight
                      ? "bg-handloom-800 text-white hover:bg-black shadow-sm"
                      : link.name === "Admin Portal"
                      ? "text-handloom-900 bg-handloom-100 hover:bg-handloom-200 border border-handloom-300"
                      : isActive
                      ? "text-handloom-950 bg-handloom-100 font-bold"
                      : "text-gray-700 hover:text-handloom-950 hover:bg-handloom-100/70"
                  }`}
                >
                  {Icon && <Icon className={`w-3.5 h-3.5 ${link.highlight ? "text-goldenZari-400" : ""}`} />}
                  {link.name}
                </Link>
              );
            })}

            {/* Cart Link */}
            <Link
              href="/cart"
              className="relative p-2 ml-2 text-handloom-950 hover:bg-handloom-100 rounded-lg transition-colors"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-handloom-800 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/cart"
              className="relative p-2 text-handloom-950 hover:bg-handloom-100 rounded-lg"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-handloom-800 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-handloom-950 hover:bg-handloom-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-handloom-200 bg-[#faf6f0] px-4 pt-3 pb-6 space-y-2">
          <form onSubmit={handleSearch} className="mb-3">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search bedsheets, towels, mats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-white rounded-full border border-handloom-300"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </form>

          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold ${
                  link.highlight
                    ? "bg-handloom-800 text-white"
                    : "text-handloom-900 hover:bg-handloom-100"
                }`}
              >
                {Icon && <Icon className="w-4 h-4 text-goldenZari-400" />}
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
