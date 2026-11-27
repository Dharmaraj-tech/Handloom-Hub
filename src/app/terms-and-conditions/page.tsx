
import React from "react";
import Link from "next/link";
import {
  FileText,
  ShoppingBag,
  CreditCard,
  Truck,
  ShieldCheck,
  Store,
  Scale,
  Mail,
  ChevronRight,
} from "lucide-react";

const sections = [
  { id: "introduction", title: "Introduction", icon: FileText },
  { id: "marketplace", title: "Our Marketplace", icon: Store },
  { id: "eligibility", title: "Eligibility", icon: ShieldCheck },
  { id: "products", title: "Products and Information", icon: ShoppingBag },
  { id: "orders", title: "Orders and Acceptance", icon: FileText },
  { id: "pricing", title: "Pricing and Payments", icon: CreditCard },
  { id: "shipping", title: "Shipping and Delivery", icon: Truck },
  { id: "cancellations", title: "Cancellations and Refunds", icon: Scale },
  { id: "responsibilities", title: "Customer Responsibilities", icon: ShieldCheck },
  { id: "liability", title: "Limitation of Liability", icon: Scale },
  { id: "privacy", title: "Privacy and Personal Information", icon: ShieldCheck },
  { id: "changes", title: "Changes to These Terms", icon: FileText },
  { id: "contact", title: "Contact Us", icon: Mail },
];

export default function TermsAndConditionsPage() {
  const tocNav = (
    <nav className="space-y-1">
      {sections.map((section) => {
        const Icon = section.icon;

        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#66564D] hover:bg-[#FAF3E5] hover:text-[#8A642E] transition-colors"
          >
            <Icon className="w-4 h-4 shrink-0 text-[#B18A4A]" />
            <span>{section.title}</span>
            <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-50" />
          </a>
        );
      })}
    </nav>
  );

  return (
    <main className="min-h-screen bg-[#FAF7F0] text-[#2B1F1D]">

      {/* Hero */}
      <section className="bg-[#2B1F1D] text-white border-b-4 border-[#C5A46D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 sm:pt-24 sm:pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#E5B869] text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold mb-5">
              <span className="w-8 h-px bg-[#C5A46D]" />
              Customer Information
            </div>

            <h1 className="font-serif text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Terms & Conditions
            </h1>

            <p className="mt-5 text-[#E8DDCC] text-base sm:text-lg leading-relaxed max-w-2xl">
              Please read these terms carefully before using Handloom Hub.
              They explain the conditions that apply when you browse our
              marketplace and purchase products from our partner sellers.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-[#C7B9AE]">
              <span className="inline-flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#E5B869]" />
                Website Terms
              </span>
              <span>•</span>
              <span>Handloom Hub</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Contents Navigation */}
          <aside className="lg:col-span-4">
            <details className="group lg:hidden bg-white border border-[#E8DDCC] rounded-2xl p-4 sm:p-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-lg font-bold text-[#2B1F1D]">
                <span>On This Page</span>
                <ChevronRight className="w-4 h-4 text-[#B18A4A] transition-transform group-open:rotate-90" />
              </summary>
              <div className="mt-3 border-t border-[#E8DDCC] pt-3">
                {tocNav}
              </div>
            </details>

            <div className="hidden lg:block lg:sticky lg:top-28 bg-white border border-[#E8DDCC] rounded-2xl p-6 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-[#2B1F1D] mb-5">
                On This Page
              </h2>
              {tocNav}
            </div>
          </aside>

          {/* Terms Content */}
          <article className="lg:col-span-8 space-y-10">

            <div className="bg-[#F2EBDD] border-l-4 border-[#C5A46D] rounded-r-xl p-5 sm:p-6">
              <p className="text-sm sm:text-base leading-relaxed text-[#5D493C]">
                By accessing or using Handloom Hub, you agree to these
                Terms & Conditions. If you do not agree with these terms,
                please do not use the website or place an order.
              </p>
            </div>

            <section id="introduction" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                1. Introduction
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Welcome to Handloom Hub, an online marketplace that
                  connects customers with independent handloom producers,
                  weaver societies and partner sellers.
                </p>
                <p>
                  These Terms & Conditions govern your access to and use
                  of our website, including browsing products, placing
                  orders, making payments and using our customer services.
                </p>
                <p>
                  References to &quot;Handloom Hub&quot;, &quot;we&quot;,
                  &quot;our&quot; or &quot;us&quot; refer to the
                  marketplace platform. References to &quot;you&quot; or
                  &quot;customer&quot; refer to anyone accessing or using
                  the website.
                </p>
              </div>
            </section>

            <section id="marketplace" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                2. Our Marketplace
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Handloom Hub provides an online platform through which
                  customers can discover and purchase products offered by
                  participating weaver societies and independent sellers.
                </p>
                <p>
                  Products may be supplied, packed and dispatched by
                  individual partner sellers. An order containing products
                  from multiple sellers may be fulfilled through separate
                  shipments.
                </p>
                <p>
                  Product availability, preparation, packaging and
                  fulfilment may depend on the relevant seller and the
                  availability of stock.
                </p>
                <p>
                  Handloom Hub facilitates the marketplace experience.
                  The specific responsibilities of the platform and
                  individual sellers will be communicated through the
                  relevant product, order and policy information.
                </p>
              </div>
            </section>

            <section id="eligibility" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                3. Eligibility
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  You must be legally capable of entering into a binding
                  contract under applicable law to place an order through
                  Handloom Hub.
                </p>
                <p>
                  If you are under the age required to enter into a
                  contract, you must use the website with the involvement
                  and permission of a parent or legal guardian.
                </p>
                <p>
                  Customers may browse products and place orders using
                  guest checkout. Creating a customer account is not
                  currently required to purchase products.
                </p>
              </div>
            </section>

            <section id="products" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                4. Products and Information
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  We make reasonable efforts to display accurate product
                  descriptions, photographs, prices, sizes, materials,
                  colours and other relevant details.
                </p>
                <p>
                  Actual product appearance may vary slightly due to
                  photography, lighting, screen settings, traditional
                  weaving processes and natural material characteristics.
                </p>
                <p>
                  Product descriptions and images are provided to help
                  customers make informed purchasing decisions. Please
                  review the available product information before placing
                  an order.
                </p>
                <p>
                  Product availability and prices may change without
                  prior notice. Such changes will not override applicable
                  customer rights relating to an already accepted order.
                </p>
              </div>
            </section>

            <section id="orders" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                5. Orders and Acceptance
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  When placing an order, you must provide accurate and
                  complete contact and delivery information, including
                  your name, mobile number and delivery address.
                </p>
                <p>
                  After submitting an order, you may receive an order
                  reference for tracking and customer support purposes.
                </p>
                <p>
                  Submission of an order does not by itself confirm
                  successful payment. An order requiring online payment
                  remains subject to payment confirmation.
                </p>
                <p>
                  We reserve the right to review, decline or cancel an
                  order where there is a genuine issue involving stock
                  availability, pricing errors, suspected fraudulent
                  activity or other valid operational or legal reasons.
                  Any payment received for an order that is cancelled
                  will be handled in accordance with applicable law and
                  our Cancellation & Refund Policy.
                </p>
              </div>
            </section>

            <section id="pricing" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                6. Pricing and Payments
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Product prices displayed on Handloom Hub are shown in
                  Indian Rupees (INR), unless otherwise stated.
                </p>
                <p>
                  The amount payable will be displayed during checkout
                  before you submit your order. Applicable charges, if
                  any, will be shown before payment.
                </p>
                <p>
                  Payments may be processed through third-party payment
                  service providers. When using such services, customers
                  may also be subject to the provider&apos;s applicable
                  terms and conditions.
                </p>
                <p>
                  Payment confirmation is based on verification through
                  the payment provider and our payment systems. A
                  browser redirect or screenshot alone does not establish
                  that a payment has been successfully completed.
                </p>
                <p>
                  Customers should not share their OTP, PIN, passwords
                  or other confidential payment credentials with anyone,
                  including individuals claiming to represent Handloom Hub.
                </p>
              </div>
            </section>

            <section id="shipping" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                7. Shipping and Delivery
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Orders will be prepared and dispatched according to
                  product availability and the fulfilment arrangements
                  of the relevant partner seller.
                </p>
                <p>
                  Products from different sellers may be dispatched
                  separately and may arrive at different times, even
                  when purchased in a single order.
                </p>
                <p>
                  Delivery estimates are indicative and may be affected
                  by courier operations, weather, transport disruptions,
                  public holidays or other circumstances beyond
                  reasonable control.
                </p>
                <p>
                  Customers are responsible for providing an accurate
                  delivery address and a reachable contact number.
                  Tracking information will be provided where available.
                </p>
                <p>
                  For more information, please read our{" "}
                  <Link
                    href="/shipping-and-payment"
                    className="text-[#967039] font-semibold underline underline-offset-4"
                  >
                    Shipping & Payment Policy
                  </Link>.
                </p>
              </div>
            </section>

            <section id="cancellations" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                8. Cancellations and Refunds
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Requests for order cancellation, returns and refunds
                  will be handled according to our Cancellation &
                  Refund Policy and applicable consumer protection laws.
                </p>
                <p>
                  Eligibility may depend on the order status, whether
                  the product has been prepared or dispatched, the
                  nature of the product and the reason for the request.
                </p>
                <p>
                  Where a refund is approved, the process and expected
                  timeline will be communicated to the customer.
                </p>
                <p>
                  Please review our{" "}
                  <Link
                    href="/cancellation-refund"
                    className="text-[#967039] font-semibold underline underline-offset-4"
                  >
                    Cancellation & Refund Policy
                  </Link>{" "}
                  before placing an order.
                </p>
              </div>
            </section>

            <section id="responsibilities" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                9. Customer Responsibilities
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  By using Handloom Hub, you agree to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide truthful and accurate information when placing an order.</li>
                  <li>Use the website only for lawful purposes.</li>
                  <li>Not attempt to disrupt, damage or gain unauthorized access to the website or its systems.</li>
                  <li>Not use the website to submit fraudulent orders or engage in payment abuse.</li>
                  <li>Respect the intellectual property rights of Handloom Hub and its partner sellers.</li>
                  <li>Keep your order reference and payment information secure.</li>
                </ul>
              </div>
            </section>

            <section id="liability" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                10. Limitation of Liability
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  We aim to provide a reliable and accessible marketplace.
                  However, uninterrupted website availability and
                  error-free operation cannot be guaranteed.
                </p>
                <p>
                  To the extent permitted by applicable law, Handloom Hub
                  shall not be responsible for indirect or consequential
                  losses arising from circumstances beyond its reasonable
                  control.
                </p>
                <p>
                  Nothing in these terms excludes or limits any
                  consumer rights, statutory warranties or liabilities
                  that cannot legally be excluded or limited under
                  applicable law.
                </p>
              </div>
            </section>

            <section id="privacy" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                11. Privacy and Personal Information
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  We collect and process customer information as
                  necessary to operate the marketplace, process orders,
                  arrange deliveries, provide customer support and
                  meet applicable legal obligations.
                </p>
                <p>
                  Customer information will be handled in accordance
                  with our{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-[#967039] font-semibold underline underline-offset-4"
                  >
                    Privacy Policy
                  </Link>.
                </p>
              </div>
            </section>

            <section id="changes" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                12. Changes to These Terms
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  We may update these Terms & Conditions from time to
                  time to reflect changes in our marketplace, services,
                  operations or applicable legal requirements.
                </p>
                <p>
                  Updated terms will be published on this page with
                  their revised effective date. Customers should
                  periodically review this page for updates.
                </p>
                <p>
                  Changes will not remove rights that customers have
                  already acquired under applicable law.
                </p>
              </div>
            </section>

            <section id="contact" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                13. Contact Us
              </h2>
              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  If you have questions, concerns or requests relating
                  to these Terms & Conditions or an order placed through
                  Handloom Hub, please contact our customer support team.
                </p>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#2B1F1D] text-[#E5B869] px-5 py-3 rounded-lg font-semibold text-sm hover:bg-[#45332D] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Visit Contact Us
                </Link>
              </div>
            </section>

            {/* Legal Notice */}
            <div className="bg-white border border-[#E8DDCC] rounded-xl p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-[#B18A4A] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#2B1F1D] mb-2">
                    Important Information
                  </h3>
                  <p className="text-sm text-[#66564D] leading-relaxed">
                    These terms should be read together with our
                    Privacy Policy, Shipping & Payment Policy and
                    Cancellation & Refund Policy. Nothing in these
                    documents is intended to override rights available
                    to customers under applicable law.
                  </p>
                </div>
              </div>
            </div>

          </article>
        </div>
      </div>

      {/* Bottom Heritage Banner */}
      {/* <section className="bg-[#2B1F1D] border-t-2 border-[#C5A46D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="font-serif italic text-[#E5B869] text-lg">
            &ldquo;Handloom – A legacy woven with love.&rdquo;
          </p>
          <p className="text-xs text-[#C7B9AE] mt-2 tracking-wide">
            HANDLOOM HUB
          </p>
        </div>
      </section> */}

    </main>
  );
}
