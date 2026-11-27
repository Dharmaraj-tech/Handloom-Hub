
"use client";

import React, { useState } from "react";
import { Order } from "@/types";
import {
  CheckCircle2,
  Clock,
  Package,
  Truck,
  MapPin,
  CreditCard,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
} from "lucide-react";

type TrackerOrder = {
  id: string;
  createdAt?: string;
  companyName?: string;
  totalAmount: number;
  status: string;
  customer?: {
    name?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
  shipping?: {
    id?: string;
    carrier?: string;
    trackingNumber?: string;
    trackingUrl?: string;
    status?: string;
    estimatedDeliveryDate?: string | null;
    dispatchedDate?: string | null;
    deliveredDate?: string | null;
  } | null;
  timeline?: {
    id?: string;
    status?: string;
    title?: string;
    description?: string;
    location?: string | null;
    completed?: boolean;
    date?: string;
    timestamp?: string;
  }[];
  payment?: {
    method?: string;
    status?: string;
    recipientName?: string;
    transactionRef?: string;
  };
};

const STAGE_ORDER = [
  "PAYMENT_PENDING",
  "PAYMENT_CONFIRMED",
  "PREPARING",
  "DISPATCHED",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

function formatDate(value?: string | null) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(value?: string | null) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function OrderTracker({ order }: { order: Order }) {
  const [copiedTracking, setCopiedTracking] = useState(false);

  // Support the actual tracking API response structure.
  const data = order as unknown as TrackerOrder;

  const currentStageIndex = STAGE_ORDER.indexOf(data.status);

  const customer = data.customer;
  const shipping = data.shipping;
  const payment = data.payment;

  const copyTracking = async () => {
    if (!shipping?.trackingNumber) return;

    try {
      await navigator.clipboard.writeText(shipping.trackingNumber);
      setCopiedTracking(true);
      setTimeout(() => setCopiedTracking(false), 2000);
    } catch (error) {
      console.error("Unable to copy tracking number:", error);
    }
  };

  const milestones = [
    { status: "PAYMENT_CONFIRMED", title: "Payment", desc: "Payment verification" },
    { status: "PREPARING", title: "Weaving & QC", desc: "Inspection" },
    { status: "DISPATCHED", title: "Dispatched", desc: "Postal Carrier" },
    { status: "IN_TRANSIT", title: "In Transit", desc: "Hub Checkpoints" },
    { status: "OUT_FOR_DELIVERY", title: "Out for Delivery", desc: "Local Dispatch" },
    { status: "DELIVERED", title: "Delivered", desc: "Safe Handover" },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">

      {/* Order Header */}
      <div className="bg-white rounded-[8px] p-5 sm:p-8 shadow-sm border border-[#E5D9C9]">

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5D9C9]">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-[4px] bg-[#FAF7F1] text-[#722F37] uppercase tracking-wider border border-[#E5D9C9]">
                Order #{data.id}
              </span>

              <span className="text-xs text-[#665A50]">
                {formatDateTime(data.createdAt)}
              </span>

              {payment?.status === "PAID" && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#254C3A] px-2.5 py-0.5 rounded-[4px] border border-[#E5D9C9]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Payment Confirmed
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-normal font-serif text-[#332B27] mt-2">
              Consignment Tracking
            </h1>

            <p className="text-xs text-[#665A50] mt-1">
              Crafted & Fulfilled by:{" "}
              <strong className="text-[#332B27]">
                {data.companyName || "Handloom Hub"}
              </strong>
            </p>
          </div>

          {/* Estimated Delivery */}
          <div className="bg-[#FAF7F1] p-4 rounded-[6px] border border-[#E5D9C9] flex items-center gap-4">
            <div className="w-10 h-10 rounded-[6px] bg-[#722F37] text-[#C5A46D] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>

            <div>
              <span className="text-[10px] text-[#665A50] font-semibold uppercase tracking-wider block">
                Estimated Delivery
              </span>

              <span className="text-sm sm:text-base font-bold text-[#332B27] font-serif">
                {formatDate(shipping?.estimatedDeliveryDate)}
              </span>

              <span className="text-[11px] text-[#665A50] block">
                Carrier: {shipping?.carrier || "Not assigned"}
              </span>
            </div>
          </div>
        </div>

        {/* Courier Details */}
        <div className="mt-6 bg-[#F7F2E8] p-4 rounded-[6px] border border-[#E5D9C9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Package className="w-4 h-4 text-[#722F37]" />

            <div>
              <span className="text-[10px] text-[#665A50] uppercase tracking-wider block font-medium">
                AWB / Postal Consignment Number
              </span>

              <span className="font-mono font-bold text-[#332B27] text-sm break-all">
                {shipping?.trackingNumber || "Not assigned"}
              </span>
            </div>
          </div>

          {shipping?.trackingNumber && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={copyTracking}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#332B27] bg-white border border-[#E5D9C9] rounded-[4px] hover:bg-[#FAF7F1]"
              >
                {copiedTracking ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#254C3A]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy AWB
                  </>
                )}
              </button>

              {shipping.trackingUrl && (
                <a
                  href={shipping.trackingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#722F37] hover:bg-[#5e262c] rounded-[4px]"
                >
                  <span>{shipping.carrier || "Carrier"} Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Progress Milestones */}
        <div className="mt-8 pt-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#332B27] mb-5 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#722F37]" />
            Consignment Milestones
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {milestones.map((step, idx) => {
              const stepIndex = STAGE_ORDER.indexOf(step.status);
              const isPast = currentStageIndex > stepIndex;
              const isCurrent = currentStageIndex === stepIndex;

              return (
                <div
                  key={step.status}
                  className={`p-3 rounded-[6px] border transition-all ${
                    isCurrent
                      ? "bg-white border-[#722F37] ring-1 ring-[#722F37]"
                      : isPast
                      ? "bg-[#FAF7F1] border-[#254C3A]/40"
                      : "bg-white border-[#E5D9C9] opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold text-[#665A50]">
                      0{idx + 1}
                    </span>

                    {isPast ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#254C3A]" />
                    ) : isCurrent ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#722F37] animate-pulse" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-[#E5D9C9]" />
                    )}
                  </div>

                  <h4 className="font-semibold text-xs text-[#332B27]">
                    {step.title}
                  </h4>

                  <p className="text-[11px] text-[#665A50] mt-0.5">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline and Additional Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Timeline */}
        <div className="lg:col-span-2 bg-white rounded-[8px] p-6 sm:p-8 shadow-sm border border-[#E5D9C9]">
          <h3 className="font-serif text-xl font-normal text-[#332B27] mb-6 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#722F37]" />
            Live Tracking Log
          </h3>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-px before:bg-[#E5D9C9]">
            {data.timeline && data.timeline.length > 0 ? (
              data.timeline.map((event, idx) => (
                <div key={event.id || idx} className="relative group">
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
                        {event.title || event.status || "Order update"}
                      </h4>

                      <span className="text-[11px] font-mono text-[#665A50]">
                        {formatDateTime(event.date || event.timestamp)}
                      </span>
                    </div>

                    <p className="text-xs text-[#665A50] leading-relaxed">
                      {event.description || "Consignment status updated."}
                    </p>

                    {event.location && (
                      <div className="mt-2 text-[11px] font-medium text-[#722F37] flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#665A50]">
                Consignment updates are being populated...
              </p>
            )}
          </div>
        </div>

        {/* Payment and Delivery Details */}
        <div className="space-y-6">

          {/* Payment Details */}
          <div className="bg-white rounded-[8px] p-6 shadow-sm border border-[#E5D9C9] space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[#E5D9C9]">
              <div className="p-2 bg-[#F7F2E8] text-[#722F37] rounded-[4px]">
                <CreditCard className="w-4 h-4" />
              </div>

              <div>
                <h4 className="font-serif text-sm font-bold text-[#332B27]">
                  Payment Details
                </h4>

                <p className="text-[11px] text-[#665A50]">
                  Order payment information
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between items-center gap-3 py-1 border-b border-[#E5D9C9]/50">
                <span className="text-[#665A50] shrink-0">Payment Status:</span>

                <span className="font-bold text-[#254C3A] bg-[#254C3A]/10 px-2 py-0.5 rounded-[4px] text-right">
                  {payment?.status || "Unavailable"}
                </span>
              </div>

              <div className="flex justify-between items-center gap-3 py-1 border-b border-[#E5D9C9]/50">
                <span className="text-[#665A50] shrink-0">Payment Method:</span>

                <span className="font-semibold text-[#332B27] text-right">
                  {payment?.method || "Not available"}
                </span>
              </div>

              {payment?.recipientName && (
                <div className="flex justify-between items-start gap-3 py-1 border-b border-[#E5D9C9]/50">
                  <span className="text-[#665A50] shrink-0">Beneficiary:</span>

                  <span className="font-semibold text-right text-[#332B27] break-words">
                    {payment.recipientName}
                  </span>
                </div>
              )}

              {payment?.transactionRef && (
                <div className="flex justify-between items-start gap-3 py-1 border-b border-[#E5D9C9]/50">
                  <span className="text-[#665A50] shrink-0">Transaction Ref:</span>

                  <span className="font-mono font-semibold text-[#332B27] text-[11px] text-right break-all">
                    {payment.transactionRef}
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center pt-2 font-bold text-[#332B27]">
                <span>Order Total:</span>

                <span className="font-serif text-base text-[#722F37]">
                  ₹{Number(data.totalAmount || 0).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white rounded-[8px] p-6 shadow-sm border border-[#E5D9C9]">
            <h4 className="font-serif text-sm font-bold text-[#332B27] mb-3 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#722F37]" />
              Delivery Destination
            </h4>

            {customer ? (
              <div className="text-xs text-[#332B27] space-y-1">
                <p className="font-bold">{customer.name || "Customer"}</p>

                <p className="text-[#665A50]">
                  {customer.address || "Address unavailable"}
                </p>

                <p className="text-[#665A50]">
                  {[customer.city, customer.state]
                    .filter(Boolean)
                    .join(", ")}
                  {customer.pincode ? ` - ${customer.pincode}` : ""}
                </p>

                {customer.phone && (
                  <p className="text-[#665A50] pt-1">
                    Phone: {customer.phone}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-[#665A50]">
                Delivery address details are not available in the tracking response.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
