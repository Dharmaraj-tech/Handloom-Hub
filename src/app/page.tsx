import React from "react";
import Link from "next/link";
import { getCompanies, getProducts } from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import CornerQuoteBadge from "@/components/CornerQuoteBadge";
import {
  ShieldCheck,
  CreditCard,
  Truck,
  ArrowRight,
  Building2,
  Lock,
  Sparkles,
  Award,
  Heart,
} from "lucide-react";

export default function HomePage() {
  const rawCompanies = getCompanies();
  const rawProducts = getProducts();

  const companies = rawCompanies.map((c) => ({
    ...c,
    bankDetails: {
      accountHolderName: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
      upiId: "",
      merchantCode: "",
    },
  }));

  const products = rawProducts.map((p) => ({
    ...p,
    companyUpiId: "",
    companyBankName: "",
  }));

  const bedsheets = products.filter((p) => p.category === "Bedsheet");
  const towels = products.filter((p) => p.category === "Towels");
  const floorMats = products.filter((p) => p.category === "Floor mat");

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 bg-[#FAF7F2]">
      {/* 1. Grand Editorial Split Hero Section */}
      <section className="relative w-full min-h-[88vh] flex items-center bg-[#FAF7F2] border-b border-[#E5D9C9] overflow-hidden py-12 sm:py-16">
        {/* Subtle Warm Linen Grain Background Watermark */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none">
          <img
            src="/handloom-sketch.jpg"
            alt=""
            className="w-full h-full object-cover scale-125"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Editorial Typography & Provenance (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Heraldic Provenance Crest */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFDF9] border border-[#C5A46D] shadow-sm">
                <span className="w-5 h-5 rounded-full bg-[#7A1B28] text-[#E5B869] flex items-center justify-center shrink-0">
                  <Award className="w-3 h-3" />
                </span>
                <span className="text-[10.5px] uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
                  100% Authentic • Direct from Weavers Society
                </span>
              </div>

              {/* User-Requested Grand Headline */}
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold text-[#1A1412] tracking-tight leading-[1.12]">
                Traditional products woven on a handloom for generations
              </h1>

              {/* User-Requested Subheadline */}
              <p className="font-serif italic text-lg sm:text-2xl text-[#7A1B28] font-semibold leading-snug">
                &ldquo;Preserving centuries of weaving heritage in every thread.&rdquo;
              </p>

              {/* Classical Editorial Narrative */}
              <p className="text-xs sm:text-sm text-[#4A3B32] font-normal leading-relaxed max-w-xl">
                Crafted by master weavers, passed down through generations. Authentic pure cotton double bedsheets, plush waffle bath towels, and hand-tufted floor furnishings crafted with timeless handloom mastery and fulfilled directly from certified weaver collectives.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2">
                <Link
                  href="/products"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#7A1B28] hover:bg-[#60141F] text-white border-2 border-[#C5A46D] rounded-[6px] text-xs uppercase tracking-[0.16em] font-bold transition-all shadow-[0_4px_16px_rgba(122,27,40,0.25)] flex items-center justify-center gap-2.5 group"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="w-4 h-4 text-[#E5B869] group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/our-prides"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#FFFDF9] hover:bg-white text-[#1A1412] border border-[#C5A46D] hover:border-[#7A1B28] rounded-[6px] text-xs uppercase tracking-[0.16em] font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Award className="w-4 h-4 text-[#7A1B28]" />
                  <span>Our Prides</span>
                </Link>

                <Link
                  href="/track-order"
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#2B1F1D] hover:bg-[#1A1412] text-[#FAF5EB] border border-[#C5A46D]/60 rounded-[6px] text-xs uppercase tracking-[0.16em] font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Truck className="w-4 h-4 text-[#E5B869]" />
                  <span>Tracking</span>
                </Link>
              </div>

              {/* Classic Motto Banner below Buttons */}
              <div className="pt-4 flex items-center gap-3 text-xs text-[#665A50]">
                <Sparkles className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <span className="font-serif italic text-xs sm:text-sm text-[#2E2420]">
                  &ldquo;Handloom – A legacy woven with love.&rdquo;
                </span>
                <span className="hidden sm:inline text-[#C5A46D]">•</span>
                <span className="hidden sm:inline text-[10.5px] uppercase tracking-wider font-semibold text-[#7A1B28]">
                  Zero Middlemen Exploitation
                </span>
              </div>
            </div>

            {/* Right Column: Master Gallery Frame of the Handloom Sketch (5 cols) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md bg-[#FFFDF9] p-4 sm:p-5 rounded-[12px] border-2 border-[#C5A46D] shadow-[0_12px_36px_rgba(43,24,16,0.12)] space-y-3 relative group">
                
                {/* Vintage Corner Corner Accents */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#C5A46D]" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#C5A46D]" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#C5A46D]" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#C5A46D]" />

                {/* Handloom Sketched Image in High Fidelity */}
                <div className="aspect-square rounded-[8px] overflow-hidden bg-[#FAF7F2] border border-[#E5D9C9] relative">
                  <img
                    src="/handloom-sketch.jpg"
                    alt="Traditional Handloom Wooden Pit Loom"
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-[#7A1B28] text-white text-[9px] uppercase tracking-widest font-bold px-2.5 py-1 rounded shadow">
                    100% Authentic
                  </div>
                </div>

                {/* Plaque Mounted beneath the Art Piece */}
                <div className="p-3.5 bg-[#FAF6EE] rounded-[6px] border border-[#E5D9C9] space-y-1">
                  <div className="flex items-center justify-between text-[#7A1B28]">
                    <span className="text-[10px] uppercase tracking-[0.16em] font-bold">
                      Master Weaver&apos;s Loom
                    </span>
                    <span className="text-xs font-serif text-[#C5A46D]">✦</span>
                  </div>
                  <p className="font-serif italic text-xs font-semibold text-[#1A1412] leading-snug">
                    &ldquo;Crafted by master weavers, passed down through generations.&rdquo;
                  </p>
                  <p className="text-[10px] text-[#665A50] font-medium pt-0.5">
                    Authentic fly-shuttle pit loom sketch • Heart of Tamil Nadu
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Classical Heritage Running Ribbon (Gold-Foil Archival Bar) */}
      <section className="bg-[#241A16] text-[#FAF5EB] border-y-2 border-[#C5A46D] py-4 px-4 overflow-hidden shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-6 text-center">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-serif italic text-[#E5B869]">
            <span className="text-xs">✦</span>
            <span>&ldquo;Timeless traditional weaves from the heart of Tamil Nadu.&rdquo;</span>
          </div>
          <div className="hidden md:flex items-center gap-2.5 text-xs sm:text-sm font-serif italic text-[#FAF5EB]">
            <span className="text-[#C5A46D]">✦</span>
            <span>&ldquo;Every piece tells a story of heritage and craftsmanship.&rdquo;</span>
          </div>
          <div className="hidden lg:flex items-center gap-2.5 text-xs sm:text-sm font-serif italic text-[#E5B869]">
            <span className="text-xs">✦</span>
            <span>&ldquo;Experience the true art of traditional handloom weaving.&rdquo;</span>
          </div>
        </div>
      </section>

      {/* 3. The 3 Core Product Categories with Classic Plaque */}
      <section id="curated-categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        {/* Centered Clean Section Header with Classical Plaque */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#7A1B28] block">
            ✦ Curated Collections ✦
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1412] font-bold tracking-tight">
            Select by Textile Discipline
          </h2>
          <div className="w-16 h-1 bg-[#C5A46D] mx-auto rounded-full"></div>
          <p className="font-serif italic text-sm sm:text-base text-[#7A1B28] font-medium">
            &ldquo;Experience the true art of traditional handloom weaving.&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-[#4A3B32] font-normal leading-relaxed">
            Pure natural fibers spun and woven on authentic pit and frame looms across Karur, Salem, Solapur & Panipat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Bedsheet Card */}
          <Link
            href="/products?category=Bedsheet"
            className="group bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] hover:border-[#7A1B28] transition-all flex flex-col justify-between shadow-sm hover:shadow-md"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#FAF7F2] relative">
              <img
                src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
                alt="Handloom Bedsheets"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 bg-[#1A1412] text-[#FFFDF9] text-[11px] font-bold px-3 py-1 rounded-[4px] uppercase tracking-wider border border-[#C5A46D]/50 shadow-sm">
                {bedsheets.length} Styles
              </span>
            </div>
            <div className="p-6">
              <span className="text-xs tracking-wider uppercase text-[#7A1B28] font-bold block mb-1">
                01 • Bedding
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1A1412] group-hover:text-[#7A1B28] transition-colors">
                Bedsheets
              </h3>
              <p className="text-xs sm:text-sm text-[#4A3B32] font-normal mt-2 leading-relaxed">
                Pure cotton king-size double bedsheets, 300 TC sateen weaves, and traditional Dabu resist-dyed patterns.
              </p>
              <div className="pt-4 border-t border-[#E5D9C9] mt-4 flex items-center justify-between text-xs text-[#7A1B28] font-bold">
                <span>Explore Bedding</span>
                <span className="group-hover:translate-x-1.5 transition-transform">&rarr;</span>
              </div>
            </div>
          </Link>

          {/* Towels Card */}
          <Link
            href="/products?category=Towels"
            className="group bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] hover:border-[#7A1B28] transition-all flex flex-col justify-between shadow-sm hover:shadow-md"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#FAF7F2] relative">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
                alt="Handloom Bath Towels"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 bg-[#1A1412] text-[#FFFDF9] text-[11px] font-bold px-3 py-1 rounded-[4px] uppercase tracking-wider border border-[#C5A46D]/50 shadow-sm">
                {towels.length} Styles
              </span>
            </div>
            <div className="p-6">
              <span className="text-xs tracking-wider uppercase text-[#7A1B28] font-bold block mb-1">
                02 • Bath Linens
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1A1412] group-hover:text-[#7A1B28] transition-colors">
                Towels
              </h3>
              <p className="text-xs sm:text-sm text-[#4A3B32] font-normal mt-2 leading-relaxed">
                600-700 GSM plush zero-twist terry bath sheets, fast-dry honeycomb waffle weaves, and yarn-dyed stripes.
              </p>
              <div className="pt-4 border-t border-[#E5D9C9] mt-4 flex items-center justify-between text-xs text-[#7A1B28] font-bold">
                <span>Explore Bath Linens</span>
                <span className="group-hover:translate-x-1.5 transition-transform">&rarr;</span>
              </div>
            </div>
          </Link>

          {/* Floor Mats Card */}
          <Link
            href="/products?category=Floor mat"
            className="group bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] hover:border-[#7A1B28] transition-all flex flex-col justify-between shadow-sm hover:shadow-md"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#FAF7F2] relative">
              <img
                src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"
                alt="Handloom Floor Mats"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 bg-[#1A1412] text-[#FFFDF9] text-[11px] font-bold px-3 py-1 rounded-[4px] uppercase tracking-wider border border-[#C5A46D]/50 shadow-sm">
                {floorMats.length} Styles
              </span>
            </div>
            <div className="p-6">
              <span className="text-xs tracking-wider uppercase text-[#7A1B28] font-bold block mb-1">
                03 • Floor Furnishings
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1A1412] group-hover:text-[#7A1B28] transition-colors">
                Floor Mats
              </h3>
              <p className="text-xs sm:text-sm text-[#4A3B32] font-normal mt-2 leading-relaxed">
                Non-slip thick cotton chenille, hand-braided golden jute, and high-density bedside runner mats.
              </p>
              <div className="pt-4 border-t border-[#E5D9C9] mt-4 flex items-center justify-between text-xs text-[#7A1B28] font-bold">
                <span>Explore Floor Furnishings</span>
                <span className="group-hover:translate-x-1.5 transition-transform">&rarr;</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. The Participating Weavers Societies / Suppliers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#E5D9C9]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
              Suppliers & Collectives
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412] mt-1">
              Master Weavers Societies
            </h2>
            <p className="font-serif italic text-xs text-[#7A1B28] mt-1">
              &ldquo;Timeless traditional weaves from the heart of Tamil Nadu.&rdquo;
            </p>
          </div>
          <Link
            href="/companies"
            className="text-xs uppercase tracking-[0.14em] font-bold text-[#7A1B28] hover:text-[#501018] flex items-center gap-1.5"
          >
            <span>View All Weaving Societies ({companies.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {companies.map((c) => (
            <Link
              key={c.id}
              href={`/companies/${c.id}`}
              className="p-6 rounded-[8px] bg-[#FFFFFF] border border-[#E5D9C9] hover:border-[#7A1B28] transition-all flex flex-col justify-between group shadow-sm hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-white p-0.5 border border-[#D9CDBF] shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <img
                      src={c.logo}
                      alt={c.name}
                      className="w-full h-full object-contain rounded-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-serif text-base font-bold text-[#1A1412] truncate group-hover:text-[#7A1B28] transition-colors">
                        {c.name}
                      </span>
                      <span className="text-[10px] text-[#7A1B28] uppercase font-bold shrink-0">
                        {c.city}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#4A3B32] font-normal line-clamp-2 leading-relaxed mb-4">
                  {c.tagline}
                </p>
              </div>

              <div className="p-3 bg-[#FAF6EE] rounded-[6px] border border-[#D9CDBF] space-y-1 text-xs">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-bold">
                  Artisan Cluster
                </span>
                <span className="font-serif font-bold text-sm text-[#7A1B28] block truncate">
                  {c.city}, {c.state}
                </span>
                <span className="text-xs text-[#1A1412] font-medium block truncate">
                  {c.artisanCount} Weaving Families • Est. {c.registeredYear}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Featured Masterpiece Product Grid with Classic Plaque */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#E5D9C9]">
          <div>
            <div className="inline-block mb-1">
              <CornerQuoteBadge
                quote="Every piece tells a story of heritage and craftsmanship"
                authorOrContext="100% Authentic Handloom"
                variant="crest"
              />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412] mt-2">
              Curated Textile Masterpieces
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs uppercase tracking-[0.14em] font-bold text-[#7A1B28] hover:text-[#501018] flex items-center gap-1.5"
          >
            <span>Explore Entire Catalog ({products.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4-Column Desktop, 2-Column Mobile Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Consignment Tracking Section with Provenance Assurance */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#241A16] rounded-[10px] p-8 sm:p-14 text-white border-2 border-[#C5A46D]/60 shadow-xl relative overflow-hidden">
          {/* Subtle Handloom sketch watermark */}
          <div className="absolute right-0 bottom-0 w-80 h-80 opacity-5 pointer-events-none">
            <img src="/handloom-sketch.jpg" alt="" className="w-full h-full object-cover" />
          </div>

          <div className="max-w-3xl mx-auto text-center space-y-4 relative z-10">
            <span className="text-xs uppercase tracking-[0.25em] text-[#E5B869] font-bold block">
              Live Consignment Tracking
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white">
              Track Consignment & Delivery Status
            </h3>
            <p className="font-serif italic text-sm text-[#E5B869]">
              &ldquo;100% Authentic Handloom products Direct from Weavers Society&rdquo;
            </p>
            <p className="text-xs sm:text-sm text-[#FAF5EB] font-light leading-relaxed max-w-xl mx-auto">
              Direct from Weavers Society to your doorstep. Enter your Order ID (e.g. <code className="bg-[#150F0D] px-2 py-0.5 rounded text-[#E5B869] font-bold border border-[#E5B869]/30">ORD-2026-8942</code>) to view live inspection records and dispatch timeline.
            </p>

            <form action="/track-order" method="GET" className="flex flex-col sm:flex-row gap-3 pt-4 max-w-xl mx-auto">
              <input
                type="text"
                name="q"
                placeholder="Enter Order ID (e.g. ORD-2026-8942)"
                defaultValue="ORD-2026-8942"
                className="flex-1 px-4 py-3.5 bg-[#FFFFFF] text-[#1A1412] placeholder-[#665A50] font-medium rounded-[8px] text-xs sm:text-sm border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#E5B869]"
              />
              <button
                type="submit"
                className="px-8 py-3.5 bg-[#7A1B28] hover:bg-[#60141F] text-white border border-[#E5B869] rounded-[8px] text-xs uppercase tracking-[0.14em] font-bold transition-colors flex items-center justify-center gap-2 shadow-md"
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
