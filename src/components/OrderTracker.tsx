"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Order, OrderStatus } from "@/types";
import {
  CheckCircle2,
  Clock,
  Package,
  Truck,
  MapPin,
  Building2,
  CreditCard,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  Calendar,
  AlertCircle,
} from "lucide-react";

const STAGE_ORDER: OrderStatus[] = [
  "PAYMENT_PENDING",
  "PAYMENT_CONFIRMED",
  "PREPARING",
  "DISPATCHED",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

const STAGE_LABELS: Record<OrderStatus, { label: string; desc: string }> = {
  PAYMENT_PENDING: {
    label: "Awaiting UPI Payment",
    desc: "Payment pending directly to company UPI ID",
  },
  PAYMENT_CONFIRMED: {
    label: "Direct UPI Payment Credited",
    desc: "Money received in artisan society bank account",
  },
  PREPARING: {
    label: "Quality Inspection & Silk Mark",
    desc: "Handloom inspected and packed at weaving guild",
  },
  DISPATCHED: {
    label: "Dispatched with Carrier",
    desc: "Consignment handed over for shipping",
  },
  IN_TRANSIT: {
    label: "In Transit Across Hubs",
    desc: "Traveling through logistics network to destination",
  },
  OUT_FOR_DELIVERY: {
    label: "Out for Delivery",
    desc: "With local delivery executive today",
  },
  DELIVERED: {
    label: "Delivered",
    desc: "Package delivered safely to customer",
  },
};

export default function OrderTracker({ order }: { order: Order }) {
  const [copiedTracking, setCopiedTracking] = useState(false);

  const currentStageIndex = STAGE_ORDER.indexOf(order.status);

  const copyTracking = () => {
    navigator.clipboard.writeText(order.shipping.trackingNumber);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner: Order Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-handloom-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-handloom-100">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-handloom-100 text-handloom-800 uppercase tracking-wider">
                Order #{order.id}
              </span>
              <span className="text-xs text-gray-500">
                Placed on {new Date(order.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" /> Direct Settlement Verified
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-handloom-950 mt-2">
              Consignment Tracking
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Crafted & Fulfilled by: <strong className="text-handloom-900">{order.companyName}</strong>
            </p>
          </div>

          {/* Estimated Delivery & Status Pill */}
          <div className="bg-gradient-to-br from-handloom-50 to-handloom-100 p-4 rounded-xl border border-handloom-200 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-handloom-700 text-goldenZari-400 flex items-center justify-center shadow-inner">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-handloom-700 font-semibold uppercase tracking-wider block">
                Estimated Delivery
              </span>
              <span className="text-lg font-bold text-handloom-950">
                {new Date(order.shipping.estimatedDeliveryDate).toLocaleDateString("en-IN", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="text-xs text-gray-600 block mt-0.5">
                Carrier: {order.shipping.carrier}
              </span>
            </div>
          </div>
        </div>

        {/* Courier AWB & Tracking Bar */}
        <div className="mt-6 bg-[#faf6f0] p-4 rounded-xl border border-handloom-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-handloom-600" />
            <div>
              <span className="text-xs text-gray-500 block">AWB / Consignment Tracking Number</span>
              <span className="font-mono font-bold text-handloom-950 text-base">
                {order.shipping.trackingNumber}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={copyTracking}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-handloom-800 bg-white border border-handloom-300 rounded-lg hover:bg-handloom-50 transition-colors shadow-sm"
            >
              {copiedTracking ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-600" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy AWB
                </>
              )}
            </button>
            <a
              href={order.shipping.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-handloom-700 hover:bg-handloom-800 rounded-lg transition-colors shadow-sm"
            >
              <span>{order.shipping.carrier} Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Visual Progress Steps Bar */}
        <div className="mt-8 pt-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-handloom-900 mb-6 flex items-center gap-2">
            <Clock className="w-4 h-4 text-handloom-600" /> Fulfillment Stages
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {[
              { status: "PAYMENT_CONFIRMED", title: "Payment", desc: "Direct UPI" },
              { status: "PREPARING", title: "Weaving & QC", desc: "Silk Mark" },
              { status: "DISPATCHED", title: "Dispatched", desc: "Postal / Air" },
              { status: "IN_TRANSIT", title: "In Transit", desc: "Hub Transit" },
              { status: "OUT_FOR_DELIVERY", title: "Out for Delivery", desc: "Local Courier" },
              { status: "DELIVERED", title: "Delivered", desc: "Safely Handed" },
            ].map((step, idx) => {
              const stepIndex = STAGE_ORDER.indexOf(step.status as OrderStatus);
              const isPast = currentStageIndex > stepIndex;
              const isCurrent = currentStageIndex === stepIndex;

              return (
                <div
                  key={step.status}
                  className={`relative p-3 rounded-xl border transition-all ${
                    isCurrent
                      ? "bg-handloom-50 border-handloom-600 ring-2 ring-handloom-600/20 shadow-sm"
                      : isPast
                      ? "bg-emerald-50/70 border-emerald-300"
                      : "bg-gray-50 border-gray-200 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold text-gray-500">0{idx + 1}</span>
                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : isCurrent ? (
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-handloom-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-handloom-600"></span>
                      </span>
                    ) : (
                      <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
                    )}
                  </div>
                  <h4 className="font-semibold text-xs text-gray-900">{step.title}</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Grid: Live Timeline & Payment / Artisan Society Proof */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Detailed Activity Log */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-handloom-200">
          <h3 className="font-serif text-xl font-bold text-handloom-950 mb-6 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-handloom-600" /> Live Tracking Events
          </h3>

          <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-handloom-200">
            {order.timeline && order.timeline.length > 0 ? (
              order.timeline.map((event, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline bullet */}
                  <div
                    className={`absolute -left-[27px] top-1 w-5 h-5 rounded-full border-2 bg-white flex items-center justify-center ${
                      event.completed
                        ? "border-emerald-600 text-emerald-600"
                        : "border-gray-300 text-gray-300"
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${
                        event.completed ? "bg-emerald-600" : "bg-gray-300"
                      }`}
                    />
                  </div>

                  {/* Event content */}
                  <div className="bg-[#faf6f0] p-4 rounded-xl border border-handloom-100">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h4 className="font-bold text-sm text-handloom-950">
                        {event.title}
                      </h4>
                      <span className="text-xs font-mono text-gray-500">
                        {event.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      {event.description}
                    </p>
                    {event.location && (
                      <div className="mt-2 text-[11px] font-medium text-handloom-700 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-handloom-500" />
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">Tracking updates are being populated...</p>
            )}
          </div>
        </div>

        {/* Right 1 Col: Direct UPI & Artisan Bank Audit Proof */}
        <div className="space-y-6">
          {/* Direct UPI Proof Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-handloom-200 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-handloom-100">
              <div className="p-2 bg-green-50 text-green-700 rounded-lg">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-gray-900">
                  Direct UPI Settlement Proof
                </h4>
                <p className="text-[11px] text-gray-500">
                  Zero intermediary deduction
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-gray-100">
                <span className="text-gray-500">Payment Status:</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {order.payment.status}
                </span>
              </div>
              <div className="flex justify-between items-start py-1 border-b border-gray-100">
                <span className="text-gray-500">Beneficiary Society:</span>
                <span className="font-semibold text-right text-gray-800 max-w-[170px]">
                  {order.payment.recipientName}
                </span>
              </div>
              <div className="flex justify-between items-start py-1 border-b border-gray-100">
                <span className="text-gray-500">Bank & Account:</span>
                <span className="font-semibold text-right text-gray-800">
                  {order.payment.recipientBank}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-gray-100">
                <span className="text-gray-500">Weaver UPI ID:</span>
                <span className="font-mono font-semibold text-handloom-900">
                  {order.payment.upiId}
                </span>
              </div>
              {order.payment.transactionRef && (
                <div className="flex justify-between items-center py-1 border-b border-gray-100">
                  <span className="text-gray-500">UPI Ref / UTR:</span>
                  <span className="font-mono font-semibold text-gray-800 text-[11px]">
                    {order.payment.transactionRef}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-center pt-1 text-sm font-bold text-handloom-950">
                <span>Total Amount Credited:</span>
                <span className="font-serif text-base text-handloom-800">
                  ₹{order.totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/60 text-[11px] text-amber-900 leading-relaxed flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                Funds routed in full directly to the official bank account of{" "}
                <strong>{order.companyName}</strong>.
              </span>
            </div>
          </div>

          {/* Delivery Destination */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-handloom-200">
            <h4 className="font-serif text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-handloom-600" /> Delivery Address
            </h4>
            <div className="text-xs text-gray-700 space-y-1">
              <p className="font-bold text-gray-900 text-sm">{order.customer.name}</p>
              <p>{order.customer.address}</p>
              <p>
                {order.customer.city}, {order.customer.state} - {order.customer.pincode}
              </p>
              <p className="text-gray-500 pt-1">Phone: {order.customer.phone}</p>
              <p className="text-gray-500">Email: {order.customer.email}</p>
            </div>
          </div>

          {/* Items Summary in this Order */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-handloom-200">
            <h4 className="font-serif text-base font-bold text-gray-900 mb-3">
              Items in this Shipment ({order.items.length})
            </h4>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-3 items-center">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 relative shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-semibold text-gray-900 line-clamp-1">
                      {item.title}
                    </h5>
                    <p className="text-[11px] text-gray-500">
                      Qty: {item.quantity} × ₹{item.price.toLocaleString("en-IN")}
                    </p>
                    <p className="text-[11px] font-bold text-handloom-800">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
