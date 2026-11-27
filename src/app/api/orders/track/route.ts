
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function normalizePhone(phone: string) {
  return phone.replace(/\D/g, "");
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const orderId = searchParams.get("orderId")?.trim();
    const phone = searchParams.get("phone")?.trim();

    if (!orderId || !phone) {
      return NextResponse.json(
        {
          success: false,
          message: "Order ID and registered phone number are required",
        },
        { status: 400 }
      );
    }

    const normalizedOrderId = orderId.toUpperCase();
    const normalizedPhone = normalizePhone(phone);

    if (
      orderId.length > 50 ||
      !/^[a-zA-Z0-9_-]+$/.test(orderId) ||
      normalizedPhone.length < 10 ||
      normalizedPhone.length > 15
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid order ID or phone number",
        },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    // Exact order ID lookup.
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select("id, customer_phone, created_at, total_amount, status")
      .eq("id", normalizedOrderId)
      .maybeSingle();

    if (orderError) {
      console.error("Order tracking lookup error:", orderError.message);

      return NextResponse.json(
        {
          success: false,
          message: "Unable to retrieve order details",
        },
        { status: 500 }
      );
    }

    // Verify the registered phone before retrieving order details.
    if (
      !order ||
      normalizePhone(order.customer_phone || "") !== normalizedPhone
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "No matching order found. Check your order ID and phone number.",
        },
        { status: 404 }
      );
    }

    const [
      { data: items, error: itemsError },
      { data: shipments, error: shipmentsError },
      { data: timeline, error: timelineError },
      { data: payment, error: paymentError },
    ] = await Promise.all([
      supabase
        .from("order_items")
        .select(
          "product_id, product_title, product_image, unit_price, quantity"
        )
        .eq("order_id", order.id),

      supabase
        .from("shipments")
        .select(
          "id, carrier, tracking_number, tracking_url, status, estimated_delivery_date, dispatched_at, delivered_at"
        )
        .eq("order_id", order.id)
        .order("created_at", { ascending: true }),

      // Fetch the latest 100 timeline events.
      supabase
        .from("order_timeline")
        .select(
          "id, status, title, description, location, completed, occurred_at"
        )
        .eq("order_id", order.id)
        .order("occurred_at", { ascending: false })
        .limit(100),

      supabase
        .from("payments")
        .select("payment_method, status")
        .eq("order_id", order.id)
        .maybeSingle(),
    ]);

    if (itemsError || shipmentsError || timelineError || paymentError) {
      console.error("Order tracking details retrieval failed:", {
        itemsError: itemsError?.message,
        shipmentsError: shipmentsError?.message,
        timelineError: timelineError?.message,
        paymentError: paymentError?.message,
      });

      return NextResponse.json(
        {
          success: false,
          message: "Unable to retrieve tracking details",
        },
        { status: 500 }
      );
    }

    // Reverse newest-first results for chronological display.
    const mappedTimeline = [...(timeline || [])]
      .reverse()
      .map((event) => ({
        id: event.id,
        status: event.status,
        title: event.title,
        description: event.description,
        location: event.location,
        completed: event.completed,
        date: event.occurred_at,
      }));

    const mappedItems = (items || []).map((item) => ({
      productId: item.product_id,
      title: item.product_title,
      image: item.product_image,
      price: Number(item.unit_price),
      quantity: item.quantity,
    }));

    const mappedShipments = (shipments || []).map((shipment) => ({
      id: shipment.id,
      carrier: shipment.carrier,
      trackingNumber: shipment.tracking_number,
      trackingUrl: shipment.tracking_url,
      status: shipment.status,
      estimatedDeliveryDate: shipment.estimated_delivery_date,
      dispatchedDate: shipment.dispatched_at,
      deliveredDate: shipment.delivered_at,
    }));

    const trackingOrder = {
      id: order.id,
      createdAt: order.created_at,
      items: mappedItems,
      totalAmount: Number(order.total_amount),
      status: order.status,
      shipping: mappedShipments[0] || null,
      shipments: mappedShipments,
      timeline: mappedTimeline,
      payment: {
        method: payment?.payment_method || null,
        status: payment?.status || "PENDING",
      },
    };

    return NextResponse.json(
      {
        success: true,
        order: trackingOrder,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error(
      "GET /api/orders/track failed:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return NextResponse.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 }
    );
  }
}
