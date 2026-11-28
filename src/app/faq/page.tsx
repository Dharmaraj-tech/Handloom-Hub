import React from "react";
import Link from "next/link";
import CustomerServiceNav from "@/components/CustomerServiceNav";
import {
  HelpCircle,
  RotateCcw,
  Truck,
  CreditCard,
  Plus,
  Mail,
  ArrowRight,
} from "lucide-react";

const topicSummaries = [
  {
    id: "returns-faq",
    icon: RotateCcw,
    title: "7-Day Returns & Refunds",
    desc: "Eligibility windows, photo evidence, replacements, and refund verification timelines.",
  },
  {
    id: "shipping-faq",
    icon: Truck,
    title: "Fast & Economy Delivery",
    desc: "Delivery options, free shipping policy, multi-seller shipments, and live tracking.",
  },
  {
    id: "marketplace-faq",
    icon: CreditCard,
    title: "Marketplace & Payments",
    desc: "Our intermediary role, guest checkout, supported UPI/card methods, and pending payments.",
  },
];

const faqSections = [
  {
    id: "returns-faq",
    eyebrow: "Returns, Cancellations & Refunds",
    title: "7-Day Return & Refund Questions",
    items: [
      {
        question: "How many days do I have to request a return?",
        answer:
          "Handloom Hub follows a 7-day return policy. You must contact our support team within 7 days from the date of delivery with your Order ID and supporting photographs or videos.",
      },
      {
        question: "Can I return a product if I simply don't like it?",
        answer:
          "No. Handloom Hub does not accept change-of-mind returns. Under our 7-day return policy, returns are considered within 7 days of delivery only for products that arrive damaged, defective, or different from what was ordered.",
      },
      {
        question: "What if I receive a damaged product?",
        answer:
          "Contact our support team within 7 days of delivery. Share your Order ID and clear photographs or videos showing the damage so that the issue can be reviewed.",
      },
      {
        question: "Can I request a return for the wrong product?",
        answer:
          "Yes. If the delivered product is different from the item you ordered, contact our support team within 7 days of delivery with your order details and supporting photographs.",
      },
      {
        question: "Will I automatically receive a refund after raising a request?",
        answer:
          "No. Raising a request does not automatically guarantee a refund. The reported issue will be reviewed, and the available resolution will be communicated after verification.",
      },
      {
        question: "How long does a refund take?",
        answer:
          "Once your return request is reviewed and approved, refunds are initiated within 5–7 business days to your original payment method. Final credit timing may depend on your payment provider and bank.",
      },
      {
        question: "Can I cancel an order after it has been dispatched?",
        answer:
          "Once an order has been dispatched, cancellation may no longer be possible. Contact our support team as soon as possible with your Order ID for guidance.",
      },
    ],
  },
  {
    id: "shipping-faq",
    eyebrow: "Shipping & Tracking",
    title: "Delivery & Multi-Seller Order Questions",
    items: [
      {
        question: "What delivery options are available on Handloom Hub?",
        answer:
          "Both Fast Delivery (estimated 2–4 business days after dispatch) and Economy Delivery (estimated 5–8 business days after dispatch) are available, subject to courier serviceability, seller dispatch arrangements, and checkout availability.",
      },
      {
        question: "Are there any shipping charges?",
        answer:
          "Handloom Hub currently offers free shipping on eligible orders. If shipping arrangements change in the future, any applicable charges will be shown at checkout before order confirmation.",
      },
      {
        question: "Why did my order arrive in separate packages?",
        answer:
          "Handloom Hub connects you with multiple independent weaver societies and partner sellers. If your cart contains items from different sellers, each seller packs and dispatches their items separately.",
      },
      {
        question: "How do I track my order?",
        answer:
          "Visit our Track Order page and enter your Order ID along with your registered mobile phone number to view live fulfilment stages and courier tracking details.",
      },
    ],
  },
  {
    id: "marketplace-faq",
    eyebrow: "Marketplace & Payments",
    title: "Platform, Checkout & Payment Questions",
    items: [
      {
        question: "What is Handloom Hub's role in the marketplace?",
        answer:
          "Handloom Hub acts solely as an intermediary platform connecting customers with independent partner sellers and weaver societies. Sellers manage inventory, quality, packing, and dispatch.",
      },
      {
        question: "Do I need to create an account to place an order?",
        answer:
          "No. Guest checkout is available so you can browse and place orders without creating a customer account.",
      },
      {
        question: "What payment methods are supported?",
        answer:
          "Depending on the enabled payment gateway configuration, available methods may include UPI, Debit Cards, Credit Cards, and Net Banking. Always pay only through the official checkout interface.",
      },
      {
        question: "What should I do if an amount is debited but the payment shows pending?",
        answer:
          "Check your order status before retrying payment. If the amount was debited and your order still shows pending or failed, contact our support team with your order reference and transaction details.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#1A1412]">
      <CustomerServiceNav />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Framed Editorial Header */}
        <header className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1B28]/10 border border-[#7A1B28]/20 text-[#7A1B28] text-[11px] font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Customer Help Center</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1412] leading-tight">
              Frequently Asked Questions
            </h1>

            <div className="w-16 h-1 bg-[#C5A46D] rounded-full" />

            <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed max-w-2xl">
              Find clear answers about our 7-day return policy, Fast and Economy
              delivery options, multi-seller orders, online payments, and how
              Handloom Hub works.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#FAF7F2] rounded-[8px] border border-[#C5A46D]/60 p-5 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A1B28] block">
              Jump to Topic
            </span>
            <div className="flex flex-col gap-2">
              {faqSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="text-xs font-bold text-[#1A1412] hover:text-[#7A1B28] flex items-center justify-between py-1 border-b border-[#E5D9C9]/70 last:border-b-0"
                >
                  <span>{sec.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#7A1B28] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* 3 Topic Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topicSummaries.map((topic) => {
            const Icon = topic.icon;
            return (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] hover:border-[#7A1B28] p-6 space-y-2.5 shadow-sm transition-colors group"
              >
                <Icon className="w-5 h-5 text-[#7A1B28]" />
                <h2 className="font-serif text-lg font-bold text-[#1A1412] group-hover:text-[#7A1B28] transition-colors">
                  {topic.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#665A50] leading-relaxed">
                  {topic.desc}
                </p>
              </a>
            );
          })}
        </section>

        {/* Categorized FAQ Accordions */}
        <section className="space-y-10">
          {faqSections.map((group) => (
            <div
              key={group.id}
              id={group.id}
              className="scroll-mt-24 space-y-4"
            >
              <div className="pb-2 border-b border-[#E5D9C9]">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
                  {group.eyebrow}
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#1A1412] mt-1">
                  {group.title}
                </h2>
              </div>

              <div className="space-y-3">
                {group.items.map((faq) => (
                  <details
                    key={faq.question}
                    className="group bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] open:border-[#C5A46D] p-5 shadow-sm"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-sm sm:text-base font-bold text-[#1A1412]">
                      <span>{faq.question}</span>
                      <Plus className="w-4 h-4 shrink-0 text-[#7A1B28] transition-transform duration-200 group-open:rotate-45" />
                    </summary>
                    <p className="mt-3 pt-3 border-t border-[#E5D9C9]/70 text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Bottom Support Banner */}
        <section className="bg-[#241A16] text-[#FAF5EB] rounded-[10px] p-6 sm:p-10 border-2 border-[#C5A46D]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#E5B869] font-bold block">
              Still Have Questions?
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Our support team is ready to assist you
            </h3>
            <p className="text-xs sm:text-sm text-[#E8DDCC] leading-relaxed">
              Send us your enquiry or Order ID and we will respond with the
              details you need.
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
