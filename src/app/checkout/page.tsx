"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import UpiPaymentModal from "@/components/UpiPaymentModal";
import {
  CreditCard,
  ShieldCheck,
  Truck,
  Building2,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, totalAmount, groupedByCompany, clearCart } = useCart();

  // Shipping Form State
  const [formData, setFormData] = useState({
    name: "Meera Krishnan",
    email: "meera.krishnan@example.com",
    phone: "+91 98401 92834",
    address: "Flat 302, Palm Grove Apartments, 14th Main Road, Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560038",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // UPI Modal State
  const [isUpiModalOpen, setIsUpiModalOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<any>(null);

  if (cart.length === 0 && !activeOrder) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-gray-900">Your Bag is Empty</h2>
        <p className="text-sm text-gray-500">Please add handloom products to proceed with checkout.</p>
        <Link
          href="/products"
          className="inline-block mt-4 px-6 py-2.5 bg-handloom-700 text-white rounded-xl text-sm font-semibold"
        >
          Explore Handlooms
        </Link>
      </div>
    );
  }

  const companyKeys = Object.keys(groupedByCompany);
  // Default to first company group
  const primaryCompanyId = companyKeys[0];
  const primaryGroup = groupedByCompany[primaryCompanyId];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Create order for the primary society or multi-company
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId: primaryCompanyId,
          customer: formData,
          items: cart.map((item) => ({
            productId: item.product.id,
            title: item.product.title,
            image: item.product.images[0],
            price: item.product.price,
            quantity: item.quantity,
            companyId: item.product.companyId,
            companyName: item.product.companyName,
            companyUpiId: item.product.companyUpiId,
            companyBankName: item.product.companyBankName,
          })),
        }),
      });

      const data = await res.json();

      if (data.success && data.order) {
        setActiveOrder(data.order);
        setIsUpiModalOpen(true);
        clearCart();
      } else {
        setErrorMessage(data.message || "Failed to create order. Please check details.");
      }
    } catch (err) {
      console.error("Order creation error:", err);
      setErrorMessage("Network error while initiating payment. Please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div>
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-handloom-800 hover:text-handloom-950 mb-3"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Handloom Bag
        </Link>
        <h1 className="font-serif text-3xl font-bold text-handloom-950">
          Checkout & Direct UPI Routing
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Provide your delivery address. Payment routes directly to the artisan cooperative’s bank account.
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Form: Delivery Information (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-handloom-200 shadow-sm space-y-5">
            <h3 className="font-serif text-lg font-bold text-handloom-950 flex items-center gap-2 border-b border-handloom-100 pb-3">
              <Truck className="w-5 h-5 text-handloom-700" />
              <span>Customer & Consignment Delivery Address</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-handloom-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Phone Number (For Tracking Updates) *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-handloom-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700">Email Address (For Invoice & Receipt) *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-handloom-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700">Street Address & Landmark *</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-handloom-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">City / District *</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-handloom-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">State *</label>
                <input
                  type="text"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-handloom-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Postal PIN Code *</label>
                <input
                  type="text"
                  name="pincode"
                  required
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-handloom-500 focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Notice */}
          <div className="bg-[#faf6f0] p-6 rounded-2xl border border-handloom-300 space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-goldenZari-500 text-handloom-950 rounded-lg">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-handloom-950">
                  Payment Mode: Direct UPI (Unified Payments Interface)
                </h4>
                <p className="text-xs text-gray-600">
                  Google Pay, PhonePe, Paytm, BHIM, CRED, or Any Indian Bank UPI
                </p>
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-handloom-200 text-xs text-gray-700 leading-relaxed">
              When you click <strong>"Proceed to Pay via UPI"</strong>, a dynamic QR code will be generated with the verified UPI ID of <strong>{primaryGroup?.companyName}</strong>. You can scan it on desktop or tap to open directly on your mobile UPI app.
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Trigger (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-handloom-200 shadow-sm space-y-5">
            <h3 className="font-serif text-base font-bold text-handloom-950 border-b border-handloom-100 pb-3">
              Shipment & Beneficiary Summary
            </h3>

            {/* Recipient Artisan details */}
            {primaryGroup && (
              <div className="p-4 bg-[#fdf8f4] rounded-xl border border-handloom-200 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-handloom-800 uppercase flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" /> Beneficiary Company
                  </span>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                    Direct Bank Settlement
                  </span>
                </div>
                <p className="font-serif text-sm font-bold text-gray-900">{primaryGroup.companyName}</p>
                <p className="text-gray-600">Bank: {primaryGroup.companyBankName}</p>
                <p className="font-mono font-semibold text-handloom-900">UPI: {primaryGroup.companyUpiId}</p>
              </div>
            )}

            {/* Items summary */}
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-3 text-xs items-center">
                  <div className="w-12 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{item.product.title}</p>
                    <p className="text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-gray-900">
                    ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            {/* Amounts */}
            <div className="border-t border-gray-100 pt-3 space-y-2 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal:</span>
                <span className="font-semibold text-gray-900">₹{totalAmount.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Postal / Courier Delivery:</span>
                <span className="font-semibold text-emerald-700">FREE</span>
              </div>
              <div className="border-t border-gray-100 pt-2 flex justify-between items-baseline">
                <span className="text-sm font-bold text-gray-900">Total to Pay Weavers:</span>
                <span className="font-serif text-2xl font-bold text-handloom-950">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-4 bg-gradient-to-r from-handloom-800 to-handloom-900 hover:from-handloom-900 hover:to-black text-white rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Initiating Direct UPI Payment...
                </span>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-goldenZari-400" />
                  <span>Proceed to Pay ₹{totalAmount.toLocaleString("en-IN")} via UPI</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-center text-gray-500">
              Instant verification & real-time courier tracking number issued immediately.
            </p>
          </div>
        </div>
      </form>

      {/* Dynamic UPI Payment Modal */}
      {isUpiModalOpen && activeOrder && (
        <UpiPaymentModal
          isOpen={isUpiModalOpen}
          onClose={() => setIsUpiModalOpen(false)}
          orderId={activeOrder.id}
          totalAmount={activeOrder.totalAmount}
          companyName={activeOrder.companyName}
          companyUpiId={activeOrder.payment.upiId}
          companyBankName={activeOrder.payment.recipientBank}
          recipientName={activeOrder.payment.recipientName}
        />
      )}
    </div>
  );
}
