"use client";

import React, { useState } from "react";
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
      <div className="bg-[#FFFFFF] rounded-[8px] p-6 sm:p-8 shadow-sm border border-[#E5D9C9]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5D9C9]">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-[4px] bg-[#FAF7F1] text-[#722F37] uppercase tracking-wider border border-[#E5D9C9]">
                Order #{order.id}
              </span>
              <span className="text-xs text-[#665A50] font-light">
                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#254C3A] bg-[#FFFFFF] px-2.5 py-0.5 rounded-[4px] border border-[#E5D9C9]">
                <ShieldCheck className="w-3.5 h-3.5" /> Direct Settlement Verified
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-normal font-serif text-[#332B27] mt-2">
              Consignment Tracking
            </h1>
            <p className="text-xs text-[#665A50] font-light mt-1">
              Crafted & Fulfilled by: <strong className="text-[#332B27] font-semibold">{order.companyName}</strong>
            </p>
          </div>

          {/* Estimated Delivery Banner */}
          <div className="bg-[#FAF7F1] p-4 rounded-[6px] border border-[#E5D9C9] flex items-center gap-4">
            <div className="w-10 h-10 rounded-[6px] bg-[#722F37] text-[#C5A46D] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-[#665A50] font-semibold uppercase tracking-wider block">
                Estimated Delivery
              </span>
              <span className="text-sm sm:text-base font-bold text-[#332B27] font-serif">
                {new Date(order.shipping.estimatedDeliveryDate).toLocaleDateString("en-IN", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="text-[11px] text-[#665A50] block font-light">
                Carrier: {order.shipping.carrier}
              </span>
            </div>
          </div>
        </div>

        {/* Courier AWB Bar */}
        <div className="mt-6 bg-[#F7F2E8] p-4 rounded-[6px] border border-[#E5D9C9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Package className="w-4 h-4 text-[#722F37]" />
            <div>
              <span className="text-[10px] text-[#665A50] uppercase tracking-wider block font-medium">AWB / Postal Consignment Number</span>
              <span className="font-mono font-bold text-[#332B27] text-sm">
                {order.shipping.trackingNumber}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={copyTracking}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#332B27] bg-[#FFFFFF] border border-[#E5D9C9] rounded-[4px] hover:bg-[#FAF7F1] transition-colors"
            >
              {copiedTracking ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#254C3A]" /> Copied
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
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#722F37] hover:bg-[#5e262c] rounded-[4px] transition-colors"
            >
              <span>{order.shipping.carrier} Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Visual Progress Steps Bar */}
        <div className="mt-8 pt-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#332B27] mb-5 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#722F37]" /> Consignment Milestones
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {[
              { status: "PAYMENT_CONFIRMED", title: "Payment", desc: "Direct UPI" },
              { status: "PREPARING", title: "Weaving & QC", desc: "Inspection" },
              { status: "DISPATCHED", title: "Dispatched", desc: "Postal Carrier" },
              { status: "IN_TRANSIT", title: "In Transit", desc: "Hub Checkpoints" },
              { status: "OUT_FOR_DELIVERY", title: "Out for Delivery", desc: "Local Dispatch" },
              { status: "DELIVERED", title: "Delivered", desc: "Safe Handover" },
            ].map((step, idx) => {
              const stepIndex = STAGE_ORDER.indexOf(step.status as OrderStatus);
              const isPast = currentStageIndex > stepIndex;
              const isCurrent = currentStageIndex === stepIndex;

              return (
                <div
                  key={step.status}
                  className={`p-3 rounded-[6px] border transition-all ${
                    isCurrent
                      ? "bg-[#FFFFFF] border-[#722F37] ring-1 ring-[#722F37]"
                      : isPast
                      ? "bg-[#FAF7F1] border-[#254C3A]/40"
                      : "bg-[#FFFFFF] border-[#E5D9C9] opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold text-[#665A50]">0{idx + 1}</span>
                    {isPast ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#254C3A]" />
                    ) : isCurrent ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#722F37] animate-pulse"></span>
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-[#E5D9C9]"></div>
                    )}
                  </div>
                  <h4 className="font-semibold text-xs text-[#332B27]">{step.title}</h4>
                  <p className="text-[11px] text-[#665A50] font-light mt-0.5">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Grid: Live Checkpoint Timeline & Beneficiary Bank Settlement Proof */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Checkpoint Timeline Log */}
        <div className="lg:col-span-2 bg-[#FFFFFF] rounded-[8px] p-6 sm:p-8 shadow-sm border border-[#E5D9C9]">
          <h3 className="font-serif text-xl font-normal text-[#332B27] mb-6 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#722F37]" /> Live Tracking Log
          </h3>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-px before:bg-[#E5D9C9]">
            {order.timeline && order.timeline.length > 0 ? (
              order.timeline.map((event, idx) => (
                <div key={idx} className="relative group">
                  <div
                    className={`absolute -left-[27px] top-1 w-5 h-5 rounded-full border bg-white flex items-center justify-center ${
                      event.completed
                        ? "border-[#254C3A] text-[#254C3A]"
                        : "border-[#E5D9C9] text-gray-300"
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${
                        event.completed ? "bg-[#254C3A]" : "bg-[#E5D9C9]"
                      }`}
                    />
                  </div>

                  <div className="bg-[#FAF7F1] p-4 rounded-[6px] border border-[#E5D9C9]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h4 className="font-bold text-xs text-[#332B27]">
                        {event.title}
                      </h4>
                      <span className="text-[11px] font-mono text-[#665A50]">
                        {event.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-[#665A50] font-light leading-relaxed">
                      {event.description}
                    </p>
                    {event.location && (
                      <div className="mt-2 text-[11px] font-medium text-[#722F37] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#722F37]" />
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#665A50]">Consignment updates are being populated...</p>
            )}
          </div>
        </div>

        {/* Right 1 Col: Beneficiary Bank & UPI Settlement Audit */}
        <div className="space-y-6">
          <div className="bg-[#FFFFFF] rounded-[8px] p-6 shadow-sm border border-[#E5D9C9] space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[#E5D9C9]">
              <div className="p-2 bg-[#F7F2E8] text-[#722F37] rounded-[4px]">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-[#332B27]">
                  Direct UPI Settlement Proof
                </h4>
                <p className="text-[11px] text-[#665A50] font-light">
                  Zero intermediary retention
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-[#E5D9C9]/50">
                <span className="text-[#665A50]">Payment Status:</span>
                <span className="font-bold text-[#254C3A] bg-[#254C3A]/10 px-2 py-0.5 rounded-[4px]">
                  {order.payment.status}
                </span>
              </div>
              <div className="flex justify-between items-start py-1 border-b border-[#E5D9C9]/50">
                <span className="text-[#665A50]">Beneficiary House:</span>
                <span className="font-semibold text-right text-[#332B27]">
                  {order.payment.recipientName}
                </span>
              </div>
              <div className="flex justify-between items-start py-1 border-b border-[#E5D9C9]/50">
                <span className="text-[#665A50]">Bank:</span>
                <span className="font-semibold text-right text-[#332B27]">
                  {order.payment.recipientBank}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#E5D9C9]/50">
                <span className="text-[#665A50]">Beneficiary UPI ID:</span>
                <span className="font-mono font-bold text-[#722F37]">
                  {order.payment.upiId}
                </span>
              </div>
              {order.payment.transactionRef && (
                <div className="flex justify-between items-center py-1 border-b border-[#E5D9C9]/50">
                  <span className="text-[#665A50]">UTR / Ref:</span>
                  <span className="font-mono font-semibold text-[#332B27] text-[11px]">
                    {order.payment.transactionRef}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-center pt-1 font-bold text-[#332B27]">
                <span>Total Amount Credited:</span>
                <span className="font-serif text-base text-[#722F37]">
                  ₹{order.totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-[#FFFFFF] rounded-[8px] p-6 shadow-sm border border-[#E5D9C9]">
            <h4 className="font-serif text-sm font-bold text-[#332B27] mb-3 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#722F37]" /> Delivery Destination
            </h4>
            <div className="text-xs text-[#332B27] space-y-1">
              <p className="font-bold text-[#332B27]">{order.customer.name}</p>
              <p className="text-[#665A50]">{order.customer.address}</p>
              <p className="text-[#665A50]">
                {order.customer.city}, {order.customer.state} - {order.customer.pincode}
              </p>
              <p className="text-[#665A50] pt-1">Phone: {order.customer.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
