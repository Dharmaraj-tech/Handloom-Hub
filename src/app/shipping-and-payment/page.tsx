
import React from "react";
import Link from "next/link";
import {
  Truck,
  CreditCard,
  Package,
  MapPin,
  Clock,
  ShieldCheck,
  Store,
  ShoppingBag,
  RefreshCcw,
  AlertCircle,
  Mail,
  FileText,
  ChevronRight,
} from "lucide-react";

const sections = [
  { id: "overview", title: "Overview", icon: FileText },
  { id: "shipping", title: "Shipping Policy", icon: Truck },
  { id: "processing", title: "Order Processing", icon: Package },
  { id: "delivery", title: "Delivery Information", icon: MapPin },
  { id: "multiple", title: "Multiple Vendor Orders", icon: Store },
  { id: "charges", title: "Shipping Charges", icon: CreditCard },
  { id: "payment", title: "Payment Methods", icon: CreditCard },
  { id: "confirmation", title: "Payment Confirmation", icon: ShieldCheck },
  { id: "failed", title: "Failed and Pending Payments", icon: AlertCircle },
  { id: "tracking", title: "Order Tracking", icon: ShoppingBag },
  { id: "issues", title: "Delivery Issues", icon: AlertCircle },
  { id: "contact", title: "Contact Us", icon: Mail },
];

export default function ShippingAndPaymentPage() {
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
              Shipping & Payment
            </h1>

            <p className="mt-5 text-[#E8DDCC] text-base sm:text-lg leading-relaxed max-w-2xl">
              Everything you need to know about order processing,
              shipping, delivery and secure payments when shopping
              through Handloom Hub.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-[#C7B9AE]">
              <span className="inline-flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#E5B869]" />
                Shipping Information
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#E5B869]" />
                Payment Information
              </span>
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
                Handloom Hub currently offers free shipping on eligible
                orders. Since our marketplace works with multiple
                independent weaver societies and sellers, products
                purchased together may be dispatched separately.
                Please review the information below before placing
                your order.
              </p>
            </div>

            {/* 1. Overview */}
            <section id="overview" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                1. Overview
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Handloom Hub is a multi-vendor online marketplace
                  connecting customers with traditional handloom
                  producers, weaver societies and participating sellers.
                </p>

                <p>
                  Customers can browse products, add items from
                  different sellers to a single cart and place an
                  order through our guest checkout facility.
                </p>

                <p>
                  Order processing, product preparation and dispatch
                  may be handled by the respective partner sellers.
                  Consequently, a single customer order may result
                  in multiple shipments.
                </p>
              </div>
            </section>

            {/* 2. Shipping Policy */}
            <section id="shipping" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                2. Shipping Policy
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Handloom Hub aims to provide a convenient and
                  reliable delivery experience for customers
                  purchasing traditional handloom products.
                </p>

                <p>
                  Shipping arrangements are coordinated with the
                  relevant partner sellers and delivery service
                  providers.
                </p>

                <p>
                  Orders will be processed based on product
                  availability, successful payment confirmation
                  and the fulfilment arrangements of the
                  responsible seller.
                </p>

                <p>
                  Shipping availability and applicable delivery
                  information will be displayed during checkout
                  wherever available.
                </p>
              </div>
            </section>

            {/* 3. Order Processing */}
            <section id="processing" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                3. Order Processing
              </h2>

              <div className="text-[#66564D] leading-8 space-y-4">

                <p>
                  After an order is placed and the required payment
                  is successfully confirmed, the relevant order
                  details are made available for fulfilment.
                </p>

                <div className="bg-white border border-[#E8DDCC] rounded-xl p-5">
                  <h3 className="font-semibold text-[#2B1F1D] mb-4">
                    Order fulfilment process
                  </h3>

                  <div className="space-y-4">

                    <div className="flex gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#F2EBDD] flex items-center justify-center shrink-0">
                        <ShoppingBag className="w-4 h-4 text-[#967039]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#2B1F1D]">
                          Order Placement
                        </h4>
                        <p className="text-sm mt-1">
                          Customer submits the order through
                          the website.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#F2EBDD] flex items-center justify-center shrink-0">
                        <CreditCard className="w-4 h-4 text-[#967039]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#2B1F1D]">
                          Payment Confirmation
                        </h4>
                        <p className="text-sm mt-1">
                          Payment status is verified through
                          the payment provider.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#F2EBDD] flex items-center justify-center shrink-0">
                        <Package className="w-4 h-4 text-[#967039]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#2B1F1D]">
                          Seller Preparation
                        </h4>
                        <p className="text-sm mt-1">
                          The relevant partner seller prepares
                          the purchased products.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#F2EBDD] flex items-center justify-center shrink-0">
                        <Truck className="w-4 h-4 text-[#967039]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#2B1F1D]">
                          Dispatch and Delivery
                        </h4>
                        <p className="text-sm mt-1">
                          The shipment is handed over to the
                          delivery service provider.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                <p>
                  Processing and dispatch timelines may vary
                  depending on product availability, seller
                  operations and other circumstances.
                </p>
              </div>
            </section>

            {/* 4. Delivery Information */}
            <section id="delivery" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                4. Delivery Information
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Customers must provide complete and accurate
                  delivery information while placing an order.
                </p>

                <p>
                  This includes:
                </p>

                <ul className="list-disc pl-6 space-y-2">
                  <li>Customer name.</li>
                  <li>Valid mobile number.</li>
                  <li>Complete delivery address.</li>
                  <li>City and state.</li>
                  <li>Correct postal PIN code.</li>
                </ul>

                <p>
                  Delivery estimates, where available, are indicative
                  and may be affected by courier operations,
                  weather conditions, transport disruptions,
                  public holidays or other circumstances.
                </p>

                <p>
                  Customers should ensure that someone is available
                  to receive the shipment at the provided address
                  when delivery is attempted.
                </p>
              </div>
            </section>

            {/* 5. Multiple Vendor Orders */}
            <section id="multiple" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                5. Orders from Multiple Sellers
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Handloom Hub allows customers to purchase products
                  from multiple partner sellers in a single checkout.
                </p>

                <p>
                  Each seller is responsible for preparing and
                  fulfilling the products assigned to them.
                </p>

                <div className="bg-white border border-[#E8DDCC] rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <Store className="w-6 h-6 text-[#B18A4A] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-[#2B1F1D] mb-2">
                        Separate Shipments
                      </h3>
                      <p className="text-sm leading-relaxed">
                        If your cart contains products from two or
                        more sellers, those products may be shipped
                        in separate packages. Each shipment may
                        have its own tracking details and delivery
                        progress.
                      </p>
                    </div>
                  </div>
                </div>

                <p>
                  Therefore, receiving one package does not
                  necessarily mean that every item in the
                  overall order has been delivered.
                </p>
              </div>
            </section>

            {/* 6. Shipping Charges */}
            <section id="charges" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                6. Shipping Charges
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">

                <div className="bg-[#F2EBDD] border border-[#E5D6B9] rounded-xl p-5">
                  <p className="text-xs uppercase tracking-widest text-[#967039] font-bold">
                    Current Shipping Policy
                  </p>

                  <h3 className="font-serif text-3xl font-bold text-[#2B1F1D] mt-2">
                    Free Shipping
                  </h3>

                  <p className="text-sm text-[#66564D] mt-2">
                    Handloom Hub currently offers free shipping.
                    No separate shipping charge is added under
                    the current shipping arrangement.
                  </p>
                </div>

                <p>
                  The order summary displayed during checkout
                  will show the total amount payable before
                  the customer confirms the order.
                </p>

                <p>
                  If our shipping arrangements change in the
                  future, any applicable shipping charges
                  will be communicated before an order is placed.
                </p>
              </div>
            </section>

            {/* 7. Payment Methods */}
            <section id="payment" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                7. Payment Methods
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Handloom Hub is preparing to support online
                  payments through an authorized payment
                  service provider.
                </p>

                <p>
                  Once payment gateway integration is enabled,
                  the payment methods available to customers
                  will be displayed on the checkout or payment
                  screen.
                </p>

                <p>
                  Depending on the payment provider and
                  enabled configuration, available methods
                  may include:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  {[
                    "UPI",
                    "Debit Cards",
                    "Credit Cards",
                    "Net Banking",
                    "Other supported payment methods",
                  ].map((method) => (
                    <div
                      key={method}
                      className="bg-white border border-[#E8DDCC] rounded-lg p-4 flex items-center gap-3"
                    >
                      <CreditCard className="w-5 h-5 text-[#B18A4A] shrink-0" />
                      <span className="text-sm font-medium text-[#5D493C]">
                        {method}
                      </span>
                    </div>
                  ))}

                </div>

                <p>
                  Actual payment options depend on the payment
                  provider's availability and the configuration
                  enabled for Handloom Hub.
                </p>

                <p>
                  Customers should complete payments only
                  through the official payment interface
                  provided during checkout.
                </p>
              </div>
            </section>

            {/* 8. Payment Confirmation */}
            <section id="confirmation" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                8. Payment Confirmation
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  After a customer completes payment, the
                  transaction must be successfully verified
                  by our payment processing system.
                </p>

                <p>
                  An order will be treated as paid only after
                  the payment status is confirmed through
                  the authorized payment provider and
                  our server-side verification process.
                </p>

                <p>
                  Customers may receive an order confirmation
                  or payment status update after successful
                  verification.
                </p>

                <p>
                  A browser redirect, screenshot or payment
                  initiation message alone does not constitute
                  confirmation of successful payment.
                </p>
              </div>
            </section>

            {/* 9. Failed Payments */}
            <section id="failed" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                9. Failed and Pending Payments
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  A payment may sometimes remain pending or
                  fail because of bank processing delays,
                  connectivity problems, payment provider
                  issues or other technical circumstances.
                </p>

                <p>
                  If your payment status is pending, please
                  check the order status before attempting
                  another payment.
                </p>

                <p>
                  If an amount has been debited but the
                  order still shows an unsuccessful or
                  pending payment status, please contact
                  our support team with your order reference
                  and available transaction details.
                </p>

                <p>
                  We will review the transaction with the
                  payment provider and take appropriate
                  action according to the verified payment
                  status.
                </p>

                <p>
                  Any confirmed refund will be handled
                  according to our Cancellation & Refund Policy
                  and applicable payment provider procedures.
                </p>
              </div>
            </section>

            {/* 10. Tracking */}
            <section id="tracking" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                10. Order Tracking
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  Customers can use the order tracking facility
                  available on Handloom Hub to check the
                  progress of their purchases.
                </p>

                <p>
                  Tracking may require the order reference
                  and the mobile number associated with
                  the order for verification.
                </p>

                <p>
                  Where shipment information is available,
                  customers may see details such as:
                </p>

                <ul className="list-disc pl-6 space-y-2">
                  <li>Order processing status.</li>
                  <li>Seller preparation status.</li>
                  <li>Shipment dispatch information.</li>
                  <li>Courier and tracking reference, where available.</li>
                  <li>Delivery progress and completion status.</li>
                </ul>

                <Link
                  href="/track-order"
                  className="inline-flex items-center gap-2 bg-[#2B1F1D] text-[#E5B869] px-5 py-3 rounded-lg font-semibold text-sm hover:bg-[#45332D] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Track Your Order
                </Link>
              </div>
            </section>

            {/* 11. Delivery Issues */}
            <section id="issues" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                11. Delivery Issues
              </h2>

              <div className="text-[#66564D] leading-8 space-y-3">
                <p>
                  If you experience a delivery-related issue,
                  please contact our support team with your
                  order reference and relevant details.
                </p>

                <p>Examples include:</p>

                <ul className="list-disc pl-6 space-y-2">
                  <li>Unexpected delivery delays.</li>
                  <li>Tracking information not updating.</li>
                  <li>Package marked delivered but not received.</li>
                  <li>Missing products from a multi-vendor order.</li>
                  <li>Damaged or incorrect products received.</li>
                </ul>

                <p>
                  We will review the available order and
                  shipment information and coordinate with
                  the relevant seller or delivery partner
                  where necessary.
                </p>

                <p>
                  Requests involving returns, cancellations
                  or refunds will be handled according to
                  our applicable policies.
                </p>
              </div>
            </section>

            {/* 12. Contact */}
            <section id="contact" className="scroll-mt-32">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                12. Contact Us
              </h2>

              <div className="text-[#66564D] leading-8 space-y-4">
                <p>
                  If you have questions about shipping,
                  payment confirmation, order processing
                  or delivery, please contact Handloom Hub
                  through our customer support page.
                </p>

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
                    Important Information
                  </h3>

                  <p className="text-sm text-[#66564D] leading-relaxed">
                    This policy should be read together with
                    our Terms & Conditions, Privacy Policy
                    and Cancellation & Refund Policy.
                    Nothing in this policy is intended to
                    limit rights available to customers
                    under applicable law.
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
