"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Order } from "@/types";
import OrderTracker from "@/components/OrderTracker";
import {
  Truck,
  Search,
  Package,
  Calendar,
  AlertCircle,
  Building2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q") || "";

  const [query, setQuery] = useState(queryParam);
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSearch = async (searchStr: string) => {
    if (!searchStr.trim()) return;
    setLoading(true);
    setErrorMsg("");
    setSearched(true);

    try {
      const res = await fetch(`/api/orders/track?q=${encodeURIComponent(searchStr.trim())}`);
      const data = await res.json();

      if (data.success && data.orders && data.orders.length > 0) {
        setOrders(data.orders);
        setSelectedOrder(data.orders[0]);
      } else {
        setOrders([]);
        setSelectedOrder(null);
        setErrorMsg("No consignment found matching your search. Please check the Order ID or Phone number.");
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
      // Default to search the demo order so user sees the rich tracking immediately!
      setQuery("ORD-2026-8942");
      handleSearch("ORD-2026-8942");
    }
  }, [queryParam]);

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Search Header Banner */}
      <div className="bg-gradient-to-r from-handloom-900 via-handloom-800 to-handloom-950 p-8 sm:p-12 rounded-3xl text-white shadow-xl">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-goldenZari-400 rounded-full text-xs font-semibold backdrop-blur-md">
            <Truck className="w-4 h-4" /> Live Consignment Tracking
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Track Your Handloom Order
          </h1>
          <p className="text-xs sm:text-sm text-handloom-200 leading-relaxed max-w-xl mx-auto">
            View live inspection status, carrier dispatch (India Post / BlueDart), transit checkpoints, and verified UPI bank settlement proof.
          </p>

          {/* Search Bar */}
          <form onSubmit={onFormSubmit} className="pt-2 max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-2 bg-white/10 p-2 rounded-2xl border border-white/20 backdrop-blur-md">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Enter Order ID (ORD-2026-8942) or Phone Number..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white text-gray-900 placeholder-gray-500 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-goldenZari-400 font-medium"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-goldenZari-500 hover:bg-goldenZari-400 text-handloom-950 rounded-xl font-bold text-sm transition-colors shadow-md flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-handloom-950 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Track</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Sample Orders for quick testing */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-handloom-300">
            <span>Quick test samples:</span>
            <button
              onClick={() => {
                setQuery("ORD-2026-8942");
                handleSearch("ORD-2026-8942");
              }}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-[11px] transition-colors border border-white/10"
            >
              ORD-2026-8942 (In Transit)
            </button>
            <button
              onClick={() => {
                setQuery("ORD-2026-5510");
                handleSearch("ORD-2026-5510");
              }}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-[11px] transition-colors border border-white/10"
            >
              ORD-2026-5510 (Out for Delivery)
            </button>
          </div>
        </div>
      </div>

      {/* Multiple Orders Selector if phone search returned multiple */}
      {orders.length > 1 && (
        <div className="bg-white p-5 rounded-2xl border border-handloom-200 shadow-sm space-y-3">
          <h3 className="font-serif text-sm font-bold text-handloom-950">
            Found {orders.length} orders for your search. Select one to track:
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {orders.map((o) => (
              <button
                key={o.id}
                onClick={() => setSelectedOrder(o)}
                className={`p-3 rounded-xl border text-left shrink-0 transition-all ${
                  selectedOrder?.id === o.id
                    ? "border-handloom-700 bg-handloom-50 ring-2 ring-handloom-700/20"
                    : "border-gray-200 hover:border-handloom-300 bg-white"
                }`}
              >
                <div className="font-mono text-xs font-bold text-handloom-950">{o.id}</div>
                <div className="text-[11px] text-gray-500">{o.companyName}</div>
                <div className="text-xs font-bold text-handloom-800 mt-1">
                  ₹{o.totalAmount.toLocaleString("en-IN")} • <span className="capitalize">{o.status.toLowerCase().replace(/_/g, " ")}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Error state */}
      {errorMsg && (
        <div className="bg-red-50 p-6 rounded-2xl border border-red-200 text-center max-w-lg mx-auto space-y-2">
          <AlertCircle className="w-8 h-8 text-red-500 mx-auto" />
          <h4 className="font-bold text-sm text-red-900">Consignment Not Found</h4>
          <p className="text-xs text-red-700">{errorMsg}</p>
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
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-handloom-700 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}

