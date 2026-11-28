import React from "react";
import Link from "next/link";
import CustomerServiceNav from "@/components/CustomerServiceNav";
import {
  ShieldCheck,
  UserCheck,
  ShoppingBag,
  Cookie,
  Lock,
  Eye,
  Truck,
  CreditCard,
  Clock,
  Mail,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const dataCards = [
  {
    code: "Category A",
    icon: UserCheck,
    title: "Customer Information",
    items: [
      "Customer name and valid mobile number.",
      "Email address (if provided).",
      "Delivery address, city, state, and postal PIN code.",
      "Order history and customer support correspondence.",
    ],
  },
  {
    code: "Category B",
    icon: ShoppingBag,
    title: "Order & Transaction Data",
    items: [
      "Order reference IDs and purchased products.",
      "Item quantities and payable order totals.",
      "Payment status and transaction references.",
      "Shipment tracking, cancellation, and refund records.",
    ],
  },
  {
    code: "Category C",
    icon: Cookie,
    title: "Technical & Session Info",
    items: [
      "Browser and device information.",
      "IP address and technical access logs where collected.",
      "Cookies and session storage for cart & security.",
      "Diagnostic metrics to maintain platform stability.",
    ],
  },
];

const sharingPartners = [
  {
    title: "Partner Weavers & Sellers",
    desc: "Order and delivery details are shared with the seller responsible for preparing and dispatching your items.",
  },
  {
    title: "Payment Service Providers",
    desc: "Transaction details are shared with authorized payment providers (including Cashfree where enabled) to verify payments.",
  },
  {
    title: "Courier & Delivery Partners",
    desc: "Recipient name, phone number, and delivery address are shared with couriers to complete shipment and delivery.",
  },
  {
    title: "Hosting & Infrastructure Providers",
    desc: "Information may be processed by providers supporting website hosting, databases, and technical security.",
  },
  {
    title: "Legal & Regulatory Authorities",
    desc: "Disclosed only when required by applicable law, valid legal process, or lawful government request.",
  },
];

const processingPurposes = [
  "Create, verify, and fulfil customer orders.",
  "Verify payment status and transaction references.",
  "Coordinate seller preparation, shipping, and delivery.",
  "Provide live consignment tracking and customer support.",
  "Communicate important order or policy updates.",
  "Prevent fraud, misuse, and unauthorized activity.",
  "Maintain accounting, legal, and business records.",
  "Diagnose technical issues and improve site performance.",
];

const privacyRights = [
  "Request details on how your personal information is processed.",
  "Request correction or updating of inaccurate personal information.",
  "Request deletion of personal information where legally permitted.",
  "Withdraw consent where processing is based on consent.",
  "Raise concerns or submit privacy-related complaints.",
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#1A1412]">
      <CustomerServiceNav />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Framed Editorial Header */}
        <header className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#254C3A]/10 border border-[#254C3A]/20 text-[#254C3A] text-[11px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Data Protection &amp; Stewardship</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1412] leading-tight">
              Privacy Policy
            </h1>

            <div className="w-16 h-1 bg-[#C5A46D] rounded-full" />

            <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed max-w-2xl">
              Your privacy matters to us. Learn how Handloom Hub (operated by
              Sri Traders) collects, uses, shares, and safeguards your personal
              information when you browse, place guest orders, and track
              consignments.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#FAF7F2] rounded-[8px] border border-[#C5A46D]/60 p-5 space-y-2.5">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#254C3A] block">
              Our Privacy Promise
            </span>
            <div className="space-y-2 text-xs text-[#332B27]">
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#254C3A] shrink-0 mt-0.5" />
                <span>Guest checkout — no account required.</span>
              </p>
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#254C3A] shrink-0 mt-0.5" />
                <span>We never sell customer data to marketers.</span>
              </p>
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#254C3A] shrink-0 mt-0.5" />
                <span>Collected only for orders, delivery &amp; support.</span>
              </p>
            </div>
          </div>
        </header>

        {/* 3 Data Category Cards */}
        <section className="space-y-5">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
              Information We Collect
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412] mt-1">
              Data Collected Across Checkout, Tracking &amp; Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dataCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-3 shadow-sm border-t-2 border-t-[#254C3A]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#E7F3EC] text-[#185338] px-2 py-0.5 rounded border border-[#C2DFCF]">
                      {card.code}
                    </span>
                    <Icon className="w-4 h-4 text-[#254C3A]" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1A1412]">
                    {card.title}
                  </h3>
                  <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-[#4A3B32]">
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* 2-Column Purposes & Multi-Vendor Sharing */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#7A1B28]">
              <Eye className="w-4 h-4" />
              <span>How We Use Information</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1412]">
              Legitimate Marketplace Purposes
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A3B32]">
              {processingPurposes.map((purpose) => (
                <li key={purpose} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7A1B28] mt-1.5 shrink-0" />
                  <span>{purpose}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#254C3A]">
              <Truck className="w-4 h-4" />
              <span>Sharing of Information</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1412]">
              Multi-Vendor Fulfilment &amp; Service Partners
            </h2>
            <div className="divide-y divide-[#E5D9C9]">
              {sharingPartners.map((partner) => (
                <div key={partner.title} className="py-3 first:pt-0 last:pb-0">
                  <h3 className="font-bold text-xs sm:text-sm text-[#1A1412]">
                    {partner.title}
                  </h3>
                  <p className="text-xs text-[#665A50] mt-0.5 leading-relaxed">
                    {partner.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Payments, Security, Retention & Rights */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-2.5 shadow-sm">
            <CreditCard className="w-5 h-5 text-[#7A1B28]" />
            <h3 className="font-serif text-lg font-bold text-[#1A1412]">
              Payment Information
            </h3>
            <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
              Payments may be processed via authorized providers (including
              Cashfree). We receive status and transaction references only—never
              share OTPs, UPI PINs, card PINs, or passwords with anyone.
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-2.5 shadow-sm">
            <Lock className="w-5 h-5 text-[#254C3A]" />
            <h3 className="font-serif text-lg font-bold text-[#1A1412]">
              Security &amp; Cookies
            </h3>
            <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
              We use access restrictions, authentication controls, and secure
              transport safeguards. Session storage and cookies support cart and
              security functionality; disabling them may affect site features.
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-2.5 shadow-sm">
            <Clock className="w-5 h-5 text-[#C5A46D]" />
            <h3 className="font-serif text-lg font-bold text-[#1A1412]">
              Retention &amp; Children
            </h3>
            <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
              Records are kept only as long as needed for fulfilment, disputes,
              accounting, and legal compliance. Handloom Hub is intended for
              adults legally able to purchase; contact us if a child&apos;s data
              was submitted improperly.
            </p>
          </div>
        </section>

        {/* Privacy Rights */}
        <section className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
              Your Privacy Rights
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#1A1412]">
              Access, Correction &amp; Deletion
            </h2>
            <p className="text-xs sm:text-sm text-[#665A50] leading-relaxed">
              Subject to applicable law and mandatory legal retention, we verify
              identity before fulfilling privacy requests. Policy updates are
              published directly on this page.
            </p>
            <Link
              href="/terms-and-conditions"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1B28] hover:underline pt-1"
            >
              <span>Read Terms &amp; Conditions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7 bg-[#FAF7F2] rounded-[8px] border border-[#E5D9C9] p-5 space-y-2.5">
            {privacyRights.map((right) => (
              <div
                key={right}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#332B27]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#254C3A] shrink-0 mt-0.5" />
                <span>{right}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Support Banner */}
        <section className="bg-[#241A16] text-[#FAF5EB] rounded-[10px] p-6 sm:p-10 border-2 border-[#C5A46D]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#E5B869] font-bold block">
              Privacy Enquiries
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Have a question or data request?
            </h3>
            <p className="text-xs sm:text-sm text-[#E8DDCC] leading-relaxed">
              Contact Sri Traders (Handloom Hub) at{" "}
              <a
                href="mailto:srivaran92@gmail.com"
                className="text-[#E5B869] underline"
              >
                srivaran92@gmail.com
              </a>{" "}
              or +91 9655843693 to request access, corrections, or clarification
              on how your information is handled.
            </p>
          </div>

          <Link
            href="/contact"
            className="w-full sm:w-auto shrink-0 px-7 py-3.5 bg-[#7A1B28] hover:bg-[#60141F] text-white border border-[#E5B869] rounded-[8px] text-xs uppercase tracking-[0.14em] font-bold transition-all inline-flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4 text-[#E5B869]" />
            <span>Contact Privacy Team</span>
          </Link>
        </section>
      </div>
    </div>
  );
}
