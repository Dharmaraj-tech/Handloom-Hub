import React from "react";
import Link from "next/link";
import CustomerServiceNav from "@/components/CustomerServiceNav";
import {
  RotateCcw,
  PackageX,
  AlertTriangle,
  RefreshCw,
  CreditCard,
  Ban,
  Mail,
  ArrowRight,
  Clock,
} from "lucide-react";

const eligibleCases = [
  {
    number: "01",
    icon: PackageX,
    title: "Damaged on Delivery",
    description:
      "Your handloom textile arrives physically damaged, torn, broken, or in an unacceptable condition.",
  },
  {
    number: "02",
    icon: AlertTriangle,
    title: "Defective Product",
    description:
      "The product has a manufacturing or weaving defect or does not function as intended.",
  },
  {
    number: "03",
    icon: RefreshCw,
    title: "Wrong Product Received",
    description:
      "The item delivered is different from the product you ordered, such as a wrong design or variant.",
  },
];

const steps = [
  {
    number: "01",
    title: "Contact Us Within 7 Days",
    description:
      "Get in touch with our support team within 7 days of delivery. Mention your Order ID and explain the issue.",
  },
  {
    number: "02",
    title: "Share Product Evidence",
    description:
      "Provide clear photographs or videos showing the damage, defect, or wrong item. Keep the product unused and in original packaging.",
  },
  {
    number: "03",
    title: "Review & Verification",
    description:
      "Our team reviews your request and coordinates with the fulfilling partner weavers society or seller to verify the issue.",
  },
  {
    number: "04",
    title: "Resolution",
    description:
      "Once approved, we communicate the applicable return, replacement, or refund arrangement.",
  },
];

export default function CancellationRefundPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#1A1412]">
      <CustomerServiceNav />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Framed Editorial Header */}
        <header className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1B28]/10 border border-[#7A1B28]/20 text-[#7A1B28] text-[11px] font-bold uppercase tracking-wider">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>7-Day Return Policy</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1412] leading-tight">
              Cancellation &amp; Refund
            </h1>

            <div className="w-16 h-1 bg-[#C5A46D] rounded-full" />

            <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed max-w-2xl">
              We follow a <strong>7-day return policy</strong> from the date of
              delivery. If your handloom product arrives damaged, defective, or
              incorrect, you can request a verified resolution within 7 days.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#FAF7F2] rounded-[8px] border border-[#C5A46D]/60 p-5 space-y-2.5">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A1B28] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>7-Day Eligibility Window</span>
            </span>
            <p className="font-serif text-base font-bold text-[#1A1412]">
              Valid Product Issues Only
            </p>
            <p className="text-xs text-[#4A3B32] leading-relaxed">
              Returns are accepted within 7 days of delivery for damaged,
              defective, or wrong items. Change-of-mind returns are not accepted.
            </p>
          </div>
        </header>

        {/* 3 Eligible Cases */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#E5D9C9]">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
                Return Eligibility
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412] mt-1">
                When Can You Request a Return?
              </h2>
            </div>
            <Link
              href="/faq"
              className="text-xs font-bold uppercase tracking-wider text-[#7A1B28] hover:underline inline-flex items-center gap-1"
            >
              <span>View Return FAQs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {eligibleCases.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 space-y-3 shadow-sm border-t-2 border-t-[#7A1B28]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#C5A46D]">
                      {item.number}
                    </span>
                    <Icon className="w-4 h-4 text-[#7A1B28]" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1A1412]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="bg-[#FAF7F2] rounded-[8px] border border-[#E5D9C9] p-4 sm:p-5 text-xs sm:text-sm text-[#4A3B32]">
            <strong className="text-[#7A1B28]">Not Eligible:</strong> Return
            requests submitted after 7 days from delivery, change-of-mind
            requests, personal preference, or products that have been used,
            washed, or altered are not eligible for return.
          </div>
        </section>

        {/* 4-Step Return Process */}
        <section className="space-y-5">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
              Return Process
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412] mt-1">
              Four Steps to Request a Return
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-5 space-y-2.5 shadow-sm"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] bg-[#7A1B28] text-white font-serif text-xs font-bold">
                  {step.number}
                </span>
                <h3 className="font-serif text-base font-bold text-[#1A1412]">
                  {step.title}
                </h3>
                <p className="text-xs text-[#665A50] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Refund Verification & Order Cancellation */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 sm:p-8 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#254C3A]">
              <CreditCard className="w-4 h-4" />
              <span>Refund Information</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1412]">
              Verification &amp; Refund Timeline
            </h3>
            <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
              Submitting a request does not guarantee an automatic refund—our
              team reviews and verifies eligibility under this 7-day policy
              first. Once approved, refunds are initiated within{" "}
              <strong>5–7 business days</strong> to the original payment method
              (actual bank credit timing may depend on your payment provider).
            </p>
            <p className="text-xs text-[#665A50] pt-1">
              Keep your Order ID and supporting photos/videos ready when
              contacting support within 7 days of delivery.
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 sm:p-8 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#7A1B28]">
              <Ban className="w-4 h-4" />
              <span>Order Cancellation</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1412]">
              Before Dispatch Only
            </h3>
            <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
              If you wish to cancel an order, contact our support team as soon
              as possible with your Order ID. Cancellation may no longer be
              possible once the order has been dispatched by the partner seller.
            </p>
            <Link
              href="/track-order"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1B28] hover:underline pt-1"
            >
              <span>Check current dispatch status</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Bottom Support Banner */}
        <section className="bg-[#241A16] text-[#FAF5EB] rounded-[10px] p-6 sm:p-10 border-2 border-[#C5A46D]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#E5B869] font-bold block">
              We Are Here to Help
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Need to raise a return or cancellation request?
            </h3>
            <p className="text-xs sm:text-sm text-[#E8DDCC] leading-relaxed">
              Share your Order ID and photos within 7 days of delivery and our
              support team will assist with the next steps.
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
