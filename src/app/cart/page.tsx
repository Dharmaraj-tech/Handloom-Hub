"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  Trash2,
  Building2,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  ArrowLeft,
  Truck,
} from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalAmount, groupedByCompany, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center space-y-6">
        <div className="w-20 h-20 bg-handloom-100 text-handloom-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-handloom-950">
          Your Handloom Bag is Empty
        </h2>
        <p className="text-sm text-gray-600 max-w-md mx-auto">
          Explore authentic pure silk sarees, intricate dupattas, and Kashmiri Pashmina handwoven by certified artisan societies across India.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-handloom-800 hover:bg-handloom-900 text-white rounded-xl text-sm font-semibold shadow-md transition-all"
        >
          <span>Discover Handlooms</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const companyKeys = Object.keys(groupedByCompany);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-handloom-200">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-handloom-700">
            Shopping Bag
          </span>
          <h1 className="font-serif text-3xl font-bold text-handloom-950 mt-1">
            Review Your Handloom Order
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-red-600 hover:text-red-800 font-semibold flex items-center gap-1 self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear All Items
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Items grouped by Artisan Society (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {companyKeys.map((companyId) => {
            const group = groupedByCompany[companyId];

            return (
              <div
                key={companyId}
                className="bg-white rounded-2xl border border-handloom-200 shadow-sm overflow-hidden"
              >
                {/* Company Routing Header */}
                <div className="bg-[#faf6f0] px-6 py-4 border-b border-handloom-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-handloom-700" />
                    <div>
                      <h3 className="font-serif text-sm font-bold text-handloom-950">
                        {group.companyName}
                      </h3>
                      <p className="text-[11px] text-gray-500">
                        Direct UPI: <span className="font-mono font-semibold text-gray-800">{group.companyUpiId}</span> • {group.companyBankName}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1 self-start sm:self-auto">
                    <ShieldCheck className="w-3.5 h-3.5" /> Direct Settlement
                  </span>
                </div>

                {/* Items in this society */}
                <div className="divide-y divide-gray-100 p-6 space-y-4">
                  {group.items.map((item) => (
                    <div
                      key={item.product.id}
                      className="pt-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex gap-4">
                        <div className="w-20 h-24 rounded-xl overflow-hidden bg-handloom-50 shrink-0 border border-gray-100">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-serif text-sm font-bold text-gray-900 line-clamp-1">
                            {item.product.title}
                          </h4>
                          <p className="text-xs text-gray-500">
                            {item.product.weaveDetails.fabric}
                          </p>
                          <div className="text-xs font-bold text-handloom-900">
                            ₹{item.product.price.toLocaleString("en-IN")} each
                          </div>
                        </div>
                      </div>

                      {/* Quantity & Delete */}
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="px-2.5 py-1 text-xs hover:bg-gray-100"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 text-xs font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="px-2.5 py-1 text-xs hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-serif text-base font-bold text-gray-900 min-w-[80px] text-right">
                          ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                        </span>

                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotal for this company */}
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="text-gray-600">
                    Subtotal for {group.companyName}:
                  </span>
                  <span className="font-serif text-sm font-bold text-handloom-950">
                    ₹{group.subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            );
          })}

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-handloom-800 hover:text-handloom-950"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping Handlooms
          </Link>
        </div>

        {/* Right Column: Order Summary & Proceed to Direct UPI (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-handloom-200 shadow-sm space-y-5">
            <h3 className="font-serif text-lg font-bold text-handloom-950 border-b border-handloom-100 pb-3">
              Order Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-gray-900">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Insured Handloom Shipping:</span>
                <span className="font-semibold text-emerald-700">FREE</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Direct UPI Processing Fee:</span>
                <span className="font-semibold text-emerald-700">₹0 (No Markup)</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between items-baseline">
                <span className="font-bold text-gray-900 text-sm">Total Payable:</span>
                <span className="font-serif text-2xl font-bold text-handloom-950">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Direct UPI routing explanation banner */}
            <div className="bg-[#fdf8f4] p-3.5 rounded-xl border border-handloom-200 text-[11px] text-gray-700 leading-relaxed space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-handloom-900">
                <CreditCard className="w-3.5 h-3.5 text-handloom-700" />
                <span>Direct Payment Guarantee</span>
              </div>
              <p>
                At checkout, dynamic UPI payment QR codes will be generated for the registered bank accounts of the respective societies.
              </p>
            </div>

            {/* Checkout Action Button */}
            <Link
              href="/checkout"
              className="w-full py-4 px-4 bg-gradient-to-r from-handloom-800 to-handloom-900 hover:from-handloom-900 hover:to-black text-white rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-center"
            >
              <span>Proceed to Direct UPI Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500 pt-1">
              <Truck className="w-3.5 h-3.5 text-handloom-600" />
              <span>Full Live Consignment Tracking after Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
