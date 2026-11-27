import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/require-admin";

const allowedStatuses = [
  "PREPARING",
  "DISPATCHED",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
] as const;

type AllowedStatus = (typeof allowedStatuses)[number];

async function getOrderDetails(supabase: any, orderId: string) {
  const [
    orderResult,
    itemsResult,
    paymentResult,
    shipmentsResult,
    allocationsResult,
    timelineResult,
  ] = await Promise.all([
    supabase.from("orders").select("*").eq("id", orderId).maybeSingle(),
    supabase.from("order_items").select("*").eq("order_id", orderId),
    supabase.from("payments").select("*").eq("order_id", orderId),
    supabase.from("shipments").select("*").eq("order_id", orderId),
    supabase.from("vendor_allocations").select("*").eq("order_id", orderId),
    supabase
      .from("order_timeline")
      .select("*")
      .eq("order_id", orderId)
      .order("occurred_at", { ascending: true }),
  ]);

  if (orderResult.error) throw orderResult.error;
  if (!orderResult.data) return null;

  const errors = [
    itemsResult.error,
    paymentResult.error,
    shipmentsResult.error,
    allocationsResult.error,
    timelineResult.error,
  ].filter(Boolean);

  if (errors.length > 0) throw errors[0];

  const order = orderResult.data;
  const items = itemsResult.data ?? [];
  const payment = paymentResult.data?.[0] ?? null;
  const shipments = shipmentsResult.data ?? [];
  const allocations = allocationsResult.data ?? [];
  const timeline = timelineResult.data ?? [];

  const mappedItems = items.map((item: any) => ({
    productId: item.product_id,
    title: item.product_title,
    image: item.product_image || "",
    price: Number(item.unit_price),
    quantity: item.quantity,
    companyId: item.company_id,
    companyName: item.company_name_snapshot || "",
    companyUpiId: "",
    companyBankName: "",
  }));

  const vendorIds = Array.from(
    new Set(mappedItems.map((item: any) => item.companyId))
  );

  return {
    id: order.id,
    createdAt: order.created_at,

    customer: {
      name: order.customer_name,
      email: order.customer_email || "",
      phone: order.customer_phone,
      address: order.delivery_address,
      city: order.delivery_city,
      state: order.delivery_state,
      pincode: order.delivery_pincode,
    },

    items: mappedItems,

    companyId: vendorIds.length === 1 ? vendorIds[0] : "",
    companyName:
      vendorIds.length === 1
        ? mappedItems[0]?.companyName || ""
        : vendorIds.length > 1
          ? "Multiple Vendors"
          : "",

    totalAmount: Number(order.total_amount),
    subtotal: Number(order.subtotal),
    shippingTotal: Number(order.shipping_total || 0),
    discountTotal: Number(order.discount_total || 0),

    payment: {
      method: payment?.payment_method || "",
      status: payment?.status || "PENDING",
      transactionRef: payment?.provider_payment_id || "",
      paidAt: payment?.paid_at || null,
    },

    status: order.status,

    shipping:
      shipments.length === 1
        ? {
            carrier: shipments[0].carrier || "",
            trackingNumber: shipments[0].tracking_number || "",
            trackingUrl: shipments[0].tracking_url || "",
            estimatedDeliveryDate:
              shipments[0].estimated_delivery_date || null,
          }
        : null,

    shipments: shipments.map((shipment: any) => ({
      id: shipment.id,
      companyId: shipment.company_id,
      carrier: shipment.carrier || "",
      trackingNumber: shipment.tracking_number || "",
      trackingUrl: shipment.tracking_url || "",
      status: shipment.status,
      estimatedDeliveryDate: shipment.estimated_delivery_date,
      dispatchedAt: shipment.dispatched_at,
      deliveredAt: shipment.delivered_at,
    })),

    vendorAllocations: allocations.map((allocation: any) => ({
      companyId: allocation.company_id,
      itemsSubtotal: Number(allocation.items_subtotal),
      shippingAmount: Number(allocation.shipping_amount),
      discountAmount: Number(allocation.discount_amount),
      allocatedAmount: Number(allocation.allocated_amount),
      platformFee: Number(allocation.platform_fee),
      settlementStatus: allocation.settlement_status,
    })),

    timeline: timeline.map((event: any) => ({
      status: event.status,
      title: event.title,
      description: event.description || "",
      location: event.location || "",
      timestamp: event.occurred_at,
      completed: event.completed,
    })),
  };
}

// GET: Retrieve one order (admin only).
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await requireAdmin();

    if (!auth.authorized) {
      return auth.response;
    }

    const order = await getOrderDetails(auth.supabase, params.id);

    if (!order) {
      return NextResponse.json(
        { success: false, message: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("GET /api/orders/[id] error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve order" },
      { status: 500 }
    );
  }
}

// PATCH: Update one vendor shipment and recalculate overall order status.
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await requireAdmin();

    if (!auth.authorized) {
      return auth.response;
    }

    let body: any;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON request body" },
        { status: 400 }
      );
    }

    if (
      typeof body.status !== "string" ||
      !allowedStatuses.includes(body.status as AllowedStatus)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "A valid vendor shipment status is required.",
        },
        { status: 400 }
      );
    }

    const shipping = body.shippingUpdates;

    if (
      !shipping ||
      typeof shipping !== "object" ||
      Array.isArray(shipping) ||
      typeof shipping.shipmentId !== "string" ||
      !shipping.shipmentId.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "A shipmentId is required. Select the vendor shipment you want to update.",
        },
        { status: 400 }
      );
    }

    const shipmentUpdates: Record<string, unknown> = {};

    const fieldMap: Record<string, string> = {
      carrier: "carrier",
      trackingNumber: "tracking_number",
      trackingUrl: "tracking_url",
      estimatedDeliveryDate: "estimated_delivery_date",
      dispatchedAt: "dispatched_at",
      deliveredAt: "delivered_at",
    };

    for (const [inputField, databaseField] of Object.entries(fieldMap)) {
      const value = shipping[inputField];

      if (value === undefined) continue;

      if (value !== null && typeof value !== "string") {
        return NextResponse.json(
          {
            success: false,
            message: `Invalid value for ${inputField}.`,
          },
          { status: 400 }
        );
      }

      if (typeof value === "string" && value.length > 500) {
        return NextResponse.json(
          {
            success: false,
            message: `${inputField} is too long.`,
          },
          { status: 400 }
        );
      }

      if (inputField === "trackingUrl" && value) {
        try {
          const parsedUrl = new URL(value);

          if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            throw new Error("Invalid protocol");
          }
        } catch {
          return NextResponse.json(
            {
              success: false,
              message: "Tracking URL must be a valid HTTP or HTTPS URL.",
            },
            { status: 400 }
          );
        }
      }

      if (
        inputField === "estimatedDeliveryDate" &&
        value &&
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Estimated delivery date must use YYYY-MM-DD format.",
          },
          { status: 400 }
        );
      }

      if (
        ["dispatchedAt", "deliveredAt"].includes(inputField) &&
        value &&
        Number.isNaN(Date.parse(value))
      ) {
        return NextResponse.json(
          {
            success: false,
            message: `${inputField} must be a valid date and time.`,
          },
          { status: 400 }
        );
      }

      shipmentUpdates[databaseField] = value;
    }

    const suppliedEvent =
      body.timelineEvent &&
      typeof body.timelineEvent === "object" &&
      !Array.isArray(body.timelineEvent)
        ? body.timelineEvent
        : {};

    const title =
      typeof suppliedEvent.title === "string"
        ? suppliedEvent.title.trim()
        : body.status.replaceAll("_", " ");

    const description =
      typeof suppliedEvent.description === "string"
        ? suppliedEvent.description.trim()
        : `Vendor shipment status updated to ${body.status.replaceAll("_", " ")}.`;

    const location =
      typeof suppliedEvent.location === "string"
        ? suppliedEvent.location.trim()
        : null;

    if (title.length > 150 || description.length > 1000) {
      return NextResponse.json(
        {
          success: false,
          message: "Timeline title or description is too long.",
        },
        { status: 400 }
      );
    }

    const { data: updateResult, error: updateError } =
      await auth.supabase.rpc("update_marketplace_order_and_shipment", {
        p_order_id: params.id,
        p_status: body.status,
        p_title: title,
        p_description: description,
        p_location: location,
        p_shipment_id: shipping.shipmentId.trim(),
        p_shipment_updates: shipmentUpdates,
      });

    if (updateError) {
      console.error("Transactional shipment update error:", updateError);

      const message = updateError.message || "";

      if (
        message.includes("Order not found") ||
        message.includes("Shipment not found")
      ) {
        return NextResponse.json(
          { success: false, message },
          { status: 404 }
        );
      }

      if (message.includes("Admin access required")) {
        return NextResponse.json(
          { success: false, message: "Admin access required" },
          { status: 403 }
        );
      }

      if (
        message.includes("not eligible") ||
        message.includes("cannot move backwards") ||
        message.includes("cannot move backwards") ||
        message.includes("not confirmed") ||
        message.includes("multiple vendor shipments") ||
        message.includes("Invalid shipment status")
      ) {
        return NextResponse.json(
          { success: false, message },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { success: false, message: "Unable to update vendor shipment" },
        { status: 500 }
      );
    }

    if (!updateResult?.success) {
      return NextResponse.json(
        { success: false, message: "Shipment update failed" },
        { status: 500 }
      );
    }

    const updatedOrder = await getOrderDetails(
      auth.supabase,
      params.id
    );

    if (!updatedOrder) {
      return NextResponse.json(
        {
          success: false,
          message: "Shipment updated, but order details could not be retrieved.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Vendor shipment updated successfully",
      result: updateResult,
      order: updatedOrder,
    });
  } catch (error) {
    console.error("PATCH /api/orders/[id] error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to update vendor shipment" },
      { status: 500 }
    );
  }
}