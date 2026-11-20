import React from "react";
import Link from "next/link";
import { getCompanies, getProducts } from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import {
  ShieldCheck,
  CreditCard,
  Truck,
  ArrowRight,
  Building2,
  Lock,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  const companies = getCompanies();
  const products = getProducts();

  const bedsheets = products.filter((p) => p.category === "Bedsheet");
  const towels = products.filter((p) => p.category === "Towels");
  const floorMats = products.filter((p) => p.category === "Floor mat");

  return (
    <div className="space-y-20 sm:space-y-28 pb-24 bg-[#F7F2E8]">
      {/* 1. Large Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5D9C9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Editorial Copy (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[6px] bg-[#E8DDCC]/70 border border-[#E5D9C9] text-xs font-medium text-[#332B27]">
                <span className="w-2 h-2 rounded-full bg-[#722F37]"></span>
                <span className="tracking-[0.1em] uppercase text-[11px] font-semibold">
                  Direct Multi-Vendor Handloom House
                </span>
              </div>

              {/* Exact Prompt Headline & Subheading */}
              <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#332B27] tracking-tight leading-[1.12]">
                Woven with Tradition.
                <span className="block italic text-[#722F37] font-serif">
                  Made for Generations.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#665A50] font-light leading-relaxed max-w-xl">
                Discover India's finest handloom creations, woven with craftsmanship and heritage. Sri Traders intermediate platform directs 100% of your payments straight into the bank accounts of <strong>AKM Textiles</strong>, <strong>ABC Textiles</strong>, <strong>Sri Traders</strong>, and <strong>Pranav Impex</strong>.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/products"
                  className="px-8 py-3.5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold transition-all shadow-sm flex items-center gap-2 group"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/track-order"
                  className="px-6 py-3.5 bg-[#F7F2E8] hover:bg-[#E8DDCC] text-[#722F37] border border-[#722F37] rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold transition-all flex items-center gap-2"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Track Consignment</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-8 border-t border-[#E5D9C9] grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <div className="font-serif text-xl sm:text-2xl font-bold text-[#332B27]">100%</div>
                  <div className="text-[11px] text-[#665A50] uppercase tracking-wider font-light mt-0.5">
                    Direct UPI Settlements
                  </div>
                </div>
                <div>
                  <div className="font-serif text-xl sm:text-2xl font-bold text-[#332B27]">3 Clusters</div>
                  <div className="text-[11px] text-[#665A50] uppercase tracking-wider font-light mt-0.5">
                    Karur, Salem, Solapur
                  </div>
                </div>
                <div>
                  <div className="font-serif text-xl sm:text-2xl font-bold text-[#332B27]">Real-Time</div>
                  <div className="text-[11px] text-[#665A50] uppercase tracking-wider font-light mt-0.5">
                    Postal & Air Cargo Track
                  </div>
                </div>
              </div>
            </div>

            {/* Right Large Editorial Indian Textile Photography (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] rounded-[8px] overflow-hidden border border-[#E5D9C9] bg-[#E8DDCC] shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80"
                  alt="Traditional Indian Handloom Textile"
                  className="w-full h-full object-cover"
                />
                {/* Subtle Overlay Badge */}
                <div className="absolute bottom-4 inset-x-4 bg-[#FFFFFF]/95 backdrop-blur-md p-4 rounded-[8px] border border-[#E5D9C9]">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] tracking-wider uppercase text-[#665A50] font-medium block">
                        Featured Craftsmanship
                      </span>
                      <span className="font-serif font-bold text-[#332B27]">
                        King Size Combed Cotton Weave
                      </span>
                    </div>
                    <span className="font-serif font-bold text-[#722F37] text-sm">
                      ₹1,299
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The 3 Core Product Categories in Editorial Styling */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#E5D9C9]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#722F37]">
              Curated Collections
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#332B27] mt-1">
              Select by Textile Discipline
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs uppercase tracking-[0.14em] font-semibold text-[#722F37] hover:text-[#5e262c] flex items-center gap-1"
          >
            <span>View All Collections</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Bedsheet Card */}
          <Link
            href="/products?category=Bedsheet"
            className="group bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] hover:border-[#C5A46D] transition-all flex flex-col justify-between"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#F7F2E8]">
              <img
                src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80"
                alt="Bedsheets"
                className="w-full h-full object-cover editorial-img-zoom"
              />
            </div>
            <div className="p-6">
              <span className="text-[10px] tracking-wider uppercase text-[#C5A46D] font-semibold block mb-1">
                01 • Bedding
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#332B27] group-hover:text-[#722F37] transition-colors">
                Bedsheets
              </h3>
              <p className="text-xs text-[#665A50] font-light mt-1.5 leading-relaxed">
                Pure cotton king-size double bedsheets, sateen weaves, and traditional Dabu resist-dyed patterns.
              </p>
              <div className="pt-4 border-t border-[#E5D9C9]/60 mt-4 flex items-center justify-between text-xs text-[#722F37] font-semibold">
                <span>{bedsheets.length} Products</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </div>
          </Link>

          {/* Towels Card */}
          <Link
            href="/products?category=Towels"
            className="group bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] hover:border-[#C5A46D] transition-all flex flex-col justify-between"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#F7F2E8]">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80"
                alt="Towels"
                className="w-full h-full object-cover editorial-img-zoom"
              />
            </div>
            <div className="p-6">
              <span className="text-[10px] tracking-wider uppercase text-[#C5A46D] font-semibold block mb-1">
                02 • Bath Linens
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#332B27] group-hover:text-[#722F37] transition-colors">
                Towels
              </h3>
              <p className="text-xs text-[#665A50] font-light mt-1.5 leading-relaxed">
                600-700 GSM plush zero-twist terry bath sheets, fast-dry honeycomb waffle weaves, and yarn-dyed stripes.
              </p>
              <div className="pt-4 border-t border-[#E5D9C9]/60 mt-4 flex items-center justify-between text-xs text-[#722F37] font-semibold">
                <span>{towels.length} Products</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </div>
          </Link>

          {/* Floor Mats Card */}
          <Link
            href="/products?category=Floor mat"
            className="group bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] hover:border-[#C5A46D] transition-all flex flex-col justify-between"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#F7F2E8]">
              <img
                src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=700&q=80"
                alt="Floor Mats"
                className="w-full h-full object-cover editorial-img-zoom"
              />
            </div>
            <div className="p-6">
              <span className="text-[10px] tracking-wider uppercase text-[#C5A46D] font-semibold block mb-1">
                03 • Floor Furnishings
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#332B27] group-hover:text-[#722F37] transition-colors">
                Floor Mats
              </h3>
              <p className="text-xs text-[#665A50] font-light mt-1.5 leading-relaxed">
                Non-slip thick cotton chenille, hand-braided golden jute, and high-density bedside runner mats.
              </p>
              <div className="pt-4 border-t border-[#E5D9C9]/60 mt-4 flex items-center justify-between text-xs text-[#722F37] font-semibold">
                <span>{floorMats.length} Products</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. The 4 Participating Companies with Direct Bank UPI Accounts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#E5D9C9]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#722F37]">
              Participating Weaving Houses
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#332B27] mt-1">
              Direct Settlement Partners
            </h2>
          </div>
          <Link
            href="/companies"
            className="text-xs uppercase tracking-[0.14em] font-semibold text-[#722F37] hover:text-[#5e262c] flex items-center gap-1"
          >
            <span>Learn About All Houses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {companies.map((c) => (
            <div
              key={c.id}
              className={`p-6 rounded-[8px] border transition-all ${
                c.id === "comp-sri-traders"
                  ? "bg-[#FFFFFF] border-[#C5A46D] ring-1 ring-[#C5A46D]/30"
                  : "bg-[#FFFFFF] border-[#E5D9C9] hover:border-[#C5A46D]"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-serif text-base font-bold text-[#332B27] truncate">
                  {c.name}
                </span>
                {c.id === "comp-sri-traders" && (
                  <span className="text-[10px] tracking-wider uppercase font-semibold bg-[#722F37] text-white px-2 py-0.5 rounded-[4px]">
                    Central Hub
                  </span>
                )}
              </div>
              <p className="text-xs text-[#665A50] font-light line-clamp-2 leading-relaxed mb-4">
                {c.tagline}
              </p>
              <div className="p-3 bg-[#F7F2E8] rounded-[6px] border border-[#E5D9C9] space-y-1 text-xs">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-medium">
                  Direct UPI Account
                </span>
                <span className="font-mono font-bold text-[#722F37] block truncate select-all">
                  {c.bankDetails.upiId}
                </span>
                <span className="text-[11px] text-[#665A50] font-light block truncate">
                  {c.bankDetails.bankName}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Featured Product Grid (4 Columns Desktop, 2 Columns Mobile) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#E5D9C9]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#722F37]">
              Handloom Collection
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#332B27] mt-1">
              Curated Textile Masterpieces
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs uppercase tracking-[0.14em] font-semibold text-[#722F37] hover:text-[#5e262c] flex items-center gap-1"
          >
            <span>Explore Entire Catalog ({products.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4-Column Desktop, 2-Column Mobile Grid as specified */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Minimal Editorial Tracking Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#332B27] rounded-[8px] p-8 sm:p-12 text-[#F7F2E8] border border-[#433A35]">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#C5A46D] font-semibold block">
              Consignment Tracking
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
              Track Consignment & Direct UPI Settlement
            </h3>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed">
              Enter your Order ID (e.g. <code>ORD-2026-8942</code>) to view live inspection records, postal AWB numbers, and direct settlement proof.
            </p>

            <form action="/track-order" method="GET" className="flex flex-col sm:flex-row gap-3 pt-2">
              <input
                type="text"
                name="q"
                placeholder="Enter Order ID (e.g. ORD-2026-8942)"
                defaultValue="ORD-2026-8942"
                className="flex-1 px-4 py-3 bg-[#FFFFFF] text-[#332B27] placeholder-[#665A50] rounded-[8px] text-xs sm:text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <span>Track Consignment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
