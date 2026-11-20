import React from "react";
import Link from "next/link";
import { getCompanies, getProducts } from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import {
  Sparkles,
  ShieldCheck,
  CreditCard,
  Truck,
  ArrowRight,
  Building2,
  CheckCircle2,
  Heart,
  Search,
} from "lucide-react";

export default function HomePage() {
  const companies = getCompanies();
  const products = getProducts().slice(0, 8);

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-handloom-100/70 via-[#faf6f0] to-[#faf6f0] pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-handloom-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-handloom-200/70 text-handloom-900 text-xs font-semibold tracking-wide border border-handloom-300">
                <Sparkles className="w-3.5 h-3.5 text-goldenZari-600" />
                <span>Empowering India's Heritage Weavers Cooperatives</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-handloom-950 tracking-tight leading-[1.15]">
                Timeless Handlooms.
                <span className="block text-terracotta-600 italic font-serif">
                  Direct to Artisan Bank Accounts.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-700 max-w-2xl leading-relaxed">
                We are an intermediate marketplace uniting traditional handloom societies. When you buy, your payment transfers <strong>directly to that specific company’s bank account via UPI</strong>, and your handcrafted parcel is tracked step-by-step from the loom to your doorstep.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  href="/products"
                  className="w-full sm:w-auto px-8 py-4 bg-handloom-800 hover:bg-handloom-900 text-white rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Explore Handloom Collections</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/track-order"
                  className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-handloom-50 text-handloom-950 border border-handloom-300 rounded-xl font-semibold text-base shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <Truck className="w-5 h-5 text-handloom-700" />
                  <span>Track Your Order</span>
                </Link>
              </div>

              {/* Live Trust Metrics */}
              <div className="pt-6 border-t border-handloom-200/80 grid grid-cols-3 gap-4 text-center sm:text-left">
                <div>
                  <div className="font-serif text-2xl font-bold text-handloom-900">
                    100%
                  </div>
                  <div className="text-xs text-gray-600">
                    Direct UPI Payment to Weavers
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-bold text-handloom-900">
                    GI & Silk Mark
                  </div>
                  <div className="text-xs text-gray-600">
                    Government Certified Weaves
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-bold text-handloom-900">
                    End-to-End
                  </div>
                  <div className="text-xs text-gray-600">
                    Postal & Courier Tracking
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Mosaic */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative border */}
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-goldenZari-400 to-terracotta-500 opacity-20 blur-xl"></div>

                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-handloom-100">
                  <img
                    src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80"
                    alt="Traditional Handloom Saree"
                    className="w-full h-full object-cover"
                  />
                  {/* Floating Direct UPI Badge */}
                  <div className="absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-handloom-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-green-100 text-green-700">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-green-700 uppercase tracking-wider block">
                          Instant UPI Routing
                        </span>
                        <h4 className="text-xs font-bold text-gray-900 truncate">
                          kanchiweavers.herit@sbi
                        </h4>
                        <p className="text-[11px] text-gray-500">
                          Money lands instantly in Society SBI A/C
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 3-Step Direct Intermediate Bridge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase tracking-widest font-semibold text-handloom-700">
            How The Intermediate Platform Works
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-handloom-950">
            Direct Commerce. Direct Weavers.
          </h2>
          <p className="text-sm text-gray-600">
            LoomVeda acts as the technology intermediate connecting traditional artisan societies with you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-handloom-200 shadow-sm relative group hover:border-handloom-400 transition-all">
            <div className="w-12 h-12 rounded-xl bg-handloom-100 text-handloom-800 flex items-center justify-center font-serif text-xl font-bold mb-5">
              01
            </div>
            <h3 className="font-serif text-xl font-bold text-handloom-950 mb-2">
              Browse Artisan Catalogs
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Explore authentic sarees, dupattas, and shawls listed directly by certified cooperatives from Kanchipuram, Chanderi, Pochampally, Sambalpur, and Kashmir.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-handloom-200 shadow-sm relative group hover:border-handloom-400 transition-all ring-2 ring-handloom-600/10">
            <div className="w-12 h-12 rounded-xl bg-goldenZari-500 text-handloom-950 flex items-center justify-center font-serif text-xl font-bold mb-5">
              02
            </div>
            <h3 className="font-serif text-xl font-bold text-handloom-950 mb-2">
              Direct UPI Payment
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Scan the dynamic UPI QR code or pay via GPay/PhonePe/Paytm. <strong>Your entire payment is deposited directly into that specific cooperative's verified bank account</strong>.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-handloom-200 shadow-sm relative group hover:border-handloom-400 transition-all">
            <div className="w-12 h-12 rounded-xl bg-handloom-100 text-handloom-800 flex items-center justify-center font-serif text-xl font-bold mb-5">
              03
            </div>
            <h3 className="font-serif text-xl font-bold text-handloom-950 mb-2">
              Live Order Tracking
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Track the loom inspection, silk mark certification, carrier dispatch (India Post / BlueDart AWB), and local delivery updates in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Order Tracking Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-handloom-900 via-handloom-800 to-handloom-950 rounded-2xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-goldenZari-400 text-xs font-semibold backdrop-blur-sm">
              <Truck className="w-4 h-4" /> Live Consignment Tracker
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              Already have an order? Track its journey.
            </h2>
            <p className="text-sm text-handloom-200">
              Enter your Order ID (e.g. <code>ORD-2026-8942</code>) or phone number to view real-time postal checkpoints and direct UPI settlement proof.
            </p>

            <form
              action="/track-order"
              method="GET"
              className="flex flex-col sm:flex-row gap-3 pt-2"
            >
              <input
                type="text"
                name="q"
                placeholder="Enter Order ID (e.g. ORD-2026-8942)"
                defaultValue="ORD-2026-8942"
                className="flex-1 px-4 py-3 rounded-xl bg-white text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-goldenZari-400"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-goldenZari-500 hover:bg-goldenZari-400 text-handloom-950 font-bold text-sm rounded-xl transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <span>Track Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Handloom Weaving Societies / Companies Directory Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-handloom-700">
              Verified Artisan Societies
            </span>
            <h2 className="font-serif text-3xl font-bold text-handloom-950 mt-1">
              Handloom Companies on the Platform
            </h2>
          </div>
          <Link
            href="/companies"
            className="text-sm font-semibold text-handloom-800 hover:text-handloom-950 flex items-center gap-1"
          >
            <span>View All Societies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <div
              key={company.id}
              className="bg-white rounded-2xl p-6 border border-handloom-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-handloom-100 overflow-hidden shrink-0">
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-handloom-950 line-clamp-1">
                      {company.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {company.city}, {company.state} • Est. {company.registeredYear}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4">
                  {company.description}
                </p>

                {/* Bank / UPI pill */}
                <div className="p-3 bg-[#faf6f0] rounded-xl border border-handloom-200 text-xs space-y-1 mb-4">
                  <div className="flex items-center justify-between text-gray-500 text-[11px]">
                    <span>Official Bank:</span>
                    <span className="font-medium text-gray-800">{company.bankDetails.bankName}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-500 text-[11px]">
                    <span>Direct UPI:</span>
                    <span className="font-mono font-bold text-handloom-900">{company.bankDetails.upiId}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-handloom-100 flex items-center justify-between text-xs">
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> {company.artisanCount} Weavers
                </span>
                <Link
                  href={`/companies/${company.id}`}
                  className="font-semibold text-handloom-800 hover:text-handloom-950 flex items-center gap-1"
                >
                  View Products &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Handloom Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-handloom-700">
              Curated Masterpieces
            </span>
            <h2 className="font-serif text-3xl font-bold text-handloom-950 mt-1">
              Featured Handloom Products
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Silk Mark certified pure silks, fine muslins, and GI-tagged weaves
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-handloom-800 hover:text-handloom-950 flex items-center gap-1"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
