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
  AlignJustify,
  AlignCenter,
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
      
{/* 1. Full Background Handloom Video Hero */}
<section className="relative w-full min-h-[calc(100svh-120px)] lg:min-h-[650px] lg:h-[calc(100svh-80px)] lg:max-h-[850px] flex items-center bg-[#241A16] overflow-hidden border-b border-[#C5A46D] py-10 sm:py-12">

  {/* Background Video */}
  <div className="absolute inset-0">
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/handloom-sketch.jpg"
      className="w-full h-full object-cover"
    >
      <source src="/handloom-hero.mp4" type="video/mp4" />
    </video>
  </div>

  {/* Warm Overlay for Text Readability */}
  <div className="absolute inset-0 bg-[#1A1412]/45 sm:bg-[#1A1412]/25" />

  {/* Gradient Overlay - Stronger on Left */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#241A16]/75 via-[#241A16]/45 via-45% to-transparent" />

  {/* Subtle Brand Tint */}
  <div className="absolute inset-0 bg-[#7A1B28]/[0.03] mix-blend-multiply" />

  {/* Hero Content */}
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
    <div className="max-w-3xl space-y-5 sm:space-y-7">

      {/* Heritage Badge */}
      <div className="inline-flex max-w-full items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-2 rounded-full bg-[#FFFDF9]/10 border border-[#C5A46D]/70 backdrop-blur-md shadow-lg">
        <span className="w-5 h-5 rounded-full bg-[#7A1B28] text-[#E5B869] flex items-center justify-center shrink-0">
          <Award className="w-3 h-3" />
        </span>
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] font-bold text-[#F5D99D]">
          100% Authentic • Direct from Weavers Society
        </span>
      </div>

      {/* Main Heading */}
      <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.12] drop-shadow-lg">
        Traditional products woven on a handloom for generations
      </h1>

      {/* Subheading */}
      <p className="font-serif italic text-lg sm:text-2xl text-[#E5B869] font-semibold leading-snug">
        &ldquo;Preserving centuries of weaving heritage in every thread.&rdquo;
      </p>

      {/* Description */}
      <p className="text-sm sm:text-base text-[#F7F2E8] font-normal leading-relaxed max-w-2xl">
        Crafted by master weavers, passed down through generations.
        Authentic pure cotton double bedsheets, plush waffle bath
        towels, and hand-tufted floor furnishings crafted with
        timeless handloom mastery and fulfilled directly from
        certified weaver collectives.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3.5 pt-3">

        <Link
          href="/products"
          className="w-full sm:w-auto px-8 py-4 bg-[#7A1B28] hover:bg-[#60141F] text-white border-2 border-[#C5A46D] rounded-[6px] text-xs uppercase tracking-[0.16em] font-bold transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center gap-2.5 group"
        >
          <span>Explore Collections</span>
          <ArrowRight className="w-4 h-4 text-[#E5B869] group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="/our-prides"
          className="w-full sm:w-auto px-8 py-4 bg-[#FFFDF9]/10 hover:bg-[#FFFDF9]/20 backdrop-blur-md text-white border border-[#C5A46D] rounded-[6px] text-xs uppercase tracking-[0.16em] font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <Award className="w-4 h-4 text-[#E5B869]" />
          <span>Our Prides</span>
        </Link>

        <Link
          href="/track-order"
          className="w-full sm:w-auto px-8 py-4 bg-[#241A16]/60 hover:bg-[#1A1412] text-[#FAF5EB] border border-[#C5A46D]/60 rounded-[6px] text-xs uppercase tracking-[0.16em] font-bold transition-all flex items-center justify-center gap-2 backdrop-blur-md"
        >
          <Truck className="w-4 h-4 text-[#E5B869]" />
          <span>Tracking</span>
        </Link>

      </div>

      {/* Heritage Motto */}
      <div className="pt-4 flex flex-wrap items-center gap-3 text-xs text-[#FAF5EB]">
        <Sparkles className="w-4 h-4 text-[#E5B869] shrink-0" />
        <span className="font-serif italic text-sm text-[#F7F2E8]">
          &ldquo;Handloom – A legacy woven with love.&rdquo;
        </span>
        <span className="hidden sm:inline text-[#C5A46D]">•</span>
        <span className="hidden sm:inline text-[10px] uppercase tracking-wider font-semibold text-[#E5B869]">
          Zero Middlemen Exploitation
        </span>
      </div>

    </div>
  </div>

  {/* Bottom Gold Accent */}
  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent" />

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
        <div className="bg-[#241A16] rounded-[10px] p-6 sm:p-14 text-white border-2 border-[#C5A46D]/60 shadow-xl relative overflow-hidden">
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
              {/* <input
                type="text"
                name="q"
                placeholder="Enter Order ID (e.g. ORD-2026-8942)"
                defaultValue="ORD-2026-8942"
                className="flex-1 px-4 py-3.5 bg-[#FFFFFF] text-[#1A1412] placeholder-[#665A50] font-medium rounded-[8px] text-xs sm:text-sm border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#E5B869]"
              /> */}
              <button 
                type="submit" 
                className="mx-auto px-8 py-3.5 bg-[#7A1B28] hover:bg-[#60141F] text-white border border-[#E5B869] rounded-[8px] text-xs uppercase tracking-[0.14em] font-bold transition-colors flex items-center justify-center gap-2 shadow-md"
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
