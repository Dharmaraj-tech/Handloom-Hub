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
      <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-5 bg-[#F7F2E8]">
        <div className="w-16 h-16 bg-[#FFFFFF] border border-[#E5D9C9] text-[#722F37] rounded-full flex items-center justify-center mx-auto shadow-sm">
          <ShoppingBag className="w-7 h-7 stroke-[1.5]" />
        </div>
        <h2 className="font-serif text-3xl font-normal text-[#332B27]">
          Your Shopping Bag is Empty
        </h2>
        <p className="text-xs sm:text-sm text-[#665A50] font-light max-w-sm mx-auto leading-relaxed">
          Discover handcrafted bedsheets, plush terry towels, and woven floor mats directly from our weaving houses.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold shadow-sm transition-all"
        >
          <span>Explore Collection</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  const companyKeys = Object.keys(groupedByCompany);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 bg-[#F7F2E8]">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5D9C9]">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#722F37]">
            Shopping Bag
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-[#332B27] mt-1">
            Review Your Selected Textiles
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-[#722F37] hover:underline font-medium flex items-center gap-1 self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear All Items
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Items grouped by Weaving House (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {companyKeys.map((companyId) => {
            const group = groupedByCompany[companyId];

            return (
              <div
                key={companyId}
                className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] overflow-hidden shadow-sm"
              >
                {/* Company Routing Header */}
                <div className="bg-[#FAF7F1] px-6 py-4 border-b border-[#E5D9C9] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-[#722F37]" />
                    <div>
                      <h3 className="font-serif text-sm font-bold text-[#332B27]">
                        {group.companyName}
                      </h3>
                      <p className="text-[11px] text-[#665A50] font-light">
                        Direct UPI: <span className="font-mono font-medium text-[#722F37]">{group.companyUpiId}</span> • {group.companyBankName}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] tracking-wider uppercase font-semibold text-[#254C3A] bg-[#FFFFFF] px-2 py-0.5 rounded-[4px] border border-[#E5D9C9] self-start sm:self-auto">
                    Direct Settlement
                  </span>
                </div>

                {/* Items in this society */}
                <div className="divide-y divide-[#E5D9C9]/50 p-6 space-y-4">
                  {group.items.map((item) => (
                    <div
                      key={item.product.id}
                      className="pt-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex gap-4">
                        <div className="w-16 h-20 rounded-[6px] overflow-hidden bg-[#F7F2E8] shrink-0 border border-[#E5D9C9]">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-serif text-sm font-semibold text-[#332B27] line-clamp-1">
                            {item.product.title}
                          </h4>
                          <p className="text-xs text-[#665A50] font-light">
                            {item.product.weaveDetails.fabric}
                          </p>
                          <div className="text-xs font-semibold text-[#722F37]">
                            ₹{item.product.price.toLocaleString("en-IN")} each
                          </div>
                        </div>
                      </div>

                      {/* Quantity & Delete */}
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <div className="flex items-center border border-[#E5D9C9] rounded-[6px] bg-[#FFFFFF]">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="px-2.5 py-1 text-xs text-[#332B27] hover:bg-[#F7F2E8]"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 text-xs font-semibold text-[#332B27]">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="px-2.5 py-1 text-xs text-[#332B27] hover:bg-[#F7F2E8]"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-serif text-sm sm:text-base font-bold text-[#722F37] min-w-[75px] text-right">
                          ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                        </span>

                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1.5 text-[#665A50] hover:text-[#722F37] rounded-[4px]"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.75]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotal */}
                <div className="bg-[#FAF7F1] px-6 py-3 border-t border-[#E5D9C9] flex items-center justify-between text-xs">
                  <span className="text-[#665A50]">
                    Subtotal for {group.companyName}:
                  </span>
                  <span className="font-serif text-sm font-bold text-[#722F37]">
                    ₹{group.subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            );
          })}

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#722F37] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Continue Browsing Catalog
          </Link>
        </div>

        {/* Right Column: Order Summary (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#FFFFFF] rounded-[8px] p-6 border border-[#E5D9C9] shadow-sm space-y-5">
            <h3 className="font-serif text-base font-bold text-[#332B27] border-b border-[#E5D9C9] pb-3">
              Order Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-[#665A50]">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-[#332B27]">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-[#665A50]">
                <span>Insured Consignment Shipping:</span>
                <span className="font-semibold text-[#254C3A]">FREE</span>
              </div>
              <div className="flex justify-between text-[#665A50]">
                <span>Direct UPI Settlement Charge:</span>
                <span className="font-semibold text-[#254C3A]">₹0</span>
              </div>
              <div className="border-t border-[#E5D9C9] pt-3 flex justify-between items-baseline">
                <span className="font-bold text-[#332B27] text-sm">Total Payable:</span>
                <span className="font-serif text-2xl font-bold text-[#722F37]">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Direct UPI guarantee note */}
            <div className="bg-[#F7F2E8] p-3 rounded-[6px] border border-[#E5D9C9] text-[11px] text-[#665A50] font-light leading-relaxed space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#332B27]">
                <CreditCard className="w-3.5 h-3.5 text-[#722F37]" />
                <span>Direct UPI Routing</span>
              </div>
              <p>
                Dynamic UPI intent & QR codes will route payments straight into the bank accounts of the respective companies.
              </p>
            </div>

            {/* Proceed Button */}
            <Link
              href="/checkout"
              className="w-full py-3.5 px-4 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] font-semibold text-xs uppercase tracking-[0.14em] shadow-sm transition-all flex items-center justify-center gap-2 text-center"
            >
              <span>Proceed to UPI Checkout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#665A50] pt-1">
              <Truck className="w-3.5 h-3.5 text-[#722F37]" />
              <span>Full Live Consignment Tracking after Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
