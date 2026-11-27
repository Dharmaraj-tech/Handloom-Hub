
"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

const supportOptions = [
  {
    icon: "📦",
    title: "Order-related enquiries",
    description:
      "Questions about an existing order, delivery status, or a delayed shipment.",
    link: "/track-order",
    linkText: "Track your order",
  },
  {
    icon: "🧵",
    title: "Product-related issues",
    description:
      "Received a damaged, defective, or incorrect handloom product?",
    link: "/cancellation-refund",
    linkText: "View return policy",
  },
  {
    icon: "💬",
    title: "General enquiries",
    description:
      "Questions about Handloom Hub, our products, sellers, or marketplace.",
    link: null,
    linkText: null,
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

  function handleChange(
    field: keyof FormData,
    value: string
  ) {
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
        throw new Error(
          result.error || "Unable to submit your enquiry."
        );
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
    <main className="min-h-screen bg-[#F7F2E8] text-[#2B1F1D]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#2B1F1D] px-5 pb-16 pt-20 text-[#F7F2E8] sm:px-8 sm:pb-20 sm:pt-24">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-[#C5A46D]/20" />
        <div className="absolute -right-5 -top-8 h-48 w-48 rounded-full border border-[#C5A46D]/20" />

        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C5A46D]">
            We'd love to hear from you
          </p>

          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Let's start a conversation.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#E8DDD0] sm:text-lg">
            Need help with an order or have a question about our
            handloom collections? We're here to help you find the
            right direction.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact-details"
              className="rounded-full bg-[#C5A46D] px-7 py-3.5 text-sm font-bold text-[#2B1F1D] transition hover:bg-[#E5B869]"
            >
              Contact Details ↓
            </a>
            <Link
              href="/track-order"
              className="rounded-full border border-[#C5A46D]/60 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Track an Order
            </Link>
          </div>
        </div>
      </section>

      {/* Support options */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7440]">
            How can we help?
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            What do you need assistance with?
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#75675D]">
            Choose the topic that best describes your enquiry.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {supportOptions.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl border border-[#E6D9C7] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-4xl">{item.icon}</span>
              <h3 className="mt-6 text-xl font-bold">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-[#75675D]">
                {item.description}
              </p>

              {item.link && item.linkText && (
                <Link
                  href={item.link}
                  className="mt-6 inline-flex items-center text-sm font-bold text-[#98713E] hover:text-[#2B1F1D]"
                >
                  {item.linkText} →
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Contact details + form */}
      <section
        id="contact-details"
        className="scroll-mt-32 bg-[#EFE6D8] px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact details */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7440]">
              Get in touch
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              We're just a message away.
            </h2>
            <p className="mt-5 max-w-lg leading-8 text-[#75675D]">
              Send us your questions or feedback. For order-related
              enquiries, please include your order ID.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl">
                  ✉️
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold">Email Support</p>
                  <p className="mt-1 text-sm text-[#75675D] break-words">
                    [Add your official support email]
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl">
                  📞
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold">Phone Support</p>
                  <p className="mt-1 text-sm text-[#75675D] break-words">
                    [Add your official contact number]
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl">
                  📍
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold">Business Address</p>
                  <p className="mt-1 text-sm text-[#75675D] break-words">
                    [Add your registered business address]
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 rounded-xl border border-[#DCCBB3] bg-white/60 p-5">
              <p className="text-sm font-bold">
                Before submitting
              </p>
              <p className="mt-2 text-sm leading-7 text-[#75675D]">
                Please provide accurate contact details and a clear
                description. Avoid sharing passwords, OTPs, or payment
                card information.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-9">
            <div className="mb-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7440]">
                Contact form
              </p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                Send us a message
              </h3>
              <p className="mt-2 text-sm text-[#75675D]">
                Fields marked * are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold"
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
                    onChange={(e) =>
                      handleChange("name", e.target.value)
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-[#DED2C1] bg-[#FFFEFC] px-4 py-3 text-base sm:text-sm outline-none transition focus:border-[#A17A45] focus:ring-2 focus:ring-[#C5A46D]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold"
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
                    onChange={(e) =>
                      handleChange("email", e.target.value)
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-[#DED2C1] bg-[#FFFEFC] px-4 py-3 text-base sm:text-sm outline-none transition focus:border-[#A17A45] focus:ring-2 focus:ring-[#C5A46D]/20"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-order"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Order ID (optional)
                  </label>
                  <input
                    id="contact-order"
                    type="text"
                    maxLength={50}
                    value={form.orderId}
                    onChange={(e) =>
                      handleChange("orderId", e.target.value)
                    }
                    placeholder="e.g. ORD-2026-0001"
                    className="w-full rounded-lg border border-[#DED2C1] bg-[#FFFEFC] px-4 py-3 text-base sm:text-sm outline-none transition focus:border-[#A17A45] focus:ring-2 focus:ring-[#C5A46D]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="mb-2 block text-sm font-semibold"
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
                    className="w-full rounded-lg border border-[#DED2C1] bg-[#FFFEFC] px-4 py-3 text-base sm:text-sm outline-none transition focus:border-[#A17A45] focus:ring-2 focus:ring-[#C5A46D]/20"
                  >
                    <option>General Enquiry</option>
                    <option>Order Related</option>
                    <option>Product Related</option>
                    <option>Shipping & Delivery</option>
                    <option>Cancellation & Refund</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  maxLength={150}
                  value={form.subject}
                  onChange={(e) =>
                    handleChange("subject", e.target.value)
                  }
                  placeholder="What is your enquiry about?"
                  className="w-full rounded-lg border border-[#DED2C1] bg-[#FFFEFC] px-4 py-3 text-base sm:text-sm outline-none transition focus:border-[#A17A45] focus:ring-2 focus:ring-[#C5A46D]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  minLength={5}
                  maxLength={5000}
                  rows={6}
                  value={form.message}
                  onChange={(e) =>
                    handleChange("message", e.target.value)
                  }
                  placeholder="Describe your question or issue..."
                  className="w-full resize-y rounded-lg border border-[#DED2C1] bg-[#FFFEFC] px-4 py-3 text-base sm:text-sm leading-7 outline-none transition focus:border-[#A17A45] focus:ring-2 focus:ring-[#C5A46D]/20"
                />
                <p className="mt-1 text-right text-xs text-[#8A7B6D]">
                  {form.message.length}/5000 characters
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                >
                  <p className="font-bold">{success}</p>
                  {referenceId && (
                    <p className="mt-2 break-all">
                      Reference ID: {referenceId}
                    </p>
                  )}
                  {/* <p className="mt-2">
                    Please keep this reference ID for your records.
                  </p> */}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#2B1F1D] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#49332E] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {loading ? "Submitting..." : "Submit Enquiry →"}
              </button>

              <p className="text-xs leading-6 text-[#8A7B6D]">
                By submitting this form, you acknowledge that your
                information will be used to handle your enquiry in
                accordance with our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[#98713E] underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Helpful links */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="rounded-2xl border border-[#E6D9C7] bg-white p-7 sm:p-10">
          <h2 className="text-2xl font-bold">
            Looking for something else?
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#75675D]">
            You may find the information you need in one of these
            sections.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {[
              ["Terms & Conditions", "/terms-and-conditions"],
              ["Privacy Policy", "/privacy-policy"],
              ["Shipping & Payment", "/shipping-and-payment"],
              ["Cancellation & Refund", "/cancellation-refund"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border border-[#DCCBB3] px-5 py-3 text-sm font-semibold text-[#55443B] transition hover:border-[#C5A46D] hover:bg-[#F7F2E8]"
              >
                {label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#2B1F1D] px-5 py-12 text-center text-[#F7F2E8] sm:px-8">
        <p className="text-lg font-semibold text-white">
          Handloom Hub
        </p>
        <p className="mt-2 text-sm text-[#CBBFB3]">
          Connecting customers with the beauty of handloom.
        </p>
      </section>
    </main>
  );
}
