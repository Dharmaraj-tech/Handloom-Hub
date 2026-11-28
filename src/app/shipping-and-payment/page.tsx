import React from "react";
import Link from "next/link";
import CustomerServiceNav from "@/components/CustomerServiceNav";
import {
  Truck,
  Zap,
  Store,
  CreditCard,
  ShieldCheck,
  Package,
  ShoppingBag,
  AlertCircle,
  MapPin,
  Mail,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const deliveryTiers = [
  {
    badge: "Priority • 2–4 Business Days",
    icon: Zap,
    title: "Fast Delivery",
    desc: "Prioritized courier dispatch within 1–2 business days of confirmation, with estimated delivery in 2–4 business days depending on PIN code serviceability.",
  },
  {
    badge: "Standard • 5–8 Business Days",
    icon: Truck,
    title: "Economy Delivery",
    desc: "Reliable standard pan-India delivery through postal and partner logistics networks, with estimated delivery in 5–8 business days after dispatch.",
  },
  {
    badge: "Current Policy",
    icon: CheckCircle2,
    title: "Free Shipping",
    desc: "Handloom Hub currently offers free shipping on eligible orders with no separate delivery surcharge added. Any future charge changes appear before checkout.",
  },
];

const processingSteps = [
  {
    step: "01",
    icon: ShoppingBag,
    title: "Order Placement",
    desc: "Submit your order through guest checkout with accurate delivery details.",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Payment Confirmation",
    desc: "Payment status is verified server-side through the authorized payment provider.",
  },
  {
    step: "03",
    icon: Package,
    title: "Seller Preparation",
    desc: "The partner weavers society or seller inspects and packs your textiles.",
  },
  {
    step: "04",
    icon: Truck,
    title: "Dispatch & Tracking",
    desc: "Handed to the courier under Fast or Economy delivery with live tracking.",
  },
];

const paymentMethods = [
  "UPI (GPay, PhonePe, Paytm, BHIM)",
  "Debit Cards",
  "Credit Cards",
  "Net Banking",
  "Other Gateway-Supported Modes",
];

const addressChecklist = [
  "Customer full name",
  "Valid, reachable mobile number",
  "Complete street address & landmark",
  "City and state",
  "Correct postal PIN code",
];

const issueExamples = [
  "Unexpected delivery delays beyond indicative dates.",
  "Tracking information not updating after dispatch.",
  "Package marked delivered but not received.",
  "Missing item from a multi-vendor order (shipped separately).",
  "Damaged, defective, or incorrect product received.",
];

export default function ShippingAndPaymentPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#1A1412]">
      <CustomerServiceNav />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Framed Editorial Header */}
        <header className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1B28]/10 border border-[#7A1B28]/20 text-[#7A1B28] text-[11px] font-bold uppercase tracking-wider">
              <Truck className="w-3.5 h-3.5" />
              <span>Logistics &amp; Checkout Guide</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1412] leading-tight">
              Shipping &amp; Payment
            </h1>

            <div className="w-16 h-1 bg-[#C5A46D] rounded-full" />

            <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed max-w-2xl">
              Learn how Fast and Economy delivery tiers, multi-vendor separate
              shipments, order processing, and server-verified online payments
              work on Handloom Hub.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#FAF7F2] rounded-[8px] border border-[#C5A46D]/60 p-5 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A1B28] block">
              Already Ordered?
            </span>
            <p className="text-xs text-[#4A3B32] leading-relaxed">
              View real-time weaver inspection, courier AWB, and delivery
              milestones with your Order ID and phone number.
            </p>
            <Link
              href="/track-order"
              className="w-full py-2.5 px-4 bg-[#7A1B28] hover:bg-[#60141F] text-white rounded-[6px] text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Truck className="w-3.5 h-3.5 text-[#E5B869]" />
              <span>Track Your Order</span>
            </Link>
          </div>
        </header>

        {/* 3 Delivery Tiers */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deliveryTiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.title}
                className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-3 shadow-sm border-t-2 border-t-[#C5A46D]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#FAF7F2] text-[#7A1B28] border border-[#E5D9C9]">
                    {tier.badge}
                  </span>
                  <Icon className="w-4 h-4 text-[#7A1B28]" />
                </div>
                <h2 className="font-serif text-xl font-bold text-[#1A1412]">
                  {tier.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                  {tier.desc}
                </p>
              </div>
            );
          })}
        </section>

        {/* Multi-Vendor Notice */}
        <section className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 shadow-sm">
          <div className="w-11 h-11 rounded-[8px] bg-[#FAF7F2] border border-[#E5D9C9] flex items-center justify-center text-[#7A1B28] shrink-0">
            <Store className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 className="font-serif text-lg font-bold text-[#1A1412]">
              Orders from Multiple Sellers Ship Separately
            </h2>
            <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
              Because Handloom Hub connects multiple independent weaver
              societies, items from different sellers in one cart may be packed
              and shipped separately with individual tracking progress.
            </p>
          </div>
        </section>

        {/* 4-Step Processing Pipeline */}
        <section className="space-y-5">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
              Order Processing
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412] mt-1">
              Four Stages from Checkout to Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processingSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-5 space-y-2.5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-base font-bold text-[#C5A46D]">
                      {item.step}
                    </span>
                    <Icon className="w-4 h-4 text-[#7A1B28]" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#1A1412]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#665A50] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Payment & Verification Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#7A1B28]">
              <CreditCard className="w-4 h-4" />
              <span>Payment Methods</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1412]">
              Supported Payment Channels
            </h2>
            <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
              Authorized online payment methods displayed at checkout may
              include the following. Complete payments only through the official
              checkout interface.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {paymentMethods.map((method) => (
                <div
                  key={method}
                  className="bg-[#FAF7F2] border border-[#E5D9C9] rounded-[6px] px-3.5 py-2.5 text-xs font-semibold text-[#1A1412] flex items-center gap-2"
                >
                  <CreditCard className="w-3.5 h-3.5 text-[#7A1B28] shrink-0" />
                  <span>{method}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-2.5 shadow-sm">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#254C3A]">
                <ShieldCheck className="w-4 h-4" />
                <span>Payment Confirmation</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1412]">
                Server-Side Verification
              </h3>
              <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                An order is treated as paid only after server-side confirmation
                via the authorized payment provider. A browser redirect or
                screenshot alone does not establish successful payment.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-[8px] border border-[#C5A46D] p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#7A1B28]">
                <AlertCircle className="w-4 h-4" />
                <span>Failed &amp; Pending Payments</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1412]">
                Debited While Status Shows Pending?
              </h3>
              <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                Check your order status before retrying. If debited while
                pending/failed, contact support with your order reference.
                Confirmed refunds follow our{" "}
                <Link
                  href="/cancellation-refund"
                  className="font-bold text-[#7A1B28] underline"
                >
                  Cancellation &amp; Refund Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Address Requirements & Delivery Issues */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#7A1B28]">
              <MapPin className="w-4 h-4" />
              <span>Delivery Checklist</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-[#1A1412]">
              Required Checkout Details
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#4A3B32]">
              {addressChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="text-xs text-[#665A50] leading-relaxed">
              Delivery estimates are indicative and depend on courier transit,
              weather, and holidays. Ensure someone is available to receive the
              parcel.
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#7A1B28]">
              <AlertCircle className="w-4 h-4" />
              <span>Delivery Support</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-[#1A1412]">
              Reporting a Delivery Issue
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#4A3B32]">
              {issueExamples.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1B28] hover:underline pt-1"
            >
              <span>Report a delivery issue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Bottom Support Banner */}
        <section className="bg-[#241A16] text-[#FAF5EB] rounded-[10px] p-6 sm:p-10 border-2 border-[#C5A46D]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#E5B869] font-bold block">
              Logistics &amp; Payment Assistance
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Need help with shipping or a transaction?
            </h3>
            <p className="text-xs sm:text-sm text-[#E8DDCC] leading-relaxed">
              Share your order ID with our team and we will coordinate directly
              with the partner weavers society and courier.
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
