
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  CreditCard,
  Truck,
  Lock,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Package,
  Store,
} from "lucide-react";

export default function CheckoutPage() {
  const { cart, totalAmount, groupedByCompany, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeOrder, setActiveOrder] = useState<any>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Create order using the Supabase multi-vendor checkout API
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) {
      setErrorMessage("Your shopping bag is empty.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    const storageKey = "handloom-checkout-request-id";

let checkoutRequestId = sessionStorage.getItem(storageKey);

if (!checkoutRequestId) {
  checkoutRequestId = crypto.randomUUID();
  sessionStorage.setItem(storageKey, checkoutRequestId);
}

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          checkoutRequestId,
          customer: {
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            address: formData.address.trim(),
            city: formData.city.trim(),
            state: formData.state.trim(),
            pincode: formData.pincode.trim(),
          },
          items: cart.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success || !data.order) {
        setErrorMessage(
          data.message ||
            "Unable to create your order. Please try again."
        );
        return;
      }

      // Save the confirmed order response for the confirmation screen
      setActiveOrder(data.order);

      sessionStorage.removeItem("handloom-checkout-request-id");
      // Clear the shopping cart only after successful order creation
      clearCart();

    } catch (error) {
      console.error("Order creation error:", error);

      setErrorMessage(
        "Network error while creating your order. Please retry."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // ------------------------------------------
  // ORDER CONFIRMATION SCREEN
  // ------------------------------------------

  if (activeOrder) {
    const vendorNames = Array.from(
      new Set(
        (activeOrder.items || []).map(
          (item: any) => item.companyName
        )
      )
    );

    return (
      <div className="min-h-[70vh] bg-[#F7F2E8] px-4 py-16">
        <div className="max-w-2xl mx-auto space-y-6">

          <div className="bg-white border border-[#E5D9C9] rounded-[10px] p-6 sm:p-10 text-center shadow-sm space-y-4">

            <div className="mx-auto w-16 h-16 rounded-full bg-[#EAF3EC] flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-[#254C3A]" />
            </div>

            <h1 className="font-serif text-3xl text-[#332B27]">
              Order Created Successfully!
            </h1>

            <p className="text-sm text-[#665A50]">
              Your order has been recorded with Sri Traders (Handloom Hub) and
              is awaiting payment confirmation.
            </p>

            <div className="bg-[#F7F2E8] rounded-[8px] p-5 space-y-2">
              <p className="text-[10px] uppercase tracking-widest font-bold text-[#665A50]">
                Order Reference
              </p>

              <p className="font-mono text-lg font-bold text-[#722F37] break-all">
                {activeOrder.id}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 text-left">

              <div className="bg-[#FAF7F1] rounded-[8px] p-3 sm:p-4">
                <p className="text-[10px] uppercase tracking-wider text-[#665A50]">
                  Order Total
                </p>
                <p className="font-serif text-lg sm:text-xl font-bold text-[#722F37] mt-1">
                  ₹{Number(activeOrder.totalAmount).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="bg-[#FAF7F1] rounded-[8px] p-3 sm:p-4">
                <p className="text-[10px] uppercase tracking-wider text-[#665A50]">
                  Payment Status
                </p>
                <p className="text-sm font-bold text-amber-700 mt-2">
                  Pending
                </p>
              </div>

              <div className="bg-[#FAF7F1] rounded-[8px] p-3 sm:p-4">
                <p className="text-[10px] uppercase tracking-wider text-[#665A50]">
                  Vendors
                </p>
                <p className="text-lg font-bold text-[#332B27] mt-1">
                  {vendorNames.length}
                </p>
              </div>

              <div className="bg-[#FAF7F1] rounded-[8px] p-3 sm:p-4">
                <p className="text-[10px] uppercase tracking-wider text-[#665A50]">
                  Shipping
                </p>
                <p className="text-sm font-bold text-[#254C3A] mt-2">
                  FREE
                </p>
              </div>

            </div>

            <div className="border-t border-[#E5D9C9] pt-5 text-left space-y-3">

              <h3 className="font-serif font-bold text-[#332B27] flex items-center gap-2">
                <Store className="w-4 h-4 text-[#722F37]" />
                Fulfillment Partners
              </h3>

              {vendorNames.map((name: any, index: number) => (
                <div
                  key={`${name}-${index}`}
                  className="flex items-center gap-3 bg-[#FAF7F1] p-3 rounded-[6px]"
                >
                  <Package className="w-4 h-4 text-[#722F37]" />
                  <span className="text-sm text-[#332B27]">
                    {name}
                  </span>
                </div>
              ))}

            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-[8px] p-4 text-left">
              <p className="text-xs text-amber-900 leading-relaxed">
                <strong>Payment information:</strong> Your order reference has
                been generated in INR (₹) and payment is currently pending.
                Online payment via Cashfree (UPI, Cards, Net Banking) will be
                completed once gateway activation is finalized. For assistance,
                contact Sri Traders at srivaran92@gmail.com or +91 9655843693.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] font-semibold text-xs uppercase tracking-wider transition-all"
            >
              Continue Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>

          </div>

        </div>
      </div>
    );
  }

  // ------------------------------------------
  // EMPTY CART SCREEN
  // ------------------------------------------

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-4 bg-[#F7F2E8]">
        <Package className="w-12 h-12 mx-auto text-[#722F37]" />

        <h2 className="font-serif text-2xl font-bold text-[#332B27]">
          Your Bag is Empty
        </h2>

        <p className="text-xs text-[#665A50]">
          Please add textiles to proceed with checkout.
        </p>

        <Link
          href="/products"
          className="inline-block mt-4 px-6 py-2.5 bg-[#722F37] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  // ------------------------------------------
  // CHECKOUT PAGE
  // ------------------------------------------

  const vendorGroups = Object.entries(groupedByCompany);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 bg-[#F7F2E8]">

      <div>
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#722F37] hover:underline mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Shopping Bag
        </Link>

        <h1 className="font-serif text-3xl font-normal text-[#332B27]">
          Checkout
        </h1>

        <p className="text-xs text-[#665A50] font-light mt-1">
          One checkout for products from all your selected weaving partners.
        </p>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10"
      >

        {/* LEFT: DELIVERY DETAILS */}

        <div className="lg:col-span-7 space-y-6">

          <div className="bg-white p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-5">

            <h3 className="font-serif text-base font-bold text-[#332B27] flex items-center gap-2 border-b border-[#E5D9C9] pb-3">
              <Truck className="w-4 h-4 text-[#722F37]" />
              Delivery Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  autoComplete="name"
                  className="w-full bg-white px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  autoComplete="tel"
                  className="w-full bg-white px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-[#332B27]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  autoComplete="email"
                  className="w-full bg-white px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-[#332B27]">
                  Street Address & Landmark *
                </label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  autoComplete="street-address"
                  className="w-full bg-white px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">
                  City / District *
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                  autoComplete="address-level2"
                  className="w-full bg-white px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleInputChange}
                  autoComplete="address-level1"
                  className="w-full bg-white px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">
                  Postal PIN Code *
                </label>
                <input
                  type="text"
                  name="pincode"
                  required
                  value={formData.pincode}
                  onChange={handleInputChange}
                  autoComplete="postal-code"
                  maxLength={10}
                  className="w-full bg-white px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none font-mono"
                />
              </div>

            </div>
          </div>

          {/* PAYMENT NOTICE */}

          <div className="bg-[#FAF7F1] p-5 rounded-[8px] border border-[#E5D9C9] space-y-2">

            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#722F37]" />

              <h4 className="font-serif text-sm font-bold text-[#332B27]">
                Online Payment (Cashfree)
              </h4>
            </div>

            <p className="text-xs text-[#665A50] font-light leading-relaxed">
              Your order is recorded in INR (₹) with all delivery and vendor
              details. Secure online payment (UPI, Debit/Credit Cards, Net
              Banking) will be processed via Cashfree upon gateway activation.
            </p>

          </div>

        </div>

        {/* RIGHT: ORDER SUMMARY */}

        <div className="lg:col-span-5 space-y-6">

          <div className="bg-white p-6 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-5">

            <h3 className="font-serif text-sm font-bold text-[#1A1412] border-b border-[#E5D9C9] pb-3 uppercase tracking-wider">
              Order Summary
            </h3>

            {/* ALL VENDORS */}

            <div className="space-y-4">

              {vendorGroups.map(([companyId, group]: [string, any]) => (
                <div
                  key={companyId}
                  className="p-3.5 bg-[#F7F2E8] rounded-[6px] border border-[#E5D9C9] space-y-2"
                >

                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-[#722F37]" />

                    <p className="font-serif text-sm font-bold text-[#1A1412]">
                      {group.companyName}
                    </p>
                  </div>

                  <p className="text-[10px] uppercase tracking-wider text-[#665A50]">
                    {group.items?.length || 0} product(s)
                  </p>

                </div>
              ))}

            </div>

            {/* CART ITEMS */}

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">

              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 text-xs items-center"
                >

                  <div className="w-12 h-14 rounded-[4px] overflow-hidden bg-[#F7F2E8] shrink-0 border border-[#E5D9C9]">

                    <img
                      src={item.product.images?.[0] || ""}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                    />

                  </div>

                  <div className="flex-1 min-w-0">

                    <p className="font-semibold text-[#332B27] truncate">
                      {item.product.title}
                    </p>

                    <p className="text-[#665A50] font-light">
                      Qty: {item.quantity}
                    </p>

                    <p className="text-[10px] text-[#665A50]">
                      {item.product.companyName}
                    </p>

                  </div>

                  <span className="font-bold text-[#332B27] shrink-0">
                    ₹{(
                      item.product.price * item.quantity
                    ).toLocaleString("en-IN")}
                  </span>

                </div>
              ))}

            </div>

            {/* AMOUNT SUMMARY */}

            <div className="border-t border-[#E5D9C9] pt-3 space-y-2 text-xs">

              <div className="flex justify-between text-[#665A50]">
                <span>Subtotal:</span>

                <span className="font-semibold text-[#332B27]">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between text-[#665A50]">
                <span>Shipping:</span>

                <span className="font-semibold text-[#254C3A]">
                  FREE
                </span>
              </div>

              <div className="border-t border-[#E5D9C9] pt-2 flex justify-between items-baseline">

                <span className="text-xs uppercase tracking-wider font-bold text-[#332B27]">
                  Total Payable:
                </span>

                <span className="font-serif text-2xl font-bold text-[#722F37]">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>

              </div>

            </div>

            {/* ERROR MESSAGE */}

            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-[6px] flex items-center gap-2">

                <AlertCircle className="w-4 h-4 shrink-0" />

                <span>{errorMessage}</span>

              </div>
            )}

            {/* PLACE ORDER BUTTON */}

            <button
              type="submit"
              disabled={isSubmitting || cart.length === 0}
              className="w-full py-3.5 px-4 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] font-semibold text-xs uppercase tracking-[0.14em] shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >

              {isSubmitting ? (
                <span>Creating Your Order...</span>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-[#C5A46D]" />

                  <span>Create Order</span>
                </>
              )}

            </button>

            <p className="text-[10px] text-center text-[#665A50]">
              Free shipping on all orders.
            </p>

          </div>

        </div>

      </form>

    </div>
  );
}
