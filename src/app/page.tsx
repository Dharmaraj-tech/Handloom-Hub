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
  Layers,
  Search,
} from "lucide-react";

export default function HomePage() {
  const companies = getCompanies();
  const products = getProducts();

  const bedsheets = products.filter((p) => p.category === "Bedsheet");
  const towels = products.filter((p) => p.category === "Towels");
  const floorMats = products.filter((p) => p.category === "Floor mat");

  return (
    <div className="space-y-14 sm:space-y-20 pb-20">
      {/* Clean, Classic Hero Section */}
      <section className="bg-white border-b border-handloom-200/80 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-handloom-100 text-handloom-900 text-xs font-semibold border border-handloom-300">
              <Building2 className="w-3.5 h-3.5 text-handloom-700" />
              <span>Sri Traders • Intermediate Textile Marketplace</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-handloom-950 tracking-tight leading-[1.15]">
              Classic Handlooms & Home Textiles.
              <span className="block text-handloom-700 font-normal">
                Direct to Company Bank Accounts via UPI.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl">
              Sri Traders connects certified manufacturers — <strong>AKM Textiles</strong>, <strong>ABC Textiles</strong>, <strong>Sri Traders</strong>, and <strong>Pranav Impex</strong>. When you order Bedsheets, Towels, or Floor Mats, your money routes directly into that specific company's verified bank account via UPI, with real-time consignment tracking.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/products"
                className="px-6 py-3 bg-handloom-900 hover:bg-black text-white rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-md flex items-center gap-2"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/track-order"
                className="px-5 py-3 bg-[#faf6f0] hover:bg-handloom-100 text-handloom-950 border border-handloom-300 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2"
              >
                <Truck className="w-4 h-4 text-handloom-700" />
                <span>Track Consignment</span>
              </Link>
              <Link
                href="/admin"
                className="px-4 py-3 text-xs sm:text-sm font-semibold text-gray-700 hover:text-black flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Portal</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Core Product Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="text-xs uppercase tracking-widest font-semibold text-handloom-700">
            Product Line
          </span>
          <h2 className="font-serif text-2xl font-bold text-handloom-950 mt-0.5">
            Select by Category
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/products?category=Bedsheet"
            className="group bg-white p-6 rounded-2xl border border-handloom-200 hover:border-handloom-400 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-handloom-50 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80"
                  alt="Bedsheets"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-serif text-lg font-bold text-handloom-950 group-hover:text-handloom-700 transition-colors">
                Bedsheets
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                100% Cotton King/Queen Size, Jacquard weaves, and 300 TC Luxury Sateen Stripes.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between text-xs font-semibold text-handloom-800">
              <span>{bedsheets.length} Products</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </div>
          </Link>

          <Link
            href="/products?category=Towels"
            className="group bg-white p-6 rounded-2xl border border-handloom-200 hover:border-handloom-400 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-handloom-50 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
                  alt="Towels"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-serif text-lg font-bold text-handloom-950 group-hover:text-handloom-700 transition-colors">
                Towels
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Plush 600-700 GSM Terry Bath Sheets, Honeycomb Waffle Towels, and Yarn-Dyed Handloom Cotton.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between text-xs font-semibold text-handloom-800">
              <span>{towels.length} Products</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </div>
          </Link>

          <Link
            href="/products?category=Floor mat"
            className="group bg-white p-6 rounded-2xl border border-handloom-200 hover:border-handloom-400 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-handloom-50 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80"
                  alt="Floor Mats"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-serif text-lg font-bold text-handloom-950 group-hover:text-handloom-700 transition-colors">
                Floor Mats
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Thick Anti-Skid Cotton Chenille, Hand-Braided Golden Jute, and High-Density Microfiber Runners.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between text-xs font-semibold text-handloom-800">
              <span>{floorMats.length} Products</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Partner Companies (AKM Textiles, ABC Textiles, Sri Traders, Pranav Impex) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-handloom-700">
              Suppliers & Direct Settlement
            </span>
            <h2 className="font-serif text-2xl font-bold text-handloom-950 mt-0.5">
              The 4 Participating Companies
            </h2>
          </div>
          <Link
            href="/companies"
            className="text-xs font-semibold text-handloom-800 hover:text-black flex items-center gap-1"
          >
            <span>View All Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {companies.map((c) => (
            <div
              key={c.id}
              className={`p-5 rounded-2xl border transition-all ${
                c.id === "comp-sri-traders"
                  ? "bg-[#faf6f0] border-handloom-400 ring-1 ring-handloom-400/30"
                  : "bg-white border-handloom-200 hover:border-handloom-300 shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-gray-900 line-clamp-1">{c.name}</span>
                {c.id === "comp-sri-traders" && (
                  <span className="text-[10px] bg-handloom-200 text-handloom-900 px-1.5 py-0.5 rounded font-bold">
                    Primary
                  </span>
                )}
              </div>
              <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed mb-3">
                {c.tagline}
              </p>
              <div className="bg-white p-2.5 rounded-xl border border-gray-200 text-[11px] space-y-1">
                <div className="text-gray-500 text-[10px]">Direct UPI Account:</div>
                <div className="font-mono font-bold text-handloom-900 select-all truncate">
                  {c.bankDetails.upiId}
                </div>
                <div className="text-[10px] text-gray-600 truncate">{c.bankDetails.bankName}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-handloom-700">
              Textile Catalog
            </span>
            <h2 className="font-serif text-2xl font-bold text-handloom-950 mt-0.5">
              Featured Handloom Products
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-semibold text-handloom-800 hover:text-black flex items-center gap-1"
          >
            <span>Explore All ({products.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Quick Consignment Tracking Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-handloom-950 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 text-goldenZari-400 text-xs font-semibold">
              <Truck className="w-3.5 h-3.5" /> Live Consignment Tracker
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold">
              Track Consignment & Direct UPI Settlement
            </h3>
            <p className="text-xs text-handloom-200">
              Enter your Order ID (e.g. <code>ORD-2026-8942</code>) to view postal/courier checkpoints.
            </p>

            <form action="/track-order" method="GET" className="flex flex-col sm:flex-row gap-2 pt-1">
              <input
                type="text"
                name="q"
                placeholder="Enter Order ID (e.g. ORD-2026-8942)"
                defaultValue="ORD-2026-8942"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-white text-gray-900 placeholder-gray-500 text-xs sm:text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-goldenZari-500 hover:bg-goldenZari-400 text-handloom-950 font-bold text-xs sm:text-sm rounded-xl transition-colors shadow flex items-center justify-center gap-1.5"
              >
                <span>Track Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
