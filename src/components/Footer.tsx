import React from "react";
import Link from "next/link";
import { ShieldCheck, Truck, CreditCard, Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1c1412] text-[#e8dfd8] pt-12 pb-10 border-t-2 border-[#3c2a27]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#2d2220]">
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold text-white tracking-tight">Sri Traders</span>
            </div>
            <p className="text-xs text-[#a99c94] leading-relaxed">
              Intermediate handloom and home textiles bridge connecting AKM Textiles, ABC Textiles, Sri Traders, and Pranav Impex with direct UPI settlement and real-time shipment tracking.
            </p>
          </div>

          {/* Product Categories */}
          <div>
            <h5 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">
              Product Categories
            </h5>
            <ul className="space-y-2 text-xs text-[#b8aba3]">
              <li>
                <Link href="/products?category=Bedsheet" className="hover:text-white transition-colors">
                  Pure Cotton Bedsheets
                </Link>
              </li>
              <li>
                <Link href="/products?category=Towels" className="hover:text-white transition-colors">
                  Terry & Waffle Bath Towels
                </Link>
              </li>
              <li>
                <Link href="/products?category=Floor mat" className="hover:text-white transition-colors">
                  Non-Slip & Jute Floor Mats
                </Link>
              </li>
            </ul>
          </div>

          {/* Partner Companies */}
          <div>
            <h5 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">
              Partner Companies
            </h5>
            <ul className="space-y-2 text-xs text-[#b8aba3]">
              <li>
                <Link href="/companies" className="hover:text-white transition-colors">
                  Sri Traders (Karur)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-white transition-colors">
                  AKM Textiles (Salem)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-white transition-colors">
                  ABC Textiles (Solapur)
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-white transition-colors">
                  Pranav Impex (Panipat)
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick links & Admin */}
          <div>
            <h5 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">
              Services & Portals
            </h5>
            <ul className="space-y-2 text-xs text-[#b8aba3]">
              <li>
                <Link href="/track-order" className="hover:text-white transition-colors flex items-center gap-1.5 font-medium text-white">
                  <Truck className="w-3.5 h-3.5 text-goldenZari-400" /> Track Consignment
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors flex items-center gap-1.5 font-medium text-goldenZari-400">
                  <Lock className="w-3.5 h-3.5" /> Sri Traders Admin Portal
                </Link>
              </li>
              <li>
                <span className="text-[11px] text-[#8e8179] block pt-1">
                  100% Direct UPI payments to verified company bank accounts
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8e8179]">
          <p>© {new Date().getFullYear()} Sri Traders. All Rights Reserved.</p>
          <p className="mt-2 sm:mt-0 font-medium">
            AKM Textiles • ABC Textiles • Sri Traders • Pranav Impex
          </p>
        </div>
      </div>
    </footer>
  );
}
