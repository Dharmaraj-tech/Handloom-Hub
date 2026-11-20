"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  Truck,
  Sparkles,
  Building2,
  Menu,
  X,
  CreditCard,
  ShieldCheck,
  Search,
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
    { name: "All Handlooms", href: "/products" },
    { name: "Weaver Societies & Guilds", href: "/companies" },
    {
      name: "Track Order",
      href: "/track-order",
      highlight: true,
      icon: Truck,
    },
    {
      name: "Guild Portal",
      href: "/vendor",
      icon: Building2,
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#faf6f0]/95 backdrop-blur-md border-b border-[#ebdecb] shadow-sm">
      {/* Top Banner: Direct UPI to Guilds Promise */}
      <div className="bg-gradient-to-r from-handloom-900 via-handloom-800 to-handloom-900 text-[#fdf8f4] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-goldenZari-400" />
            <span>
              <strong>Direct UPI Settlements:</strong> 100% of your product payment goes directly to the artisan company’s verified bank account.
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-handloom-200">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-goldenZari-400" /> GI-Tagged Authentic Weaves
            </span>
            <span className="flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5 text-green-400" /> Zero Middleman Margin
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Platform Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-handloom-700 to-handloom-900 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <svg className="w-7 h-7 text-goldenZari-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18M6 3v18M12 3v18M18 3v18" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-2xl font-bold tracking-tight text-handloom-950">
                  LoomVeda
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold bg-handloom-100 text-handloom-800 px-1.5 py-0.5 rounded border border-handloom-300">
                  Direct
                </span>
              </div>
              <p className="text-[11px] text-handloom-700 tracking-wide">
                Intermediate Handloom Weavers Marketplace
              </p>
            </div>
          </Link>

          {/* Search Bar (Desktop) */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-xs mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search sarees, silks, ikat, shawls..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-white rounded-full border border-handloom-200 focus:outline-none focus:ring-2 focus:ring-handloom-500/50 focus:border-handloom-500 shadow-inner"
              />
              <Search className="w-4 h-4 text-handloom-400 absolute left-3 top-2.5" />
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
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    link.highlight
                      ? "bg-handloom-700 text-white hover:bg-handloom-800 shadow-sm"
                      : isActive
                      ? "text-handloom-900 bg-handloom-100 font-semibold"
                      : "text-handloom-800 hover:text-handloom-950 hover:bg-handloom-100/60"
                  }`}
                >
                  {Icon && <Icon className={`w-4 h-4 ${link.highlight ? "text-goldenZari-400" : ""}`} />}
                  {link.name}
                </Link>
              );
            })}

            {/* Cart Link */}
            <Link
              href="/cart"
              className="relative p-2.5 ml-2 text-handloom-900 hover:bg-handloom-100 rounded-lg transition-colors"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/cart"
              className="relative p-2 text-handloom-900 hover:bg-handloom-100 rounded-lg"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-handloom-900 hover:bg-handloom-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-handloom-200 bg-[#faf6f0] px-4 pt-3 pb-6 space-y-3">
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search handlooms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-white rounded-full border border-handloom-300"
              />
              <Search className="w-4 h-4 text-handloom-400 absolute left-3 top-2.5" />
            </div>
          </form>

          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium ${
                  link.highlight
                    ? "bg-handloom-700 text-white"
                    : "text-handloom-900 hover:bg-handloom-100"
                }`}
              >
                {Icon && <Icon className="w-5 h-5 text-goldenZari-400" />}
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
