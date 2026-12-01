"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import CustomerServiceNav from "@/components/CustomerServiceNav";
import {
  Mail,
  Phone,
  MapPin,
  Package,
  AlertCircle,
  MessageSquare,
  ArrowRight,
  Truck,
  ShieldCheck,
} from "lucide-react";

const supportOptions = [
  {
    icon: Package,
    title: "Order-Related Enquiries",
    description:
      "Questions about an existing order, delivery status, or a delayed shipment.",
    link: "/track-order",
    linkText: "Track your order",
  },
  {
    icon: AlertCircle,
    title: "Product & Return Issues",
    description:
      "Received a damaged, defective, or incorrect handloom product within 7 days of delivery?",
    link: "/cancellation-refund",
    linkText: "View 7-day return policy",
  },
  {
    icon: MessageSquare,
    title: "General & Marketplace Queries",
    description:
      "Questions about Handloom Hub, our weavers societies, or how our intermediary platform works.",
    link: "/faq",
    linkText: "Read FAQs",
  },
];

type FormData = {
  name: string;
  email: string;
  orderId: string;
  enquiryType: string;
  subject: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  orderId: "",
  enquiryType: "General Enquiry",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => {
      setSuccess("");
      setReferenceId("");
    }, 6000);
    return () => clearTimeout(timer);
  }, [success]);

  function handleChange(field: keyof FormData, value: string) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess("");
    setReferenceId("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");
    setReferenceId("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your enquiry.");
      }

      setSuccess(result.message);
      setReferenceId(result.referenceId);
      setForm(initialForm);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#1A1412]">
      <CustomerServiceNav />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Framed Editorial Header */}
        <header className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1B28]/10 border border-[#7A1B28]/20 text-[#7A1B28] text-[11px] font-bold uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5" />
              <span>Customer Support Desk</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1412] leading-tight">
              Contact Handloom Hub
            </h1>

            <div className="w-16 h-1 bg-[#C5A46D] rounded-full" />

            <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed max-w-2xl">
              Need help with an order, a 7-day return request, or have a
              question about our handloom collectives? Send us a message and our
              support team will assist you.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#FAF7F2] rounded-[8px] border border-[#C5A46D]/60 p-5 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A1B28] block">
              Quick Actions
            </span>
            <div className="flex flex-col gap-2.5">
              <a
                href="#contact-form-section"
                className="w-full py-2.5 px-4 bg-[#7A1B28] hover:bg-[#60141F] text-white rounded-[6px] text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#E5B869]" />
                <span>Send a Message</span>
              </a>
              <Link
                href="/track-order"
                className="w-full py-2.5 px-4 bg-white hover:bg-[#F7F2E8] text-[#7A1B28] border border-[#7A1B28] rounded-[6px] text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Track an Order</span>
              </Link>
            </div>
          </div>
        </header>

        {/* 3 Support Topic Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {supportOptions.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 flex flex-col justify-between space-y-4 shadow-sm border-t-2 border-t-[#C5A46D]"
              >
                <div className="space-y-2.5">
                  <Icon className="w-5 h-5 text-[#7A1B28]" />
                  <h2 className="font-serif text-lg font-bold text-[#1A1412]">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.link}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7A1B28] hover:underline pt-2 border-t border-[#E5D9C9]/70"
                >
                  <span>{item.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>
            );
          })}
        </section>

        {/* Support Details + Contact Form */}
        <section
          id="contact-form-section"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
                  Get in Touch
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#1A1412]">
                  Official Support Channels
                </h2>
                <p className="text-xs sm:text-sm text-[#665A50] leading-relaxed">
                  For order-related enquiries, please include your Order ID so
                  we can check with the fulfilling weavers society.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#E5D9C9]">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[6px] bg-[#FAF7F2] border border-[#E5D9C9] flex items-center justify-center text-[#7A1B28] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1A1412]">
                      Registered Business Name
                    </p>
                    <p className="text-xs sm:text-sm text-[#1A1412] font-semibold mt-0.5">
                      Sri Traders
                    </p>
                    <p className="text-[11px] text-[#665A50]">
                      Operating Handloom Hub Marketplace
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[6px] bg-[#FAF7F2] border border-[#E5D9C9] flex items-center justify-center text-[#7A1B28] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1A1412]">
                      Email Support
                    </p>
                    <a
                      href="mailto:srivaran92@gmail.com"
                      className="text-xs sm:text-sm text-[#7A1B28] hover:underline font-medium mt-0.5 block break-words"
                    >
                      srivaran92@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[6px] bg-[#FAF7F2] border border-[#E5D9C9] flex items-center justify-center text-[#7A1B28] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1A1412]">
                      Phone Support
                    </p>
                    <a
                      href="tel:+919655843693"
                      className="text-xs sm:text-sm text-[#7A1B28] hover:underline font-medium mt-0.5 block"
                    >
                      +91 9655843693
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[6px] bg-[#FAF7F2] border border-[#E5D9C9] flex items-center justify-center text-[#7A1B28] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1A1412]">
                      Business Address
                    </p>
                    <p className="text-xs sm:text-sm text-[#665A50] mt-0.5 break-words">
                      No: 84F, ARIKKARAMPALAYAM, LNS POST, KARUR - 639002, TAMIL NADU
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF7F2] rounded-[8px] border border-[#C5A46D]/60 p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#254C3A]">
                <ShieldCheck className="w-4 h-4" />
                <span>Before Submitting</span>
              </div>
              <p className="text-xs text-[#4A3B32] leading-relaxed">
                Please provide accurate contact details and a clear description
                of your query. Never share passwords, OTPs, UPI PINs, or payment
                card details.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-6 sm:p-8 shadow-sm">
            <div className="mb-6 pb-4 border-b border-[#E5D9C9]">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
                Enquiry Form
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#1A1412] mt-1">
                Send Us a Message
              </h2>
              <p className="text-xs text-[#665A50] mt-1">
                Fields marked * are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[#1A1412]"
                  >
                    Full name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-[6px] border border-[#E5D9C9] bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm outline-none transition focus:border-[#7A1B28] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[#1A1412]"
                  >
                    Email address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-[6px] border border-[#E5D9C9] bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm outline-none transition focus:border-[#7A1B28] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-order"
                    className="mb-1.5 block text-xs font-semibold text-[#1A1412]"
                  >
                    Order ID (optional)
                  </label>
                  <input
                    id="contact-order"
                    type="text"
                    maxLength={50}
                    value={form.orderId}
                    onChange={(e) => handleChange("orderId", e.target.value)}
                    placeholder="e.g. ORD-2026-0001"
                    className="w-full rounded-[6px] border border-[#E5D9C9] bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm outline-none transition focus:border-[#7A1B28] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="mb-1.5 block text-xs font-semibold text-[#1A1412]"
                  >
                    Enquiry type *
                  </label>
                  <select
                    id="contact-type"
                    required
                    value={form.enquiryType}
                    onChange={(e) =>
                      handleChange("enquiryType", e.target.value)
                    }
                    className="w-full rounded-[6px] border border-[#E5D9C9] bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm outline-none transition focus:border-[#7A1B28] focus:bg-white"
                  >
                    <option>General Enquiry</option>
                    <option>Order Related</option>
                    <option>Product Related</option>
                    <option>Shipping &amp; Delivery</option>
                    <option>Cancellation &amp; Refund</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-[#1A1412]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  maxLength={150}
                  value={form.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  placeholder="What is your enquiry about?"
                  className="w-full rounded-[6px] border border-[#E5D9C9] bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm outline-none transition focus:border-[#7A1B28] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[#1A1412]"
                >
                  Your message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  minLength={5}
                  maxLength={5000}
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Describe your question or issue..."
                  className="w-full resize-y rounded-[6px] border border-[#E5D9C9] bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm leading-relaxed outline-none transition focus:border-[#7A1B28] focus:bg-white"
                />
                <p className="mt-1 text-right text-[11px] text-[#665A50]">
                  {form.message.length}/5000 characters
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-[6px] border border-red-200 bg-red-50 p-3.5 text-xs sm:text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="rounded-[6px] border border-green-200 bg-green-50 p-3.5 text-xs sm:text-sm text-green-800"
                >
                  <p className="font-bold">{success}</p>
                  {referenceId && (
                    <p className="mt-1.5 break-all font-mono text-xs">
                      Reference ID: {referenceId}
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#7A1B28] hover:bg-[#60141F] px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-60 shadow-sm"
              >
                <span>{loading ? "Submitting..." : "Submit Enquiry"}</span>
                {!loading && <ArrowRight className="w-4 h-4 text-[#E5B869]" />}
              </button>

              <p className="text-xs leading-relaxed text-[#665A50]">
                By submitting this form, you acknowledge that your information
                will be used to handle your enquiry in accordance with our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[#7A1B28] underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
