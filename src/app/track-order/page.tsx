
"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Order } from "@/types";
import OrderTracker from "@/components/OrderTracker";
import CornerQuoteBadge from "@/components/CornerQuoteBadge";
import { Search, AlertCircle } from "lucide-react";

function TrackOrderContent() {
  const searchParams = useSearchParams();

  const [orderId, setOrderId] = useState(
    searchParams.get("orderId") || ""
  );
  const [phone, setPhone] = useState(
    searchParams.get("phone") || ""
  );

  const [loading, setLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSearch = async (
    searchOrderId: string,
    searchPhone: string
  ) => {
    const cleanOrderId = searchOrderId.trim();
    const cleanPhone = searchPhone.trim();

    if (!cleanOrderId || !cleanPhone) {
      setErrorMsg("Please enter both your Order ID and registered phone number.");
      setSelectedOrder(null);
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSelectedOrder(null);

    try {
      const params = new URLSearchParams({
        orderId: cleanOrderId,
        phone: cleanPhone,
      });

      const res = await fetch(`/api/orders/track?${params.toString()}`);
      const data = await res.json();

      if (!res.ok || !data.success || !data.order) {
        setErrorMsg(
          data.error ||
          "No consignment found matching your Order ID and phone number."
        );
        return;
      }

      setSelectedOrder(data.order as Order);
    } catch (error) {
      console.error("Tracking search error:", error);
      setErrorMsg("Failed to communicate with tracking service. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialOrderId = searchParams.get("orderId") || "";
    const initialPhone = searchParams.get("phone") || "";

    if (initialOrderId && initialPhone) {
      setOrderId(initialOrderId);
      setPhone(initialPhone);
      handleSearch(initialOrderId, initialPhone);
    }
  }, [searchParams]);

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(orderId, phone);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 bg-[#F7F2E8]">
      <div className="relative bg-[#2B1F1D] p-6 sm:p-14 rounded-[10px] text-[#F7F2E8] border-2 border-[#C5A46D]/60 shadow-xl overflow-hidden">
        <div className="hidden md:block">
          <CornerQuoteBadge
            position="top-right"
            quote="Handloom – A legacy woven with love."
            authorOrContext="100% Authentic"
            variant="seal"
            className="top-6 right-6"
          />
        </div>

        <div className="max-w-2xl mx-auto text-center space-y-3 relative z-10">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#E5B869] font-bold block">
            HANDLOOM HUB • Direct Consignment Tracking
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Tracking Consignment
          </h1>

          <p className="text-xs sm:text-sm text-[#FAF5EB] font-light leading-relaxed">
            Track your order, shipment checkpoints and delivery progress.
          </p>

          <form onSubmit={onFormSubmit} className="pt-3 max-w-lg mx-auto space-y-3">
            <input
              type="text"
              placeholder="Enter your Order ID"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full bg-white px-4 py-3 text-base sm:text-sm text-[#1A1412] placeholder-[#665A50] rounded-[8px] border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#E5B869]"
            />

            <input
              type="tel"
              placeholder="Enter registered phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-white px-4 py-3 text-base sm:text-sm text-[#1A1412] placeholder-[#665A50] rounded-[8px] border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#E5B869]"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full px-7 py-3 bg-[#801824] hover:bg-[#9B212E] disabled:opacity-60 text-white border border-[#E5B869] rounded-[8px] text-xs uppercase tracking-wider font-bold transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              <Search className="w-4 h-4" />
              {loading ? "Searching..." : "Track My Order"}
            </button>
          </form>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#FAF5EB]/80">
            <span className="text-[11px]">Demo order:</span>
            <button
              type="button"
              onClick={() => setOrderId("ORD-2026-5510")}
              className="text-[11px] font-mono text-[#E5B869] hover:underline font-semibold"
            >
              ORD-2026-5510
            </button>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-red-50 p-6 rounded-[8px] border border-red-200 text-center max-w-md mx-auto space-y-1 text-xs">
          <AlertCircle className="w-5 h-5 text-red-600 mx-auto" />
          <h4 className="font-bold text-red-900">
            Consignment Not Found
          </h4>
          <p className="text-red-700 font-light">{errorMsg}</p>
        </div>
      )}

      {selectedOrder && (
        <OrderTracker order={selectedOrder} />
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center bg-[#F7F2E8]">
          <div className="w-8 h-8 border-2 border-[#801824] border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
