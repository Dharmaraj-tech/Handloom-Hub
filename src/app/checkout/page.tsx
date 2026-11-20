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
  Lock,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, totalAmount, groupedByCompany, clearCart } = useCart();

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

  const [isUpiModalOpen, setIsUpiModalOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<any>(null);

  if (cart.length === 0 && !activeOrder) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-4 bg-[#F7F2E8]">
        <h2 className="font-serif text-2xl font-bold text-[#332B27]">Your Bag is Empty</h2>
        <p className="text-xs text-[#665A50]">Please add textiles to proceed with checkout.</p>
        <Link
          href="/products"
          className="inline-block mt-4 px-6 py-2.5 bg-[#722F37] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  const companyKeys = Object.keys(groupedByCompany);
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 bg-[#F7F2E8]">
      <div>
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#722F37] hover:underline mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Shopping Bag
        </Link>
        <h1 className="font-serif text-3xl font-normal text-[#332B27]">
          Consignment Details & Direct Settlement
        </h1>
        <p className="text-xs text-[#665A50] font-light mt-1">
          Provide your shipping address. Payments route directly to the vendor's verified bank account via UPI.
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Form: Delivery Information (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-5">
            <h3 className="font-serif text-base font-bold text-[#332B27] flex items-center gap-2 border-b border-[#E5D9C9] pb-3">
              <Truck className="w-4 h-4 text-[#722F37]" />
              <span>Consignment Delivery Destination</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">Phone Number (For Tracking Updates) *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-[#332B27]">Email Address (For Invoices) *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-[#332B27]">Street Address & Landmark *</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">City / District *</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">State *</label>
                <input
                  type="text"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">Postal PIN Code *</label>
                <input
                  type="text"
                  name="pincode"
                  required
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Notice */}
          <div className="bg-[#FAF7F1] p-5 rounded-[8px] border border-[#E5D9C9] space-y-2">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#722F37]" />
              <h4 className="font-serif text-sm font-bold text-[#332B27]">
                Payment Mode: Direct UPI (Unified Payments Interface)
              </h4>
            </div>
            <p className="text-xs text-[#665A50] font-light leading-relaxed">
              Upon clicking "Proceed to Pay via UPI", a dynamic QR code will be generated containing the verified UPI ID of <strong>{primaryGroup?.companyName}</strong>. You can scan on desktop or tap to open your mobile UPI app directly.
            </p>
          </div>
        </div>

        {/* Right Column: Order Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-5">
            <h3 className="font-serif text-sm font-bold text-[#332B27] border-b border-[#E5D9C9] pb-3 uppercase tracking-wider">
              Beneficiary Summary
            </h3>

            {primaryGroup && (
              <div className="p-3.5 bg-[#F7F2E8] rounded-[6px] border border-[#E5D9C9] text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#665A50]">
                    Beneficiary House
                  </span>
                  <span className="text-[10px] font-semibold text-[#254C3A]">
                    Direct Settlement
                  </span>
                </div>
                <p className="font-serif text-sm font-bold text-[#332B27]">{primaryGroup.companyName}</p>
                <p className="text-[#665A50] font-light text-[11px]">{primaryGroup.companyBankName}</p>
                <p className="font-mono font-bold text-[#722F37] text-[11px]">{primaryGroup.companyUpiId}</p>
              </div>
            )}

            {/* Items summary */}
            <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-3 text-xs items-center">
                  <div className="w-12 h-14 rounded-[4px] overflow-hidden bg-[#F7F2E8] shrink-0 border border-[#E5D9C9]">
                    <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#332B27] truncate">{item.product.title}</p>
                    <p className="text-[#665A50] font-light">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-[#332B27]">
                    ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            {/* Amounts */}
            <div className="border-t border-[#E5D9C9] pt-3 space-y-2 text-xs">
              <div className="flex justify-between text-[#665A50]">
                <span>Subtotal:</span>
                <span className="font-semibold text-[#332B27]">₹{totalAmount.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[#665A50]">
                <span>Insured Consignment Shipping:</span>
                <span className="font-semibold text-[#254C3A]">FREE</span>
              </div>
              <div className="border-t border-[#E5D9C9] pt-2 flex justify-between items-baseline">
                <span className="text-xs uppercase tracking-wider font-bold text-[#332B27]">Total Payable:</span>
                <span className="font-serif text-2xl font-bold text-[#722F37]">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-[6px] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] font-semibold text-xs uppercase tracking-[0.14em] shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Initiating Direct Payment...</span>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-[#C5A46D]" />
                  <span>Pay ₹{totalAmount.toLocaleString("en-IN")} via UPI</span>
                </>
              )}
            </button>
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
