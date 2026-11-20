"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Order } from "@/types";
import OrderTracker from "@/components/OrderTracker";
import { ArrowLeft } from "lucide-react";

export default function OrderConfirmationPage() {
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const res = await fetch(`/api/orders/${params.id}`);
        const data = await res.json();
        if (data.success && data.order) {
          setOrder(data.order);
        }
      } catch (err) {
        console.error("Failed to load order", err);
      } finally {
        setLoading(false);
      }
    }
    if (params.id) {
      fetchOrder();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F7F2E8]">
        <div className="w-8 h-8 border-2 border-[#722F37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-xl mx-auto py-24 text-center px-4 bg-[#F7F2E8]">
        <h2 className="font-serif text-2xl font-bold text-[#332B27]">Order Not Found</h2>
        <p className="text-xs text-[#665A50] mt-2">Could not locate order #{params.id}.</p>
        <Link
          href="/track-order"
          className="mt-6 inline-block px-6 py-2.5 bg-[#722F37] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold"
        >
          Track another consignment
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 bg-[#F7F2E8]">
      <div>
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#722F37] hover:underline mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Catalog
        </Link>
      </div>

      <OrderTracker order={order} />
    </div>
  );
}
