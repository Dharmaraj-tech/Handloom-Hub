import React from "react";
import Link from "next/link";
import { ShieldCheck, Truck, CreditCard, Lock, Sparkles, Award, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2B1F1D] text-[#F7F2E8] pt-16 pb-12 border-t-2 border-[#C5A46D] relative overflow-hidden">
      {/* Background Watermark Sketch */}
      <div className="absolute right-0 top-0 w-96 h-96 opacity-5 pointer-events-none">
        <img src="/handloom-sketch.jpg" alt="" className="w-full h-full object-contain" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heritage Quote Banner above Pillars */}
        <div className="mb-12 pb-8 border-b border-[#433A35] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#C5A46D]"></span>
            <p className="font-serif italic text-sm sm:text-base text-[#E5B869]">
              &ldquo;Preserving centuries of weaving heritage in every thread.&rdquo;
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#FAF5EB]/80 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#E5B869]"></span>
            <span>100% Authentic Handloom products Direct from Weavers Society</span>
          </div>
        </div>

        {/* Editorial Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#433A35]">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C5A46D] font-semibold block">
              Direct Settlement
            </span>
            <h4 className="font-serif text-lg text-white">Direct UPI to Weavers</h4>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed">
              Your payments route directly to verified bank accounts of authenticated weaver societies in Karur, Salem, Solapur, and Panipat.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C5A46D] font-semibold block">
              Certified Purity
            </span>
            <h4 className="font-serif text-lg text-white">100% Handloom Verified</h4>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed">
              Tested combed cotton, long-staple sateen weaves, and high-density terry loops crafted by multi-generational artisan clusters.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C5A46D] font-semibold block">
              Transparency
            </span>
            <h4 className="font-serif text-lg text-white">Live Tracking</h4>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed">
              Real-time monitoring from quality check and eco-muslin packing to postal AWB dispatch and delivery to your door.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C5A46D] font-semibold block">
              Protected Heritage
            </span>
            <h4 className="font-serif text-lg text-white">Ethical Weavers Society</h4>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed">
              HANDLOOM HUB protects fair remuneration for master weavers across Tamil Nadu, Maharashtra, and Haryana.
            </p>
          </div>
        </div>

        {/* Navigation & Brand Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-[#433A35]">
          {/* Brand Column (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-white p-1 border-2 border-[#C5A46D] shadow-sm shrink-0">
                <img
                  src="/logo.jpg"
                  alt="HANDLOOM HUB Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] text-white uppercase leading-none">
                  HANDLOOM HUB
                </span>
                <span className="text-[10px] tracking-[0.12em] text-[#C5A46D] uppercase font-semibold mt-1">
                  100% Authentic Handloom products Direct from Weavers Society
                </span>
              </div>
            </div>
            <p className="font-serif italic text-sm text-[#E5B869]">
              &ldquo;Handloom – A legacy woven with love.&rdquo;
            </p>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed max-w-sm">
              Connecting traditional master weavers societies directly with conscious households. Authentic bedsheets, waffle towels, and hand-tufted floor furnishings.
            </p>
            <div className="pt-1">
              <span className="inline-block bg-[#1A1412] text-[#C5A46D] border border-[#C5A46D]/40 text-[10px] px-3 py-1 rounded font-medium">
                Timeless traditional weaves from the heart of Tamil Nadu.
              </span>
            </div>
          </div>

          {/* Categories Navigation (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-white text-xs font-semibold tracking-[0.15em] uppercase">
              Main Categories
            </h5>
            <ul className="space-y-2 text-xs text-[#E8DDCC] font-light">
              <li>
                <Link href="/products" className="hover:text-[#C5A46D] transition-colors">
                  Collections (Bedsheets, Towels, Mats)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-[#C5A46D] transition-colors">
                  Suppliers & Weavers Societies
                </Link>
              </li>
              <li>
                <Link href="/our-prides" className="hover:text-[#C5A46D] transition-colors">
                  Our prides (GI Weaves & Heritage)
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#C5A46D] transition-colors">
                  Tracking (Live Consignment)
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C5A46D] transition-colors">
                  About us (Mission & Heritage)
                </Link>
              </li>
            </ul>
          </div>

          {/* Suppliers & Portals (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="text-white text-xs font-semibold tracking-[0.15em] uppercase">
              Partner Weavers Societies
            </h5>
            <ul className="space-y-2 text-xs text-[#E8DDCC] font-light">
              <li>
                <Link href="/companies" className="hover:text-[#C5A46D] transition-colors">
                  Kaveri Handloom Weavers Society (Karur Cluster, Tamil Nadu)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-[#C5A46D] transition-colors">
                  Mayil Weavers Cooperative (Salem Cluster, Tamil Nadu)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-[#C5A46D] transition-colors">
                  Deccan Handloom Producers (Solapur Cluster, Maharashtra)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-[#C5A46D] transition-colors">
                  Vedic Crafts Artisan Guild (Panipat Cluster, Haryana)
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5A46D] hover:underline"
                >
                  <Lock className="w-3.5 h-3.5" /> Society Admin Portal &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Editorial Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#A99C94] font-light">
          <p>© {new Date().getFullYear()} HANDLOOM HUB. 100% Authentic Handloom products Direct from Weavers Society.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-2">
            <span>Direct UPI settlements to weavers society accounts</span>
            <span>•</span>
            <Link href="/track-order" className="text-[#C5A46D] hover:underline">
              Tracking
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
