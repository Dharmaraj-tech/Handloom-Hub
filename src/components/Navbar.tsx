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
  Award,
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
    { name: "Collections", href: "/products" },
    { name: "Suppliers", href: "/companies" },
    { name: "Our prides", href: "/our-prides" },
    { name: "Tracking", href: "/track-order" },
    { name: "About us", href: "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5D9C9] shadow-sm">
      {/* Top Announcement Bar - Classic Gold on Madder Maroon */}
      <div className="bg-[#7A1B28] text-[#FAF5EB] text-[11px] font-medium py-1.5 px-4 text-center tracking-widest border-b border-[#C5A46D]/40 flex items-center justify-center gap-2.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#E5B869] animate-pulse"></span>
        <span className="font-semibold tracking-[0.14em] uppercase text-[10.5px]">
          100% Authentic Handloom products Direct from Weavers Society
        </span>
        <span className="hidden md:inline text-[#E5B869]">•</span>
        <span className="hidden md:inline font-serif italic text-[#FAF5EB]/90 tracking-wide text-xs">
          Handloom – A legacy woven with love
        </span>
      </div>

      {/* Main Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-22">
          {/* Left Brand Lockup (Classic Logo Emblem + Stately Typography) */}
          <Link href="/" className="flex items-center gap-3 sm:gap-3.5 group py-1 shrink-0">
            <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full overflow-hidden bg-white p-1 border-2 border-[#C5A46D] shadow-sm group-hover:border-[#7A1B28] group-hover:scale-105 transition-all duration-300">
              <img
                src="/logo.jpg"
                alt="HANDLOOM HUB Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.16em] text-[#1A1412] group-hover:text-[#7A1B28] transition-colors uppercase leading-none">
                HANDLOOM HUB
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.08em] text-[#7A1B28] font-bold uppercase mt-1">
                Direct from Weavers Society
              </span>
            </div>
          </Link>

          {/* Center Navigation Links (Prominent, Visible on md & up) */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-serif text-[12px] sm:text-[13px] uppercase tracking-[0.16em] transition-all relative py-1.5 ${
                    isActive
                      ? "text-[#7A1B28] font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#7A1B28]"
                      : "text-[#241A16] hover:text-[#7A1B28] font-semibold"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons (Minimal & Luxury) */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-[#241A16] hover:text-[#7A1B28] transition-colors"
              title="Search Collections"
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
            </button>

            {/* Account / Admin Portal */}
            <Link
              href="/admin"
              className="p-2 text-[#241A16] hover:text-[#7A1B28] transition-colors relative group"
              title="Society Admin Portal"
            >
              <Lock className="w-4 h-4 stroke-[1.75]" />
              <span className="absolute -bottom-7 right-0 hidden group-hover:block bg-[#241A16] text-white text-[10px] py-0.5 px-2 rounded whitespace-nowrap z-50">
                Admin
              </span>
            </Link>

            {/* Track Order */}
            <Link
              href="/track-order"
              className="hidden sm:flex p-2 text-[#241A16] hover:text-[#7A1B28] transition-colors"
              title="Tracking"
            >
              <Truck className="w-4 h-4 stroke-[1.75]" />
            </Link>

            {/* Shopping Bag with Counter */}
            <Link
              href="/cart"
              className="p-2 text-[#241A16] hover:text-[#7A1B28] transition-colors relative"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#7A1B28] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#241A16] hover:text-[#7A1B28]"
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
                placeholder="Search pure cotton bedsheets, waffle towels, jute floor mats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full bg-[#FFFFFF] pl-10 pr-10 py-2.5 text-xs text-[#241A16] placeholder-[#665A50] border border-[#E5D9C9] rounded-[6px] focus:outline-none focus:border-[#7A1B28]"
              />
              <Search className="w-4 h-4 text-[#665A50] absolute left-3.5 top-3" />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs text-[#665A50] hover:text-[#241A16] absolute right-3 top-2.5 font-medium"
              >
                Close
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5D9C9] bg-[#FAF7F2] px-6 py-6 space-y-4 shadow-lg">
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search HANDLOOM HUB..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FFFFFF] pl-9 pr-4 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
              />
              <Search className="w-4 h-4 text-[#665A50] absolute left-3 top-2.5" />
            </div>
          </form>

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-serif text-sm tracking-widest uppercase font-semibold text-[#1A1412] hover:text-[#7A1B28] py-2 border-b border-[#E5D9C9]/50"
            >
              {link.name}
            </Link>
          ))}

          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-xs uppercase font-semibold text-[#1A1412] py-1"
            >
              <Truck className="w-3.5 h-3.5 text-[#7A1B28]" />
              <span>Tracking Consignment</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-xs uppercase font-semibold text-[#7A1B28] py-1"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Society Admin Portal</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
