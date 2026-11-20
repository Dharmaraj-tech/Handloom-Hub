"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  Truck,
  Menu,
  X,
  Search,
  Lock,
  Heart,
  User,
  ShieldCheck,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?query=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const navLinks = [
    { name: "Collection", href: "/products" },
    { name: "Bedsheets", href: "/products?category=Bedsheet" },
    { name: "Towels", href: "/products?category=Towels" },
    { name: "Floor Mats", href: "/products?category=Floor mat" },
    { name: "Artisan Houses", href: "/companies" },
    { name: "Track Consignment", href: "/track-order" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F7F2E8]/95 backdrop-blur-md border-b border-[#E5D9C9]">
      {/* Luxury Heritage Announcement Bar */}
      <div className="bg-[#332B27] text-[#F7F2E8] text-[11px] py-2 px-4 border-b border-[#3e342f] tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D]"></span>
            <span>
              <strong>Direct UPI Settlements:</strong> 100% credited to verified bank accounts of AKM Textiles, ABC Textiles, Sri Traders & Pranav Impex
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-[#E8DDCC] font-light">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A46D]" /> Silk Mark & Handloom Certified
            </span>
            <span>Pan-India Insured Dispatch</span>
          </div>
        </div>
      </div>

      {/* Main Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left Brand Wordmark */}
          <Link href="/" className="flex flex-col items-start group">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#332B27] group-hover:text-[#722F37] transition-colors">
                SRI TRADERS
              </span>
              <span className="text-[9px] font-sans tracking-[0.25em] text-[#C5A46D] uppercase font-semibold">
                TANTU
              </span>
            </div>
            <span className="text-[10px] tracking-[0.18em] text-[#665A50] uppercase -mt-0.5 font-light">
              Woven with Tradition • Made for Generations
            </span>
          </Link>

          {/* Center Navigation Links (Editorial Minimal) */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.12em] font-medium transition-colors relative py-1 ${
                    isActive
                      ? "text-[#722F37] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#722F37]"
                      : "text-[#332B27] hover:text-[#722F37]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons (Minimal & Luxury) */}
          <div className="flex items-center space-x-4">
            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-[#332B27] hover:text-[#722F37] transition-colors"
              title="Search Textiles"
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
            </button>

            {/* Account / Admin Portal */}
            <Link
              href="/admin"
              className="p-2 text-[#332B27] hover:text-[#722F37] transition-colors relative group"
              title="Admin Portal"
            >
              <Lock className="w-4 h-4 stroke-[1.75]" />
              <span className="absolute -bottom-7 right-0 hidden group-hover:block bg-[#332B27] text-white text-[10px] py-0.5 px-2 rounded whitespace-nowrap z-50">
                Admin
              </span>
            </Link>

            {/* Track Order */}
            <Link
              href="/track-order"
              className="hidden sm:flex p-2 text-[#332B27] hover:text-[#722F37] transition-colors"
              title="Track Order"
            >
              <Truck className="w-4 h-4 stroke-[1.75]" />
            </Link>

            {/* Shopping Bag with Counter */}
            <Link
              href="/cart"
              className="p-2 text-[#332B27] hover:text-[#722F37] transition-colors relative"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#722F37] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#332B27] hover:text-[#722F37]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 stroke-[1.75]" /> : <Menu className="w-6 h-6 stroke-[1.75]" />}
            </button>
          </div>
        </div>

        {/* Minimal Expandable Search Bar */}
        {searchOpen && (
          <div className="py-3 pb-4 border-t border-[#E5D9C9] animate-fadeIn">
            <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">
              <input
                type="text"
                placeholder="Search bedsheets, waffle towels, jute mats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full bg-[#FFFFFF] pl-10 pr-10 py-2.5 text-xs text-[#332B27] placeholder-[#665A50] border border-[#E5D9C9] rounded-[8px] focus:outline-none focus:border-[#722F37]"
              />
              <Search className="w-4 h-4 text-[#665A50] absolute left-3.5 top-3" />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs text-[#665A50] hover:text-[#332B27] absolute right-3 top-2.5 font-medium"
              >
                Close
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5D9C9] bg-[#F7F2E8] px-6 py-6 space-y-4">
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search Sri Traders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FFFFFF] pl-9 pr-4 py-2 text-xs border border-[#E5D9C9] rounded-[8px]"
              />
              <Search className="w-4 h-4 text-[#665A50] absolute left-3 top-2.5" />
            </div>
          </form>

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm tracking-wide uppercase font-medium text-[#332B27] py-2 border-b border-[#E5D9C9]/50"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 text-xs uppercase font-semibold text-[#722F37] pt-2"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </Link>
        </div>
      )}
    </header>
  );
}
