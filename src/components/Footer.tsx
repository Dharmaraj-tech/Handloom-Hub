import React from "react";
import Link from "next/link";
import { ShieldCheck, Truck, Sparkles, HeartHandshake, PhoneCall } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-handloom-950 text-handloom-100 pt-16 pb-12 border-t-4 border-goldenZari-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-handloom-800">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-handloom-800 text-goldenZari-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">Direct UPI to Weavers</h4>
              <p className="text-sm text-handloom-300 mt-1">
                Your payment goes straight into the registered bank account of that particular handloom cooperative.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-handloom-800 text-goldenZari-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">100% GI Authenticated</h4>
              <p className="text-sm text-handloom-300 mt-1">
                Silk Mark certified and Geographical Indication tagged handloom craftsmanship.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-handloom-800 text-goldenZari-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">Live Consignment Tracking</h4>
              <p className="text-sm text-handloom-300 mt-1">
                Real-time tracking of weaving inspection, dispatch, and courier transit to your doorstep.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-handloom-800 text-goldenZari-400">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">Ethical Marketplace</h4>
              <p className="text-sm text-handloom-300 mt-1">
                Empowering 1,300+ rural artisans across Tamil Nadu, Telangana, MP, Odisha & Kashmir.
              </p>
            </div>
          </div>
        </div>

        {/* Links section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12 border-b border-handloom-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold text-white">LoomVeda</span>
              <span className="text-xs bg-goldenZari-500/20 text-goldenZari-400 px-2 py-0.5 rounded border border-goldenZari-500/30">
                Direct Market
              </span>
            </div>
            <p className="text-sm text-handloom-300 leading-relaxed">
              An intermediate cooperative bridge connecting discerning customers directly with master weavers, certified weaving societies, and artisan guilds across India.
            </p>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Handloom Collections
            </h5>
            <ul className="space-y-2 text-sm text-handloom-300">
              <li>
                <Link href="/products?category=saree" className="hover:text-goldenZari-400 transition-colors">
                  Kanchipuram Pure Silk Sarees
                </Link>
              </li>
              <li>
                <Link href="/products?category=saree" className="hover:text-goldenZari-400 transition-colors">
                  Chanderi Silk Cotton Sarees
                </Link>
              </li>
              <li>
                <Link href="/products?category=saree" className="hover:text-goldenZari-400 transition-colors">
                  Pochampally Double Ikat
                </Link>
              </li>
              <li>
                <Link href="/products?category=shawl" className="hover:text-goldenZari-400 transition-colors">
                  Pure Kashmiri Pashmina Shawls
                </Link>
              </li>
              <li>
                <Link href="/products?category=saree" className="hover:text-goldenZari-400 transition-colors">
                  Sambalpuri Pasapalli Silk
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Customer Services
            </h5>
            <ul className="space-y-2 text-sm text-handloom-300">
              <li>
                <Link href="/track-order" className="hover:text-goldenZari-400 transition-colors font-medium text-white flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-goldenZari-400" /> Track Consignment
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-goldenZari-400 transition-colors">
                  Verified Weaving Societies
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-goldenZari-400 transition-colors">
                  Silk Mark & GI Authentication
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-goldenZari-400 transition-colors">
                  Shopping Bag & Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Artisan & Guild Portal
            </h5>
            <p className="text-sm text-handloom-300 mb-3">
              Are you a registered Handloom Society or master weaver? Manage orders, update tracking, and receive direct UPI payments.
            </p>
            <Link
              href="/vendor"
              className="inline-flex items-center gap-2 px-4 py-2 bg-handloom-800 hover:bg-handloom-700 text-goldenZari-400 font-medium text-sm rounded-lg transition-colors border border-handloom-700"
            >
              Enter Guild Portal &rarr;
            </Link>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-handloom-400">
          <p>© {new Date().getFullYear()} LoomVeda Handloom Marketplace. Dedicated to India's Traditional Weavers.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-2">
            <span>Payments powered by Unified Payments Interface (UPI) directly to verified artisan banks</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
