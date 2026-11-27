
import nextEnv from "@next/env";
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";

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
        throw new Error("Realtime is disabled for this migration");
      }
    },
  },
});

const db = JSON.parse(
  fs.readFileSync("./data/store.json", "utf8")
);

async function migrate() {
  console.log("Starting Handloom Hub catalog migration...");

  // 1. Companies
  const companies = db.companies.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    tagline: c.tagline || null,
    description: c.description || null,
    state: c.state || null,
    city: c.city || null,
    registered_year: c.registeredYear || null,
    artisan_count: c.artisanCount || 0,
    rating: c.rating || 0,
    review_count: c.reviewCount || 0,
    verified: c.verified ?? false,
    logo: c.logo || null,
    banner_image: c.bannerImage || null,
    specialties: c.specialties || [],
    contact_phone: c.contactPhone || null,
    contact_email: c.contactEmail || null,
    address: c.address || null,
    is_active: true,
  }));

  const { error: companyError } = await supabase
    .from("companies")
    .upsert(companies, { onConflict: "id" });

  if (companyError) throw companyError;

  console.log(`Companies migrated: ${companies.length}`);

  // 2. Vendor payout accounts
  const payouts = db.companies.map((c) => ({
    company_id: c.id,
    account_holder_name: c.bankDetails.accountHolderName,
    bank_name: c.bankDetails.bankName || null,
    account_number: c.bankDetails.accountNumber,
    ifsc: c.bankDetails.ifsc || null,
    upi_id: c.bankDetails.upiId,
    merchant_code: c.bankDetails.merchantCode || null,
  }));

  const { error: payoutError } = await supabase
    .from("vendor_payout_accounts")
    .upsert(payouts, { onConflict: "company_id" });

  if (payoutError) throw payoutError;

  console.log(`Payout accounts migrated: ${payouts.length}`);

  // 3. Products
  const products = db.products.map((p) => ({
    id: p.id,
    company_id: p.companyId,
    title: p.title,
    category: p.category,
    sub_category: p.subCategory || null,
    price: p.price,
    original_price: p.originalPrice,
    discount_percentage: p.discountPercentage || 0,
    stock: p.stock,
    images: p.images || [],
    description: p.description || null,
    weave_details: p.weaveDetails || {},
    dimensions: p.dimensions || null,
    wash_care: p.washCare || null,
    featured: p.featured || false,
    is_active: true,
    created_at: p.createdAt || new Date().toISOString(),
  }));

  const { error: productError } = await supabase
    .from("products")
    .upsert(products, { onConflict: "id" });

  if (productError) throw productError;

  console.log(`Products migrated: ${products.length}`);

  console.log("Catalog migration completed successfully!");
}

migrate().catch((error) => {
  console.error("Migration failed:", error.message || error);
  process.exitCode = 1;
});
