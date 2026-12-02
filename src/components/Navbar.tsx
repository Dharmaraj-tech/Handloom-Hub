
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  Truck,
  Menu,
  X,
  Search,
  Lock,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navLinks = [
    { name: "Collections", href: "/products" },
    { name: "Suppliers", href: "/companies" },
    { name: "Our prides", href: "/our-prides" },
    { name: "Tracking", href: "/track-order" },
    { name: "About us", href: "/about" },
  ];

  // Close menus whenever the user navigates to another page
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (query) {
      setMobileMenuOpen(false);
      setSearchOpen(false);
      router.push(`/products?query=${encodeURIComponent(query)}`);
    }
  };

  const isActiveLink = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Announcement Bar (scrolls away cleanly on scroll down) */}
      <div className="bg-[#7A1B28] text-[#FAF5EB] px-3 sm:px-4 py-1.5 text-center border-b border-[#C5A46D]/40">
        <div className="flex items-center justify-center gap-2 sm:gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5B869] animate-pulse shrink-0" />

          <span className="font-semibold tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[9px] sm:text-[10px] leading-tight">
            100% Authentic Handloom Products Direct from Weavers Society
          </span>

          <span className="hidden lg:inline text-[#E5B869]">•</span>

          <span className="hidden lg:inline font-serif italic text-[#FAF5EB]/90 tracking-wide text-[11px]">
            Handloom – A legacy woven with love
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5D9C9] shadow-sm">
        {/* Main Header */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

          <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">

            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 group py-1 min-w-0"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-white p-0.5 border border-[#C5A46D] shadow-sm group-hover:border-[#7A1B28] group-hover:scale-105 transition-all duration-300 shrink-0">
                <img
                  src="/logo.jpg"
                  alt="HANDLOOM HUB Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              <div className="flex flex-col min-w-0">
                <span className="font-serif text-sm sm:text-lg lg:text-xl font-bold tracking-[0.06em] sm:tracking-[0.14em] text-[#1A1412] group-hover:text-[#7A1B28] transition-colors uppercase leading-none truncate">
                  HANDLOOM HUB
                </span>

                <span className="hidden sm:block text-[8px] sm:text-[9px] tracking-[0.06em] sm:tracking-[0.08em] text-[#7A1B28] font-bold uppercase mt-0.5 truncate">
                  Direct from Weavers Society
                </span>
              </div>
            </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-5 xl:space-x-8">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-serif text-[12px] xl:text-[13px] uppercase tracking-[0.12em] xl:tracking-[0.16em] transition-all relative py-1.5 whitespace-nowrap ${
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

          {/* Right Action Icons */}
          <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">

            {/* Search */}
            <button
              type="button"
              onClick={() => {
                setSearchOpen(!searchOpen);
                setMobileMenuOpen(false);
              }}
              aria-label="Search collections"
              aria-expanded={searchOpen}
              className="p-2 text-[#241A16] hover:text-[#7A1B28] transition-colors"
              title="Search Collections"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[1.75]" />
            </button>

            {/* Admin Portal - Hidden on Small Phones */}
            <Link
              href="/admin"
              className="hidden sm:inline-flex p-2 text-[#241A16] hover:text-[#7A1B28] transition-colors relative group"
              title="Society Admin Portal"
              aria-label="Society Admin Portal"
            >
              <Lock className="w-4 h-4 stroke-[1.75]" />

              <span className="absolute -bottom-7 right-0 hidden lg:group-hover:block bg-[#241A16] text-white text-[10px] py-0.5 px-2 rounded whitespace-nowrap z-50">
                Admin
              </span>
            </Link>

            {/* Track Order */}
            <Link
              href="/track-order"
              className="hidden sm:inline-flex p-2 text-[#241A16] hover:text-[#7A1B28] transition-colors"
              title="Tracking"
              aria-label="Track Order"
            >
              <Truck className="w-4 h-4 stroke-[1.75]" />
            </Link>

            {/* Shopping Cart */}
            <Link
              href="/cart"
              className="p-2 text-[#241A16] hover:text-[#7A1B28] transition-colors relative"
              title="Shopping Bag"
              aria-label={`Shopping cart, ${totalItems} items`}
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.75]" />

              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#7A1B28] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                setSearchOpen(false);
              }}
              className="lg:hidden p-2 text-[#241A16] hover:text-[#7A1B28] transition-colors"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.75]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.75]" />
              )}
            </button>

          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="py-3 sm:pb-4 border-t border-[#E5D9C9]">
            <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">

              <input
                type="text"
                placeholder="Search bedsheets, waffle towels, floor mats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full bg-white pl-10 pr-16 py-3 text-base sm:text-sm text-[#241A16] placeholder-[#665A50] border border-[#E5D9C9] rounded-md focus:outline-none focus:border-[#7A1B28]"
              />

              <Search className="w-4 h-4 text-[#665A50] absolute left-3.5 top-1/2 -translate-y-1/2" />

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs text-[#665A50] hover:text-[#241A16] absolute right-3 top-1/2 -translate-y-1/2 font-medium py-1 px-1"
              >
                Close
              </button>

            </form>
          </div>
        )}

      </div>

      {/* Mobile and Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5D9C9] bg-[#FAF7F2] shadow-lg max-h-[calc(100dvh-60px)] overflow-y-auto">

          <div className="max-w-7xl mx-auto px-5 sm:px-6 py-5 sm:py-6">

            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-5">
              <div className="relative">

                <input
                  type="text"
                  placeholder="Search HANDLOOM HUB..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white pl-10 pr-4 py-3 text-base sm:text-sm text-[#241A16] placeholder-[#665A50] border border-[#E5D9C9] rounded-md focus:outline-none focus:border-[#7A1B28]"
                />

                <Search className="w-4 h-4 text-[#665A50] absolute left-3 top-1/2 -translate-y-1/2" />

              </div>
            </form>

            {/* Navigation Links */}
            <nav className="flex flex-col">

              {navLinks.map((link) => {
                const isActive = isActiveLink(link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block font-serif text-sm sm:text-base tracking-widest uppercase font-semibold py-3 border-b border-[#E5D9C9]/60 transition-colors ${
                      isActive
                        ? "text-[#7A1B28]"
                        : "text-[#1A1412] hover:text-[#7A1B28]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{link.name}</span>

                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7A1B28]" />
                      )}
                    </div>
                  </Link>
                );
              })}

            </nav>

            {/* Additional Mobile Links */}
            <div className="pt-5 flex flex-col gap-4">

              <Link
                href="/track-order"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-xs sm:text-sm uppercase tracking-wider font-semibold text-[#1A1412] hover:text-[#7A1B28]"
              >
                <Truck className="w-4 h-4 text-[#7A1B28]" />
                <span>Track Your Order</span>
              </Link>

              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-xs sm:text-sm uppercase tracking-wider font-semibold text-[#7A1B28] hover:text-[#241A16]"
              >
                <Lock className="w-4 h-4" />
                <span>Society Admin Portal</span>
              </Link>

            </div>

          </div>
        </div>
      )}

      </header>
    </>
  );
}
