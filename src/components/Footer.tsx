import React from "react";
import Link from "next/link";
import { ShieldCheck, Truck, CreditCard, Lock, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#332B27] text-[#F7F2E8] pt-16 pb-12 border-t-2 border-[#C5A46D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#433A35]">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C5A46D] font-semibold block">
              Direct Settlement
            </span>
            <h4 className="font-serif text-lg text-white">Direct UPI to Weavers</h4>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed">
              Your payments route directly to verified bank accounts of AKM Textiles, ABC Textiles, Sri Traders, or Pranav Impex with zero intermediary delay.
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
            <h4 className="font-serif text-lg text-white">Live Consignment Tracking</h4>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed">
              Real-time monitoring from quality check and eco-muslin packing to India Post / BlueDart transit and delivery to your door.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C5A46D] font-semibold block">
              Protected Commerce
            </span>
            <h4 className="font-serif text-lg text-white">Ethical Intermediate Bridge</h4>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed">
              Sri Traders ensures fair remuneration for over 420 master weavers across Tamil Nadu, Maharashtra, and Haryana.
            </p>
          </div>
        </div>

        {/* Navigation & Brand Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-[#433A35]">
          {/* Brand Column (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-3xl font-bold tracking-tight text-white">
                SRI TRADERS
              </span>
              <span className="text-[10px] font-sans tracking-[0.25em] text-[#C5A46D] uppercase">
                TANTU
              </span>
            </div>
            <p className="font-serif italic text-sm text-[#C5A46D]">
              "Woven with Tradition. Made for Generations."
            </p>
            <p className="text-xs text-[#E8DDCC] font-light leading-relaxed max-w-sm">
              An intermediate textile house curating authentic handloom bedsheets, quick-dry bath towels, and hand-tufted floor furnishings directly from premier weaving houses.
            </p>
          </div>

          {/* Collections (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-white text-xs font-semibold tracking-[0.15em] uppercase">
              Curated Collections
            </h5>
            <ul className="space-y-2 text-xs text-[#E8DDCC] font-light">
              <li>
                <Link href="/products?category=Bedsheet" className="hover:text-[#C5A46D] transition-colors">
                  Pure Cotton King & Double Bedsheets
                </Link>
              </li>
              <li>
                <Link href="/products?category=Bedsheet" className="hover:text-[#C5A46D] transition-colors">
                  Jacquard & Sateen Stripe Linens
                </Link>
              </li>
              <li>
                <Link href="/products?category=Towels" className="hover:text-[#C5A46D] transition-colors">
                  600-700 GSM Terry Bath Sheets
                </Link>
              </li>
              <li>
                <Link href="/products?category=Towels" className="hover:text-[#C5A46D] transition-colors">
                  Honeycomb Waffle Weave Towels
                </Link>
              </li>
              <li>
                <Link href="/products?category=Floor mat" className="hover:text-[#C5A46D] transition-colors">
                  Anti-Skid Cotton Chenille & Jute Mats
                </Link>
              </li>
            </ul>
          </div>

          {/* Companies & Portals (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="text-white text-xs font-semibold tracking-[0.15em] uppercase">
              Partner Houses & Portals
            </h5>
            <ul className="space-y-2 text-xs text-[#E8DDCC] font-light">
              <li>
                <Link href="/companies" className="hover:text-[#C5A46D] transition-colors">
                  Sri Traders (Karur Cluster)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-[#C5A46D] transition-colors">
                  AKM Textiles (Salem Cluster)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-[#C5A46D] transition-colors">
                  ABC Textiles (Solapur Cluster)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-[#C5A46D] transition-colors">
                  Pranav Impex (Panipat Cluster)
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5A46D] hover:underline"
                >
                  <Lock className="w-3.5 h-3.5" /> Sri Traders Admin Portal &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Editorial Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#A99C94] font-light">
          <p>© {new Date().getFullYear()} Sri Traders. All Rights Reserved. Indian Heritage Textiles.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-2">
            <span>Direct settlements via UPI to verified company accounts</span>
            <span>•</span>
            <Link href="/track-order" className="text-[#C5A46D] hover:underline">
              Live Consignment Tracking
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
