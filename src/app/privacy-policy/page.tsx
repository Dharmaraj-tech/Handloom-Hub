
import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Database,
  ShoppingBag,
  CreditCard,
  Truck,
  Lock,
  Eye,
  UserCheck,
  Cookie,
  Clock,
  Mail,
  FileText,
  ChevronRight,
} from "lucide-react";

const sections = [
  { id: "introduction", title: "Introduction", icon: FileText },
  { id: "information", title: "Information We Collect", icon: Database },
  { id: "collection", title: "How We Collect Information", icon: Eye },
  { id: "usage", title: "How We Use Your Information", icon: ShoppingBag },
  { id: "sharing", title: "Sharing of Information", icon: UserCheck },
  { id: "payments", title: "Payment Information", icon: CreditCard },
  { id: "shipping", title: "Shipping and Delivery", icon: Truck },
  { id: "cookies", title: "Cookies and Technical Data", icon: Cookie },
  { id: "security", title: "Data Security", icon: Lock },
  { id: "retention", title: "Data Retention", icon: Clock },
  { id: "rights", title: "Your Privacy Rights", icon: ShieldCheck },
  { id: "children", title: "Children's Privacy", icon: UserCheck },
  { id: "changes", title: "Changes and Contact", icon: Mail },
];

export default function PrivacyPolicyPage() {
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

      {/* Hero Section */}
      <section className="bg-[#2B1F1D] text-white border-b-4 border-[#C5A46D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 sm:pt-24 sm:pb-16">
          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 text-[#E5B869] text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold mb-5">
              <span className="w-8 h-px bg-[#C5A46D]" />
              Customer Information
            </div>

            <h1 className="font-serif text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Privacy Policy
            </h1>

            <p className="mt-5 text-[#E8DDCC] text-base sm:text-lg leading-relaxed max-w-2xl">
              Your privacy matters to us. Learn how Handloom Hub collects,
              uses, stores and protects your personal information when you
              browse our marketplace and purchase products.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-[#C7B9AE]">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E5B869]" />
                Privacy & Data Protection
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

          {/* Table of Contents */}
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

          {/* Policy Content */}
          <article className="lg:col-span-8 space-y-10">

            {/* Introduction Notice */}
            <div className="bg-[#F2EBDD] border-l-4 border-[#C5A46D] rounded-r-xl p-5 sm:p-6">
              <p className="text-sm sm:text-base leading-relaxed text-[#5D493C]">
                This Privacy Policy explains how Handloom Hub handles
                personal information in connection with its website,
                marketplace services, customer orders and support.
                By using our services, you acknowledge this policy.
                Where consent is required by applicable law, we will
                obtain it through an appropriate process.
              </p>
            </div>

            {/* 1. Introduction */}
            <section id="introduction" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                1. Introduction
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Welcome to Handloom Hub, an online marketplace connecting
                  customers with independent handloom producers, weaver
                  societies and partner sellers.
                </p>

                <p>
                  We respect your privacy and are committed to handling
                  your personal information responsibly, transparently
                  and securely.
                </p>

                <p>
                  This policy applies to information collected when you
                  visit our website, browse products, place orders,
                  make payments, track deliveries or contact our
                  customer support team.
                </p>

                <p>
                  This policy should be read together with our Terms
                  & Conditions and other applicable website policies.
                </p>
              </div>
            </section>

            {/* 2. Information Collected */}
            <section id="information" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                2. Information We Collect
              </h2>

              <div className="text-[#66564D] leading-8 space-y-4">

                <p>
                  We collect only the information reasonably necessary
                  to provide and improve our marketplace services.
                  Depending on how you use our website, this may include:
                </p>

                <div className="bg-white border border-[#E8DDCC] rounded-xl p-5">
                  <h3 className="font-semibold text-[#2B1F1D] mb-3">
                    A. Customer Information
                  </h3>

                  <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
                    <li>Customer name.</li>
                    <li>Mobile phone number.</li>
                    <li>Email address, if provided.</li>
                    <li>Delivery address, city, state and postal code.</li>
                    <li>Order details and purchase history.</li>
                    <li>Information shared when contacting customer support.</li>
                  </ul>
                </div>

                <div className="bg-white border border-[#E8DDCC] rounded-xl p-5">
                  <h3 className="font-semibold text-[#2B1F1D] mb-3">
                    B. Order and Transaction Information
                  </h3>

                  <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
                    <li>Order reference and purchased products.</li>
                    <li>Product quantities and order amounts.</li>
                    <li>Payment status and transaction references.</li>
                    <li>Shipment, courier and delivery tracking information.</li>
                    <li>Cancellation, refund and customer service records.</li>
                  </ul>
                </div>

                <div className="bg-white border border-[#E8DDCC] rounded-xl p-5">
                  <h3 className="font-semibold text-[#2B1F1D] mb-3">
                    C. Technical Information
                  </h3>

                  <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
                    <li>Browser and device information.</li>
                    <li>IP address and technical access logs, where collected.</li>
                    <li>Website usage and diagnostic information, where enabled.</li>
                  </ul>
                </div>

                <p>
                  We do not require customers to create an account
                  to place an order. Guest checkout is available.
                </p>

              </div>
            </section>

            {/* 3. Collection Methods */}
            <section id="collection" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                3. How We Collect Information
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  We may collect information through the following methods:
                </p>

                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Checkout forms:</strong> Information you
                    provide when placing an order.
                  </li>

                  <li>
                    <strong>Order tracking:</strong> Information supplied
                    when verifying an order for tracking purposes.
                  </li>

                  <li>
                    <strong>Customer support:</strong> Information you
                    provide through contact forms, email or other
                    communication channels.
                  </li>

                  <li>
                    <strong>Website technology:</strong> Technical
                    information generated when accessing and using
                    our website, where applicable.
                  </li>

                  <li>
                    <strong>Service providers:</strong> Information
                    received through payment, hosting and delivery
                    services when necessary to process your order.
                  </li>
                </ul>
              </div>
            </section>

            {/* 4. Usage */}
            <section id="usage" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                4. How We Use Your Information
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Your personal information may be used for the
                  following purposes:
                </p>

                <ul className="list-disc pl-6 space-y-2">
                  <li>To create and process customer orders.</li>
                  <li>To verify order details and payment status.</li>
                  <li>To arrange product preparation, shipping and delivery.</li>
                  <li>To provide order tracking and customer support.</li>
                  <li>To communicate important order updates.</li>
                  <li>To prevent fraud, misuse and unauthorized activities.</li>
                  <li>To maintain business records and meet legal obligations.</li>
                  <li>To diagnose technical issues and improve website performance.</li>
                </ul>

                <p>
                  We will not use personal information for unrelated
                  purposes without an appropriate lawful basis.
                </p>
              </div>
            </section>

            {/* 5. Sharing */}
            <section id="sharing" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                5. Sharing of Information
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Handloom Hub operates as a multi-vendor marketplace.
                  Certain customer information may need to be shared
                  with trusted service providers and relevant partner
                  sellers to fulfil your order.
                </p>

                <div className="bg-white border border-[#E8DDCC] rounded-xl p-5 space-y-4">

                  <div>
                    <h3 className="font-semibold text-[#2B1F1D]">
                      Partner Weavers and Sellers
                    </h3>
                    <p className="text-sm mt-1">
                      Relevant order and delivery information may be
                      shared with the seller responsible for preparing
                      and fulfilling the purchased products.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#2B1F1D]">
                      Payment Service Providers
                    </h3>
                    <p className="text-sm mt-1">
                      Necessary transaction information may be shared
                      with payment providers to process and verify
                      customer payments.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#2B1F1D]">
                      Courier and Delivery Partners
                    </h3>
                    <p className="text-sm mt-1">
                      Customer name, phone number and delivery address
                      may be shared with delivery partners to arrange
                      shipment and delivery.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#2B1F1D]">
                      Technology and Hosting Providers
                    </h3>
                    <p className="text-sm mt-1">
                      Information may be processed by service providers
                      that support website hosting, database operations,
                      infrastructure and technical security.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#2B1F1D]">
                      Legal and Regulatory Authorities
                    </h3>
                    <p className="text-sm mt-1">
                      Information may be disclosed when required by
                      applicable law, valid legal process or a lawful
                      government request.
                    </p>
                  </div>

                </div>

                <p>
                  We do not sell customers&apos; personal information
                  to third parties for their independent marketing
                  purposes.
                </p>
              </div>
            </section>

            {/* 6. Payments */}
            <section id="payments" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                6. Payment Information
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Online payments on Handloom Hub may be processed
                  through third-party payment service providers,
                  including Cashfree, subject to the payment
                  arrangements enabled for our marketplace.
                </p>

                <p>
                  Payment providers may collect and process payment
                  information in accordance with their own privacy
                  policies and security procedures.
                </p>

                <p>
                  Handloom Hub may receive transaction references,
                  payment status, order amounts and related information
                  necessary to verify and manage customer orders.
                </p>

                <p>
                  Customers should not share OTPs, UPI PINs, card
                  PINs, passwords or other confidential payment
                  credentials with anyone.
                </p>
              </div>
            </section>

            {/* 7. Shipping */}
            <section id="shipping" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                7. Shipping and Delivery
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  To fulfil your order, relevant customer information
                  may be shared with the appropriate partner seller
                  and delivery service provider.
                </p>

                <p>
                  This information may include your name, contact
                  number, delivery address, order reference and
                  shipment details.
                </p>

                <p>
                  Where an order contains products from multiple
                  sellers, the necessary information may be shared
                  with each seller responsible for fulfilling
                  their portion of the order.
                </p>

                <p>
                  Please read our{" "}
                  <Link
                    href="/shipping-and-payment"
                    className="text-[#967039] font-semibold underline underline-offset-4"
                  >
                    Shipping & Payment Policy
                  </Link>{" "}
                  for additional details.
                </p>
              </div>
            </section>

            {/* 8. Cookies */}
            <section id="cookies" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                8. Cookies and Technical Data
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Our website and its supporting technologies may use
                  cookies, session storage or similar technologies
                  where required for website functionality and security.
                </p>

                <p>
                  These technologies may help maintain website
                  functionality, support shopping sessions, protect
                  user interactions and diagnose technical problems.
                </p>

                <p>
                  Your browser may allow you to manage or restrict
                  cookies. However, disabling certain technologies
                  may affect some website features.
                </p>

                <p>
                  Any analytics or additional tracking technologies
                  will be subject to the applicable notice and
                  consent requirements.
                </p>
              </div>
            </section>

            {/* 9. Security */}
            <section id="security" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                9. Data Security
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  We take reasonable technical and organizational
                  measures to protect customer information against
                  unauthorized access, disclosure, alteration,
                  misuse or destruction.
                </p>

                <p>
                  Security measures may include access restrictions,
                  authentication controls, secure communication
                  technologies and appropriate infrastructure
                  safeguards.
                </p>

                <p>
                  Access to customer information is limited to
                  authorized persons and service providers who
                  require it for legitimate operational purposes.
                </p>

                <p>
                  No internet-based system can guarantee absolute
                  security. We continuously seek to maintain
                  appropriate safeguards for the information
                  handled through our services.
                </p>
              </div>
            </section>

            {/* 10. Retention */}
            <section id="retention" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                10. Data Retention
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  We retain personal information only for as long
                  as reasonably necessary to fulfil the purposes
                  for which it was collected, subject to applicable
                  legal and regulatory requirements.
                </p>

                <p>
                  Order details, transaction records, delivery
                  information and customer communications may
                  need to be retained for business operations,
                  dispute resolution, accounting and legal
                  compliance.
                </p>

                <p>
                  When information is no longer required, we will
                  take appropriate steps to delete or securely
                  dispose of it, subject to applicable retention
                  obligations.
                </p>
              </div>
            </section>

            {/* 11. Rights */}
            <section id="rights" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                11. Your Privacy Rights
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Subject to applicable law, you may have rights
                  relating to your personal information, including:
                </p>

                <ul className="list-disc pl-6 space-y-2">
                  <li>Requesting information about how your personal data is processed.</li>
                  <li>Requesting correction or updating of inaccurate personal information.</li>
                  <li>Requesting deletion of personal information where legally permitted.</li>
                  <li>Withdrawing consent where processing is based on consent.</li>
                  <li>Raising concerns or submitting privacy-related complaints.</li>
                </ul>

                <p>
                  Certain information may need to be retained where
                  required by law or for legitimate legal and
                  operational purposes.
                </p>

                <p>
                  To submit a privacy-related request, please contact
                  us through our{" "}
                  <Link
                    href="/contact"
                    className="text-[#967039] font-semibold underline underline-offset-4"
                  >
                    Contact Us
                  </Link>{" "}
                  page. We may request reasonable information to
                  verify your identity before processing a request.
                </p>
              </div>
            </section>

            {/* 12. Children */}
            <section id="children" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                12. Children&apos;s Privacy
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Handloom Hub is intended for customers who are
                  legally capable of making purchases under
                  applicable law.
                </p>

                <p>
                  We do not knowingly seek to collect personal
                  information from children in circumstances
                  where parental consent or other safeguards
                  are legally required.
                </p>

                <p>
                  If you believe that a child&apos;s personal
                  information has been provided to us improperly,
                  please contact us so that we can review
                  the matter and take appropriate action.
                </p>
              </div>
            </section>

            {/* 13. Changes and Contact */}
            <section id="changes" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                13. Changes and Contact
              </h2>

              <div className="text-[#66564D] leading-8 space-y-4">

                <div>
                  <h3 className="font-semibold text-[#2B1F1D] mb-2">
                    Changes to This Policy
                  </h3>

                  <p>
                    We may update this Privacy Policy to reflect
                    changes in our services, technology, business
                    practices or applicable legal requirements.
                    Updated versions will be published on this page.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#2B1F1D] mb-2">
                    Contact and Privacy Complaints
                  </h3>

                  <p>
                    If you have questions about this Privacy Policy,
                    wish to exercise your privacy rights or want
                    to raise a concern about the handling of your
                    information, please contact us.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#2B1F1D] text-[#E5B869] px-5 py-3 rounded-lg font-semibold text-sm hover:bg-[#45332D] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Contact Handloom Hub
                </Link>

              </div>
            </section>

            {/* Important Notice */}
            <div className="bg-white border border-[#E8DDCC] rounded-xl p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-[#B18A4A] shrink-0 mt-1" />

                <div>
                  <h3 className="font-semibold text-[#2B1F1D] mb-2">
                    Your Privacy Matters
                  </h3>

                  <p className="text-sm text-[#66564D] leading-relaxed">
                    We are committed to handling customer information
                    responsibly and using it for legitimate marketplace
                    purposes. Please contact us if you have any
                    questions or concerns about your personal data.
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
