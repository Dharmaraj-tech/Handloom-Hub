import React from "react";
import Link from "next/link";
import CustomerServiceNav from "@/components/CustomerServiceNav";
import {
  Scale,
  Store,
  Truck,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
  Mail,
  CheckCircle2,
} from "lucide-react";

const charterPillars = [
  {
    code: "01",
    icon: Store,
    title: "Intermediary Marketplace",
    text: "Handloom Hub acts solely as an intermediary platform connecting customers with independent weaver societies and partner sellers. We do not hold direct inventory; each seller manages stock, quality, packing, and dispatch.",
  },
  {
    code: "02",
    icon: Truck,
    title: "Fast & Economy Delivery",
    text: "Both Fast Delivery and Economy Delivery options are available depending on courier serviceability, seller dispatch arrangements, and checkout availability.",
  },
  {
    code: "03",
    icon: RotateCcw,
    title: "7-Day Return Policy",
    text: "Damaged, defective, or incorrect products may be reported within 7 days of delivery under our Cancellation & Refund Policy.",
  },
];

const legalClauses = [
  {
    num: "01",
    title: "Introduction & Scope",
    body: "Welcome to Handloom Hub, operated by Sri Traders (No: 84F, Arikkarampalayam, LNS Post, Karur - 639002, Tamil Nadu), an online marketplace connecting customers with independent handloom producers, weaver societies, and partner sellers. By accessing or using this website, you agree to these Terms & Conditions. If you do not agree, please do not use the website or place an order.",
  },
  {
    num: "02",
    title: "Our Marketplace (Intermediary Role)",
    body: "Handloom Hub operates strictly as an online intermediary between partner sellers and customers. We facilitate product discovery, order coordination, and customer support, while each partner seller remains responsible for manufacturing, authenticity, pricing, stock availability, packing, and fulfilment.",
  },
  {
    num: "03",
    title: "Eligibility & Guest Checkout",
    body: "You must be legally capable of entering into a binding contract under applicable law (or have parental/guardian permission). Guest checkout is supported without requiring a customer account.",
  },
  {
    num: "04",
    title: "Products & Handloom Characteristics",
    body: "We make reasonable efforts to display accurate descriptions, dimensions, materials, and prices (in INR). Subtle variations in texture or shade may occur due to lighting, screens, natural fibers, and authentic handloom weaving. Prices and availability may change without affecting already accepted orders.",
  },
  {
    num: "05",
    title: "Orders & Acceptance",
    body: "Provide accurate contact and delivery details when ordering. Submitting an order provides a tracking reference but does not confirm online payment. We reserve the right to review, decline, or cancel orders due to stock issues, pricing errors, or suspected fraud, with any received payment handled under our refund policy.",
  },
  {
    num: "06",
    title: "Pricing & Payment Verification",
    body: "Payable amounts and any applicable charges appear at checkout before confirmation. Online payments are processed via third-party providers and confirmed only after server-side verification—browser redirects or screenshots alone do not confirm payment. Never share OTPs, PINs, or passwords.",
  },
  {
    num: "07",
    title: "Shipping & Delivery Options",
    body: "Both Fast Delivery and Economy Delivery options are available subject to courier serviceability and seller dispatch. Items from multiple sellers in one cart may ship separately. Delivery estimates are indicative and may be affected by weather, courier operations, or holidays.",
  },
  {
    num: "08",
    title: "Cancellations, Returns & Refunds",
    body: "Cancellations, 7-day returns, and refunds are governed by our Cancellation & Refund Policy and applicable consumer protection laws. Eligibility depends on order dispatch status and verification of the reported issue.",
  },
  {
    num: "09",
    title: "Privacy & Policy Updates",
    body: "Personal data is handled under our Privacy Policy. We may update these Terms & Conditions periodically and publish revisions here without overriding rights already acquired under law.",
  },
  {
    num: "10",
    title: "Limitation of Liability",
    body: "While we strive for reliable marketplace access, uninterrupted operation cannot be guaranteed. To the extent permitted by law, Handloom Hub is not responsible for indirect or consequential losses beyond reasonable control. Statutory consumer rights remain unaffected.",
  },
];

const customerDuties = [
  "Provide truthful, accurate contact and delivery information when placing orders.",
  "Use Handloom Hub strictly for lawful purposes without disrupting platform systems.",
  "Do not place fraudulent orders or engage in payment abuse.",
  "Respect the intellectual property rights of Handloom Hub and partner weavers.",
  "Keep your order reference numbers and payment credentials confidential.",
];

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#1A1412]">
      <CustomerServiceNav />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Framed Editorial Header */}
        <header className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1B28]/10 border border-[#7A1B28]/20 text-[#7A1B28] text-[11px] font-bold uppercase tracking-wider">
              <Scale className="w-3.5 h-3.5" />
              <span>Marketplace Legal Charter</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1412] leading-tight">
              Terms &amp; Conditions
            </h1>

            <div className="w-16 h-1 bg-[#C5A46D] rounded-full" />

            <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed max-w-2xl">
              Please read these terms carefully before using Handloom Hub.
              Handloom Hub acts solely as an intermediary platform connecting
              customers with independent weaver societies and partner sellers.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#FAF7F2] rounded-[8px] border border-[#C5A46D]/60 p-5 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A1B28] block">
              Quick Charter Summary
            </span>
            <p className="font-serif italic text-sm text-[#1A1412]">
              &ldquo;Connecting master weavers directly with conscious households.&rdquo;
            </p>
            <div className="pt-2 border-t border-[#E5D9C9] space-y-1.5 text-xs text-[#4A3B32]">
              <p>• Operated by Sri Traders (Karur, TN)</p>
              <p>• Intermediary marketplace platform</p>
              <p>• Fast &amp; Economy delivery tiers</p>
              <p>• Guest checkout • INR pricing</p>
            </div>
          </div>
        </header>

        {/* 3 Core Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {charterPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.code}
                className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-3 shadow-sm border-t-2 border-t-[#7A1B28]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C5A46D]">
                    Pillar {pillar.code}
                  </span>
                  <Icon className="w-4 h-4 text-[#7A1B28]" />
                </div>
                <h2 className="font-serif text-lg font-bold text-[#1A1412]">
                  {pillar.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </section>

        {/* Numbered 2-Column Clauses Grid */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#E5D9C9]">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
                Detailed Provisions
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412] mt-1">
                Platform Rules &amp; Obligations
              </h2>
            </div>
            <Link
              href="/shipping-and-payment"
              className="text-xs font-bold uppercase tracking-wider text-[#7A1B28] hover:underline inline-flex items-center gap-1"
            >
              <span>Shipping &amp; Payment Policy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {legalClauses.map((clause) => (
              <article
                key={clause.num}
                className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-5 sm:p-6 space-y-2.5 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] bg-[#FAF7F2] border border-[#C5A46D]/60 font-serif text-xs font-bold text-[#7A1B28] shrink-0">
                    {clause.num}
                  </span>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#1A1412]">
                    {clause.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                  {clause.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Customer Responsibilities Box */}
        <section className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#254C3A] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Customer Responsibilities</span>
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#1A1412]">
              Fair Use &amp; Account Safety
            </h2>
            <p className="text-xs sm:text-sm text-[#665A50] leading-relaxed">
              These terms work alongside our Privacy, Shipping &amp; Payment, and
              Cancellation &amp; Refund policies.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#FAF7F2] rounded-[8px] border border-[#E5D9C9] p-5 space-y-2.5">
            {customerDuties.map((duty) => (
              <div
                key={duty}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#332B27]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#254C3A] shrink-0 mt-0.5" />
                <span>{duty}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Support Banner */}
        <section className="bg-[#241A16] text-[#FAF5EB] rounded-[10px] p-6 sm:p-10 border-2 border-[#C5A46D]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#E5B869] font-bold block">
              Questions About Our Terms?
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Need clarification on an order or seller policy?
            </h3>
            <p className="text-xs sm:text-sm text-[#E8DDCC] leading-relaxed">
              Our support team is happy to clarify any marketplace condition or
              coordinate with the partner weavers society.
            </p>
          </div>

          <Link
            href="/contact"
            className="w-full sm:w-auto shrink-0 px-7 py-3.5 bg-[#7A1B28] hover:bg-[#60141F] text-white border border-[#E5B869] rounded-[8px] text-xs uppercase tracking-[0.14em] font-bold transition-all inline-flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4 text-[#E5B869]" />
            <span>Contact Support</span>
          </Link>
        </section>
      </div>
    </div>
  );
}
