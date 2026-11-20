import fs from "fs";
import path from "path";
import { Company, Product, Order, OrderStatus } from "@/types";
import { initialCompanies, initialProducts, initialOrders } from "./initial-data";

interface DatabaseSchema {
  companies: Company[];
  products: Product[];
  orders: Order[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "store.json");

function ensureDbFile(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const defaultData: DatabaseSchema = {
        companies: initialCompanies,
        products: initialProducts,
        orders: initialOrders,
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), "utf8");
      return defaultData;
    }
    const content = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(content) as DatabaseSchema;
  } catch (err) {
    console.error("Error reading db file, using initial data:", err);
    return {
      companies: initialCompanies,
      products: initialProducts,
      orders: initialOrders,
    };
  }
}

function saveDb(data: DatabaseSchema): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing to DB file:", err);
  }
}

// ---------------- COMPANIES ----------------
export function getCompanies(): Company[] {
  const db = ensureDbFile();
  return db.companies;
}

export function getCompanyById(id: string): Company | undefined {
  const db = ensureDbFile();
  return db.companies.find((c) => c.id === id || c.slug === id);
}

export function addCompany(company: Company): Company {
  const db = ensureDbFile();
  db.companies.push(company);
  saveDb(db);
  return company;
}

export function updateCompany(id: string, updates: Partial<Company>): Company | null {
  const db = ensureDbFile();
  const index = db.companies.findIndex((c) => c.id === id);
  if (index === -1) return null;
  db.companies[index] = { ...db.companies[index], ...updates };
  saveDb(db);
  return db.companies[index];
}

// ---------------- PRODUCTS ----------------
export function getProducts(options?: {
  companyId?: string;
  category?: string;
  query?: string;
  state?: string;
}): Product[] {
  const db = ensureDbFile();
  let list = db.products;

  if (options?.companyId) {
    list = list.filter((p) => p.companyId === options.companyId);
  }
  if (options?.category && options.category !== "all") {
    list = list.filter((p) => p.category.toLowerCase() === options.category?.toLowerCase());
  }
  if (options?.state && options.state !== "all") {
    list = list.filter((p) => p.weaveDetails.originState.toLowerCase() === options.state?.toLowerCase());
  }
  if (options?.query) {
    const q = options.query.toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.companyName.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.weaveDetails.fabric.toLowerCase().includes(q)
    );
  }

  return list;
}

export function getProductById(id: string): Product | undefined {
  const db = ensureDbFile();
  return db.products.find((p) => p.id === id);
}

export function addProduct(product: Product): Product {
  const db = ensureDbFile();
  db.products.unshift(product);
  saveDb(db);
  return product;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const db = ensureDbFile();
  const index = db.products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  db.products[index] = { ...db.products[index], ...updates };
  saveDb(db);
  return db.products[index];
}

// ---------------- ORDERS ----------------
export function getOrders(companyId?: string): Order[] {
  const db = ensureDbFile();
  if (companyId) {
    return db.orders.filter((o) => o.companyId === companyId);
  }
  return db.orders;
}

export function getOrderById(id: string): Order | undefined {
  const db = ensureDbFile();
  const normalized = id.trim().toUpperCase();
  return db.orders.find((o) => o.id.toUpperCase() === normalized);
}

export function findOrdersByQuery(query: string): Order[] {
  const db = ensureDbFile();
  const q = query.trim().toLowerCase();
  return db.orders.filter(
    (o) =>
      o.id.toLowerCase().includes(q) ||
      o.customer.phone.replace(/\s+/g, "").includes(q.replace(/\s+/g, "")) ||
      o.customer.email.toLowerCase().includes(q) ||
      o.shipping.trackingNumber.toLowerCase().includes(q)
  );
}

export function createOrder(order: Order): Order {
  const db = ensureDbFile();
  db.orders.unshift(order);
  saveDb(db);
  return order;
}

export function updateOrderStatus(
  orderId: string,
  newStatus: OrderStatus,
  timelineEvent?: {
    title: string;
    description: string;
    location?: string;
  },
  shippingUpdates?: {
    carrier?: string;
    trackingNumber?: string;
    trackingUrl?: string;
    estimatedDeliveryDate?: string;
  }
): Order | null {
  const db = ensureDbFile();
  const order = db.orders.find((o) => o.id === orderId);
  if (!order) return null;

  order.status = newStatus;

  if (shippingUpdates) {
    order.shipping = {
      ...order.shipping,
      ...shippingUpdates,
    };
  }

  if (timelineEvent) {
    order.timeline.push({
      status: newStatus,
      title: timelineEvent.title,
      description: timelineEvent.description,
      location: timelineEvent.location,
      timestamp: new Date().toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      completed: true,
    });
  }

  saveDb(db);
  return order;
}

export function verifyOrderPayment(
  orderId: string,
  transactionRef: string
): Order | null {
  const db = ensureDbFile();
  const order = db.orders.find((o) => o.id === orderId);
  if (!order) return null;

  order.payment.status = "VERIFIED";
  order.payment.transactionRef = transactionRef;
  order.payment.paidAt = new Date().toISOString();
  order.status = "PAYMENT_CONFIRMED";

  // update timeline
  const existingConfirmed = order.timeline.find(
    (t) => t.status === "PAYMENT_CONFIRMED"
  );
  if (!existingConfirmed) {
    order.timeline.unshift({
      status: "PAYMENT_CONFIRMED",
      title: "Direct UPI Payment Credited",
      description: `Payment of ₹${order.totalAmount.toLocaleString(
        "en-IN"
      )} confirmed to ${order.payment.recipientName} (${
        order.payment.upiId
      }). UTR: ${transactionRef}`,
      location: order.payment.recipientBank,
      timestamp: new Date().toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      completed: true,
    });
  }

  saveDb(db);
  return order;
}
