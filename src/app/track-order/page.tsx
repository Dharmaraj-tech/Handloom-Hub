"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Order } from "@/types";
import OrderTracker from "@/components/OrderTracker";
import {
  Truck,
  Search,
  AlertCircle,
} from "lucide-react";

export const dynamic = "force-dynamic";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q") || "";

  const [query, setQuery] = useState(queryParam);
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSearch = async (searchStr: string) => {
    if (!searchStr.trim()) return;
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch(`/api/orders/track?q=${encodeURIComponent(searchStr.trim())}`);
      const data = await res.json();

      if (data.success && data.orders && data.orders.length > 0) {
        setOrders(data.orders);
        setSelectedOrder(data.orders[0]);
      } else {
        setOrders([]);
        setSelectedOrder(null);
        setErrorMsg("No consignment found matching your search. Please verify the Order ID or phone number.");
      }
    } catch (e) {
      console.error("Tracking search error:", e);
      setErrorMsg("Failed to communicate with tracking service. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (queryParam) {
      setQuery(queryParam);
      handleSearch(queryParam);
    } else {
      setQuery("ORD-2026-8942");
      handleSearch("ORD-2026-8942");
    }
  }, [queryParam]);

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 bg-[#F7F2E8]">
      {/* Editorial Header */}
      <div className="bg-[#332B27] p-8 sm:p-12 rounded-[8px] text-[#F7F2E8] border border-[#433A35]">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A46D] font-semibold block">
            Consignment Tracking Portal
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-white">
            Track Consignment
          </h1>
          <p className="text-xs text-[#E8DDCC] font-light leading-relaxed">
            Real-time tracking of weaving quality check, dispatch, transit checkpoints, and verified UPI bank settlement proof.
          </p>

          {/* Search Bar */}
          <form onSubmit={onFormSubmit} className="pt-2 max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Enter Order ID (e.g. ORD-2026-8942) or Phone..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-[#FFFFFF] pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#332B27] placeholder-[#665A50] rounded-[6px] border border-[#E5D9C9] focus:outline-none"
                />
                <Search className="w-4 h-4 text-[#665A50] absolute left-3.5 top-3" />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-1.5 shrink-0"
              >
                {loading ? "Searching..." : "Track"}
              </button>
            </div>
          </form>

          {/* Test Samples */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-[#E8DDCC]/80 font-light">
            <span className="text-[11px]">Test samples:</span>
            <button
              onClick={() => {
                setQuery("ORD-2026-8942");
                handleSearch("ORD-2026-8942");
              }}
              className="text-[11px] font-mono text-[#C5A46D] hover:underline"
            >
              ORD-2026-8942 (In Transit)
            </button>
            <span>•</span>
            <button
              onClick={() => {
                setQuery("ORD-2026-5510");
                handleSearch("ORD-2026-5510");
              }}
              className="text-[11px] font-mono text-[#C5A46D] hover:underline"
            >
              ORD-2026-5510 (Out for Delivery)
            </button>
          </div>
        </div>
      </div>

      {/* Multiple Orders Selector if phone search returned multiple */}
      {orders.length > 1 && (
        <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E5D9C9] space-y-3">
          <h3 className="font-serif text-xs uppercase tracking-wider font-semibold text-[#332B27]">
            Found {orders.length} orders. Select to view details:
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {orders.map((o) => (
              <button
                key={o.id}
                onClick={() => setSelectedOrder(o)}
                className={`p-3 rounded-[6px] border text-left shrink-0 transition-all ${
                  selectedOrder?.id === o.id
                    ? "border-[#722F37] bg-[#F7F2E8] ring-1 ring-[#722F37]"
                    : "border-[#E5D9C9] bg-white hover:border-[#722F37]"
                }`}
              >
                <div className="font-mono text-xs font-bold text-[#332B27]">{o.id}</div>
                <div className="text-[11px] text-[#665A50]">{o.companyName}</div>
                <div className="text-xs font-bold text-[#722F37] mt-1">
                  ₹{o.totalAmount.toLocaleString("en-IN")} • <span className="capitalize">{o.status.toLowerCase().replace(/_/g, " ")}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Error state */}
      {errorMsg && (
        <div className="bg-red-50 p-6 rounded-[8px] border border-red-200 text-center max-w-md mx-auto space-y-1 text-xs">
          <AlertCircle className="w-5 h-5 text-red-600 mx-auto" />
          <h4 className="font-bold text-red-900">Consignment Not Found</h4>
          <p className="text-red-700 font-light">{errorMsg}</p>
        </div>
      )}

      {/* Render Selected Order Tracker */}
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
          <div className="w-8 h-8 border-2 border-[#722F37] border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
