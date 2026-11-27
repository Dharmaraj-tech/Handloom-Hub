
import nextEnv from "@next/env";
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import { createHash } from "node:crypto";

nextEnv.loadEnvConfig(process.cwd());

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secret = process.env.SUPABASE_SECRET_KEY;

if (!url || !secret) {
  throw new Error("Missing Supabase environment variables");
}

const supabase = createClient(url, secret, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
  realtime: {
    transport: class {
      constructor() {
        throw new Error("Realtime disabled during migration");
      }
    },
  },
});

const db = JSON.parse(
  fs.readFileSync("./data/store.json", "utf8")
);

// Generate repeatable UUIDs so rerunning the script
// does not create duplicate related records.
function stableUUID(value) {
  const hex = createHash("sha256")
    .update(value)
    .digest("hex")
    .slice(0, 32)
    .split("");

  hex[12] = "5";
  hex[16] = ((parseInt(hex[16], 16) & 3) | 8).toString(16);

  const s = hex.join("");

  return [
    s.slice(0, 8),
    s.slice(8, 12),
    s.slice(12, 16),
    s.slice(16, 20),
    s.slice(20),
  ].join("-");
}

function validDate(value, fallback) {
  if (!value) return fallback;

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? fallback
    : date.toISOString();
}

function dateOnly(value) {
  if (!value) return null;

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? null
    : date.toISOString().slice(0, 10);
}

async function upsert(table, rows, conflict) {
  if (!rows.length) return;

  const { error } = await supabase
    .from(table)
    .upsert(rows, { onConflict: conflict });

  if (error) {
    throw new Error(`${table}: ${error.message}`);
  }

  console.log(`${table}: ${rows.length} records migrated`);
}

async function migrateOrders() {
  console.log("Starting historical order migration...");

  const customers = [];
  const orders = [];
  const orderItems = [];
  const payments = [];
  const allocations = [];
  const shipments = [];
  const timeline = [];

  for (const order of db.orders) {
    const customerId = stableUUID(
      `customer:${order.id}`
    );

    const customer = order.customer || {};
    const items = order.items || [];

    if (!items.length) {
      throw new Error(`Order ${order.id} has no items`);
    }

    const companyIds = [
      ...new Set(items.map((item) => item.companyId)),
    ];

    if (companyIds.length !== 1) {
      throw new Error(
        `Order ${order.id} contains multiple vendors. Handle separately.`
      );
    }

    const companyId = companyIds[0];

    if (!db.companies.some((c) => c.id === companyId)) {
      throw new Error(
        `Company ${companyId} not found for ${order.id}`
      );
    }

    const createdAt = validDate(
      order.createdAt,
      new Date().toISOString()
    );

    const subtotal = items.reduce(
      (sum, item) =>
        sum + Number(item.price) * Number(item.quantity),
      0
    );

    const totalAmount = Number(order.totalAmount);

    if (
      !Number.isFinite(totalAmount) ||
      totalAmount < 0 ||
      !Number.isFinite(subtotal)
    ) {
      throw new Error(`Invalid amount in ${order.id}`);
    }

    // 1. Customer
    customers.push({
      id: customerId,
      full_name: customer.name || "Historical Guest",
      email: customer.email || null,
      phone: customer.phone || null,
    });

    // 2. Main order
    orders.push({
      id: order.id,
      customer_id: customerId,
      customer_name: customer.name || "Historical Guest",
      customer_email: customer.email || null,
      customer_phone: customer.phone || "",
      delivery_address: customer.address || "",
      delivery_city: customer.city || "",
      delivery_state: customer.state || "",
      delivery_pincode: customer.pincode || "",
      subtotal,
      shipping_total: Math.max(totalAmount - subtotal, 0),
      discount_total: 0,
      total_amount: totalAmount,
      currency: "INR",
      status: order.status,
      created_at: createdAt,
      updated_at: createdAt,
    });

    // 3. Order items
    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      orderItems.push({
        id: stableUUID(`order-item:${order.id}:${i}`),
        order_id: order.id,
        product_id: db.products.some(
          (p) => p.id === item.productId
        )
          ? item.productId
          : null,
        company_id: item.companyId,
        product_title: item.title,
        product_image: item.image || null,
        company_name_snapshot: item.companyName || null,
        unit_price: Number(item.price),
        quantity: Number(item.quantity),
      });
    }

    // 4. Payment
    const payment = order.payment || {};

    payments.push({
      id: stableUUID(`payment:${order.id}`),
      order_id: order.id,
      provider: "legacy_upi",
      amount: totalAmount,
      currency: "INR",
      payment_method: payment.method || "UPI",

      // Never trust the old local VERIFIED status
      // as independent proof of payment.
      status: "PENDING",

      // Preserve original information for reconciliation.
      legacy_status: payment.status || null,
      legacy_transaction_ref: payment.transactionRef || null,
      legacy_paid_at: payment.paidAt
        ? validDate(payment.paidAt, null)
        : null,
      created_at: createdAt,
      updated_at: createdAt,
    });

    // 5. Vendor allocation
    allocations.push({
      order_id: order.id,
      company_id: companyId,
      items_subtotal: subtotal,
      shipping_amount: Math.max(totalAmount - subtotal, 0),
      discount_amount: 0,
      allocated_amount: totalAmount,
      platform_fee: 0,
      settlement_status: "PENDING",
    });

    // 6. Shipment
    const shipmentId = stableUUID(
      `shipment:${order.id}:${companyId}`
    );

    const shipping = order.shipping || {};

    shipments.push({
      id: shipmentId,
      order_id: order.id,
      company_id: companyId,
      carrier: shipping.carrier || null,
      tracking_number: shipping.trackingNumber || null,
      tracking_url: shipping.trackingUrl || null,
      status: order.status,
      estimated_delivery_date: dateOnly(
        shipping.estimatedDeliveryDate
      ),
      dispatched_at: shipping.dispatchedDate
        ? validDate(shipping.dispatchedDate, null)
        : null,
      created_at: createdAt,
      updated_at: createdAt,
    });

    // 7. Timeline
    const events = order.timeline || [];

    for (let i = 0; i < events.length; i++) {
      const event = events[i];

      timeline.push({
        id: stableUUID(`timeline:${order.id}:${i}`),
        order_id: order.id,
        shipment_id: shipmentId,
        status: event.status || order.status,
        title: event.title || "Order update",
        description: event.description || null,
        location: event.location || null,
        completed: event.completed ?? false,
        occurred_at: validDate(
          event.timestamp,
          createdAt
        ),
      });
    }
  }

  // Insert parent records before dependent records.
  await upsert("customers", customers, "id");
  await upsert("orders", orders, "id");
  await upsert("order_items", orderItems, "id");
  await upsert("payments", payments, "order_id");
  await upsert(
    "vendor_allocations",
    allocations,
    "order_id,company_id"
  );
  await upsert("shipments", shipments, "id");
  await upsert("order_timeline", timeline, "id");

  console.log("--------------------------------");
  console.log("Historical order migration completed!");
  console.log("Orders:", orders.length);
  console.log("Customers:", customers.length);
  console.log("Order items:", orderItems.length);
  console.log("Payments:", payments.length);
  console.log("Vendor allocations:", allocations.length);
  console.log("Shipments:", shipments.length);
  console.log("Timeline events:", timeline.length);
  console.log("--------------------------------");
}

migrateOrders().catch((error) => {
  console.error("Order migration failed:", error.message || error);
  process.exitCode = 1;
});
