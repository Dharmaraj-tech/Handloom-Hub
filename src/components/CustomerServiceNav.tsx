"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  ShieldCheck,
  Truck,
  RotateCcw,
  HelpCircle,
  Mail,
} from "lucide-react";

const serviceLinks = [
  { href: "/terms-and-conditions", label: "Terms & Conditions", icon: FileText },
  { href: "/privacy-policy", label: "Privacy Policy", icon: ShieldCheck },
  { href: "/shipping-and-payment", label: "Shipping & Payment", icon: Truck },
  { href: "/cancellation-refund", label: "Cancellation & Refund", icon: RotateCcw },
  { href: "/faq", label: "FAQ", icon: HelpCircle },
  { href: "/contact", label: "Contact Us", icon: Mail },
];

export default function CustomerServiceNav() {
  const pathname = usePathname();

  return (
    <div className="bg-[#FFFFFF] border-b border-[#E5D9C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Customer service pages"
          className="flex items-center gap-2 overflow-x-auto py-3 -mx-1 px-1"
        >
          {serviceLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] text-xs font-semibold transition-all border ${
                  isActive
                    ? "bg-[#7A1B28] text-white border-[#7A1B28] shadow-sm"
                    : "bg-[#FAF7F2] text-[#332B27] border-[#E5D9C9] hover:border-[#7A1B28] hover:text-[#7A1B28]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
