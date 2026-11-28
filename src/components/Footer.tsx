
import React from "react";
import Link from "next/link";

export default function Footer() {
  const linkStyle =
    "text-sm text-[#E8DDCC] font-normal hover:text-[#E5B869] transition-colors leading-relaxed";

  const headingStyle =
    "text-[#E5B869] text-sm font-bold tracking-[0.12em] uppercase";

  return (
    <footer className="bg-[#2B1F1D] text-[#F7F2E8] pt-8 pb-12 border-t-2 border-[#C5A46D] relative overflow-hidden">

      {/* Background Watermark */}
      {/* <div className="absolute right-0 top-0 w-96 h-96 opacity-5 pointer-events-none">
        <img
          src="/handloom-sketch.jpg"
          alt=""
          className="w-full h-full object-contain"
        />
      </div> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Navigation & Brand Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-10 gap-x-8 lg:gap-x-6 py-12 border-b border-[#433A35]">

          {/* Brand - Left Side */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden bg-white p-1 border-2 border-[#C5A46D] shadow-sm shrink-0">
                <img
                  src="/logo.jpg"
                  alt="HANDLOOM HUB Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              <div className="flex flex-col min-w-0">
                <span className="font-serif text-xl sm:text-3xl font-bold tracking-[0.12em] sm:tracking-[0.14em] text-white uppercase leading-tight">
                  HANDLOOM HUB
                </span>

                <p className="font-serif italic text-sm sm:text-base text-[#E5B869] mt-1">
                  &ldquo;Handloom – A legacy woven with love.&rdquo;
                </p>
              </div>
            </div>

            <p className="text-sm text-[#E8DDCC] font-light leading-relaxed max-w-sm">
              Connecting traditional master weavers societies directly with
              conscious households. Authentic bedsheets, waffle towels, and
              hand-tufted floor furnishings.
            </p>

            <div className="text-xs text-[#E8DDCC]/90 space-y-1 leading-relaxed">
              <p className="font-semibold text-[#E5B869]">
                Operated by Sri Traders
              </p>
              <p>
                No: 84F, Arikkarampalayam, LNS Post, Karur - 639002, Tamil Nadu
              </p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a
                  href="mailto:srivaran92@gmail.com"
                  className="hover:text-[#E5B869] transition-colors"
                >
                  srivaran92@gmail.com
                </a>
                <span>•</span>
                <a
                  href="tel:+919655843693"
                  className="hover:text-[#E5B869] transition-colors"
                >
                  +91 9655843693
                </a>
              </p>
            </div>

            <div className="pt-1">
              <span className="inline-block bg-[#1A1412] text-[#E5B869] border border-[#C5A46D]/40 text-xs px-4 py-2 rounded font-medium">
                Timeless traditional weaves from the heart of Tamil Nadu.
              </span>
            </div>
          </div>

          {/* Main Categories */}
          <div className="lg:col-span-2 lg:col-start-7 space-y-4 min-w-0">
            <h5 className={headingStyle}>
              Main Categories
            </h5>

            <ul className="space-y-3">
              <li>
                <Link href="/products" className={linkStyle}>
                  Collections
                </Link>
              </li>

              <li>
                <Link href="/companies" className={linkStyle}>
                  Suppliers & Weavers Societies
                </Link>
              </li>

              <li>
                <Link href="/our-prides" className={linkStyle}>
                  Our Prides (GI Weaves & Heritage)
                </Link>
              </li>

              <li>
                <Link href="/track-order" className={linkStyle}>
                  Track Your Order
                </Link>
              </li>

              <li>
                <Link href="/about" className={linkStyle}>
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="lg:col-span-2 lg:col-start-9 space-y-4 min-w-0">
            <h5 className={headingStyle}>
              Customer Service
            </h5>

            <ul className="space-y-3">
              <li>
                <Link href="/terms-and-conditions" className={linkStyle}>
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link href="/privacy-policy" className={linkStyle}>
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/shipping-and-payment" className={linkStyle}>
                  Shipping & Payment
                </Link>
              </li>

              <li>
                <Link href="/cancellation-refund" className={linkStyle}>
                  Cancellation & Refund
                </Link>
              </li>

              <li>
                <Link href="/contact" className={linkStyle}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-11 space-y-4 min-w-0">
            <h5 className={headingStyle}>
              Quick Links
            </h5>

            <ul className="space-y-3">
              <li>
                <Link href="/cart" className={linkStyle}>
                  Shopping Cart
                </Link>
              </li>

              <li>
                <Link href="/faq" className={linkStyle}>
                  Frequently Asked Questions
                </Link>
              </li>

              <li>
                <Link href="/track-order" className={linkStyle}>
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex items-center justify-center text-xs text-[#C7B9AE] font-normal text-center">
          <p>
            © {new Date().getFullYear()} HANDLOOM HUB (Sri Traders). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
