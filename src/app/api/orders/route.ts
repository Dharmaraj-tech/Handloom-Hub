
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/require-admin";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

type SupabaseClient = ReturnType<typeof createClient>;

function mapOrder(
  order: any,
  items: any[],
  payment: any,
  allocations: any[],
  shipments: any[],
  timeline: any[]
) {
  const mappedItems = items.map((item) => ({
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
    new Set(mappedItems.map((item) => item.companyId))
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

    // Legacy single-vendor fields retained for frontend compatibility.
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

    // No tracking details are fabricated at checkout.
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

    shipments: shipments.map((shipment) => ({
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

    vendorAllocations: allocations.map((allocation) => ({
      companyId: allocation.company_id,
      itemsSubtotal: Number(allocation.items_subtotal),
      shippingAmount: Number(allocation.shipping_amount),
      discountAmount: Number(allocation.discount_amount),
      allocatedAmount: Number(allocation.allocated_amount),
      platformFee: Number(allocation.platform_fee),
      settlementStatus: allocation.settlement_status,
    })),

    timeline: timeline.map((event) => ({
      status: event.status,
      title: event.title,
      description: event.description || "",
      location: event.location || "",
      timestamp: event.occurred_at,
      completed: event.completed,
    })),
  };
}

async function fetchOrderDetails(
  supabase: SupabaseClient,
  orderIds: string[]
) {
  if (orderIds.length === 0) return [];

  const [
    { data: orders, error: ordersError },
    { data: items, error: itemsError },
    { data: payments, error: paymentsError },
    { data: allocations, error: allocationsError },
    { data: shipments, error: shipmentsError },
    { data: timeline, error: timelineError },
  ] = await Promise.all([
    supabase
      .from("orders")
      .select("*")
      .in("id", orderIds)
      .order("created_at", { ascending: false }),

    supabase
      .from("order_items")
      .select("*")
      .in("order_id", orderIds),

    supabase
      .from("payments")
      .select("*")
      .in("order_id", orderIds),

    supabase
      .from("vendor_allocations")
      .select("*")
      .in("order_id", orderIds),

    supabase
      .from("shipments")
      .select("*")
      .in("order_id", orderIds),

    supabase
      .from("order_timeline")
      .select("*")
      .in("order_id", orderIds)
      .order("occurred_at", { ascending: true }),
  ]);

  const errors = [
    ordersError,
    itemsError,
    paymentsError,
    allocationsError,
    shipmentsError,
    timelineError,
  ];

  const failed = errors.find((error) => error);

  if (failed) {
    throw failed;
  }

  return (orders || []).map((order) =>
    mapOrder(
      order,
      (items || []).filter((item) => item.order_id === order.id),
      (payments || []).find((payment) => payment.order_id === order.id),
      (allocations || []).filter(
        (allocation) => allocation.order_id === order.id
      ),
      (shipments || []).filter(
        (shipment) => shipment.order_id === order.id
      ),
      (timeline || []).filter(
        (event) => event.order_id === order.id
      )
    )
  );
}

// =====================================================
// CHECKOUT VALIDATION HELPERS
// =====================================================

const MAX_CHECKOUT_BODY_BYTES = 16 * 1024;

type CheckoutItem = {
  productId: string;
  quantity: number;
};

type CheckoutCustomer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateCheckoutCustomer(
  value: unknown
): { customer: CheckoutCustomer } | { error: string } {
  if (!isRecord(value)) {
    return { error: "Invalid customer details" };
  }

  const requiredFields = [
    "name",
    "phone",
    "address",
    "city",
    "state",
    "pincode",
  ];

  for (const field of requiredFields) {
    if (
      typeof value[field] !== "string" ||
      !value[field].trim()
    ) {
      return { error: `${field} is required` };
    }
  }

  const name = (value.name as string).trim();
  const phone = (value.phone as string).trim();
  const address = (value.address as string).trim();
  const city = (value.city as string).trim();
  const state = (value.state as string).trim();
  const pincode = (value.pincode as string).trim();

  const email =
    typeof value.email === "string"
      ? value.email.trim()
      : "";

  if (name.length > 100) {
    return { error: "Name must not exceed 100 characters" };
  }

  if (address.length > 500) {
    return { error: "Address must not exceed 500 characters" };
  }

  if (city.length > 100 || state.length > 100) {
    return { error: "City or state name is too long" };
  }

  const normalizedPhone = phone.replace(/\D/g, "");

  if (
    normalizedPhone.length < 10 ||
    normalizedPhone.length > 15
  ) {
    return { error: "Enter a valid phone number" };
  }

  if (!/^\d{6}$/.test(pincode)) {
    return { error: "Enter a valid 6-digit pincode" };
  }

  if (email.length > 254) {
    return { error: "Email address is too long" };
  }

  if (email && !isValidEmail(email)) {
    return { error: "Enter a valid email address" };
  }

  return {
    customer: {
      name,
      email,
      phone,
      address,
      city,
      state,
      pincode,
    },
  };
}

function validateCheckoutItems(
  value: unknown
): { items: CheckoutItem[] } | { error: string } {
  if (
    !Array.isArray(value) ||
    value.length === 0 ||
    value.length > 50
  ) {
    return {
      error: "Your cart must contain between 1 and 50 items",
    };
  }

  const items: CheckoutItem[] = [];

  for (const item of value) {
    if (!isRecord(item)) {
      return { error: "Invalid cart item" };
    }

    const productId = item.productId;
    const quantity = item.quantity;

    if (
      typeof productId !== "string" ||
      !productId.trim() ||
      productId.trim().length > 100
    ) {
      return { error: "Invalid product ID" };
    }

    if (
      typeof quantity !== "number" ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1 ||
      quantity > 1000
    ) {
      return { error: "Invalid product quantity" };
    }

    items.push({
      productId: productId.trim(),
      quantity,
    });
  }

  return { items };
}

// =====================================================
// GET: ADMIN ORDER LISTING
// =====================================================

export async function GET(request: Request) {
  try {
    const auth = await requireAdmin();

    if (!auth.authorized) {
      return auth.response;
    }

    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId");

    let orderIds: string[] | null = null;

    if (companyId) {
      const { data: companyItems, error } = await auth.supabase
        .from("order_items")
        .select("order_id")
        .eq("company_id", companyId);

      if (error) throw error;

      orderIds = Array.from(
        new Set((companyItems || []).map((item) => item.order_id))
      );

      if (orderIds.length === 0) {
        return NextResponse.json({
          success: true,
          count: 0,
          orders: [],
        });
      }
    }

    let query = auth.supabase.from("orders").select("id");

    if (orderIds) {
      query = query.in("id", orderIds);
    }

    const { data: orderRows, error: orderError } = await query;

    if (orderError) throw orderError;

    const ids = (orderRows || []).map((order) => order.id);

    const orders = await fetchOrderDetails(auth.supabase, ids);

    return NextResponse.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("GET /api/orders error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch orders",
      },
      { status: 500 }
    );
  }
}

// =====================================================
// POST: GUEST OR CUSTOMER MULTI-VENDOR CHECKOUT
// =====================================================


export async function POST(request: Request) {
  try {
    const MAX_CHECKOUT_BODY_BYTES = 16 * 1024;

    // 1. Check request size.
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (
      Number.isFinite(contentLength) &&
      contentLength > MAX_CHECKOUT_BODY_BYTES
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Checkout request is too large",
        },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (
      new TextEncoder().encode(rawBody).length >
      MAX_CHECKOUT_BODY_BYTES
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Checkout request is too large",
        },
        { status: 413 }
      );
    }

    // 2. Parse JSON safely.
    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid checkout request",
        },
        { status: 400 }
      );
    }

    if (!isRecord(body)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid checkout request",
        },
        { status: 400 }
      );
    }

    // 3. Validate checkout request ID.
    const checkoutRequestId = body.checkoutRequestId;

    const uuidV4Regex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (
      typeof checkoutRequestId !== "string" ||
      !uuidV4Regex.test(checkoutRequestId)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid checkout request ID. Please refresh checkout and try again.",
        },
        { status: 400 }
      );
    }

    // 4. Validate customer information.
    const customerResult = validateCheckoutCustomer(
      body.customer
    );

    if ("error" in customerResult) {
      return NextResponse.json(
        {
          success: false,
          message: customerResult.error,
        },
        { status: 400 }
      );
    }

    // 5. Validate cart items.
    const itemsResult = validateCheckoutItems(body.items);

    if ("error" in itemsResult) {
      return NextResponse.json(
        {
          success: false,
          message: itemsResult.error,
        },
        { status: 400 }
      );
    }

    const { customer } = customerResult;
    const { items } = itemsResult;

    // 6. Call the new idempotent database function.
    const supabase = createAdminClient();

    const { data: result, error } = await supabase.rpc(
      "create_marketplace_order",
      {
        p_customer: customer,
        p_items: items,
        p_checkout_request_id: checkoutRequestId,
      }
    );

    if (error) {
      console.error("Checkout RPC failed:", {
        code: error.code,
        message: error.message,
      });

      return NextResponse.json(
        {
          success: false,
          message:
            "Unable to create your order. Please check your cart and try again.",
        },
        { status: 400 }
      );
    }

    if (!result?.success || !result?.orderId) {
      console.error(
        "Checkout RPC returned an unsuccessful result"
      );

      return NextResponse.json(
        {
          success: false,
          message: "Order creation failed. Please try again.",
        },
        { status: 500 }
      );
    }

    // 7. Retrieve the order.
    // This also retrieves the original order when the request
    // is a duplicate with the same checkout request ID.
    const orders = await fetchOrderDetails(
      supabase,
      [result.orderId]
    );

    if (orders.length === 0) {
      return NextResponse.json(
        {
          success: true,
          message:
            "Order created. Order details are being refreshed.",
          orderId: result.orderId,
          totalAmount: result.totalAmount,
          status: result.status,
        },
        {
          status: 201,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // 8. Return the existing frontend-compatible response.
    return NextResponse.json(
      {
        success: true,
        order: orders[0],
        paymentDetails: {
          totalAmount: result.totalAmount,
          currency: "INR",
          status: "PENDING",
          message: "Payment gateway integration is not enabled yet.",
        },
        idempotent: result.idempotent === true,
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error(
      "POST /api/orders failed:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your order. Please try again.",
      },
      { status: 500 }
    );
  }
}
