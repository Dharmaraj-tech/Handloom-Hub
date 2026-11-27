
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { requireAdmin } from "@/lib/supabase/require-admin";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

function mapProduct(row: any, payout?: any) {
  const company = row.companies || {};

  return {
    id: row.id,
    companyId: row.company_id,
    companyName: company.name || "",
    companyUpiId: payout?.upi_id || "",
    companyBankName: payout?.bank_name || "",
    title: row.title,
    category: row.category,
    subCategory: row.sub_category || "",
    price: Number(row.price),
    originalPrice: Number(row.original_price),
    discountPercentage: Number(row.discount_percentage || 0),
    stock: row.stock,
    images: row.images || [],
    description: row.description || "",
    weaveDetails: row.weave_details || {},
    dimensions: row.dimensions || "",
    washCare: row.wash_care || "",
    featured: row.featured ?? false,
    createdAt: row.created_at,
  };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const companyId = searchParams.get("companyId");
    const category = searchParams.get("category");
    const state = searchParams.get("state");
    const search = searchParams.get("query")?.trim().toLowerCase();
    const scope = searchParams.get("scope");

    if (scope === "vendor") {
      return NextResponse.json(
        { success: false, message: "Vendor access is not configured" },
        { status: 403 }
      );
    }

    let supabase;
    let isAdmin = false;

    if (scope === "admin") {
      const auth = await requireAdmin();

      if (!auth.authorized) {
        return auth.response;
      }

      supabase = auth.supabase;
      isAdmin = true;
    } else {
      supabase = createClient();
    }

    let dbQuery = supabase
      .from("products")
      .select("*, companies(name)")
      .order("created_at", { ascending: false });

    if (companyId) {
      dbQuery = dbQuery.eq("company_id", companyId);
    }

    if (category && category !== "all") {
      dbQuery = dbQuery.ilike("category", category);
    }

    if (state && state !== "all") {
      dbQuery = dbQuery.ilike(
        "weave_details->>originState",
        state
      );
    }

    const { data: rows, error } = await dbQuery;

    if (error) {
      console.error("Products fetch error:", error);

      return NextResponse.json(
        { success: false, message: "Failed to fetch products" },
        { status: 500 }
      );
    }

    let payoutMap: Record<string, any> = {};

    if (isAdmin && rows && rows.length > 0) {
      const companyIds = [
        ...Array.from(new Set(rows.map((row: any) => row.company_id))),
      ];

      const { data: payouts, error: payoutError } = await supabase
        .from("vendor_payout_accounts")
        .select("company_id, upi_id, bank_name")
        .in("company_id", companyIds);

      if (payoutError) {
        console.error("Product payout lookup error:", payoutError);

        return NextResponse.json(
          { success: false, message: "Failed to fetch product payout details" },
          { status: 500 }
        );
      }

      for (const payout of payouts || []) {
        payoutMap[payout.company_id] = payout;
      }
    }

    let products = (rows || []).map((row: any) =>
      mapProduct(
        row,
        isAdmin ? payoutMap[row.company_id] : undefined
      )
    );

    // Apply search without exposing payout information.
    if (search) {
      products = products.filter((product: any) => {
        const searchableText = [
          product.title,
          product.description,
          product.companyName,
          product.subCategory,
          product.weaveDetails?.fabric,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(search);
      });
    }

    return NextResponse.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("GET /api/products error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const auth = await requireAdmin();

    if (!auth.authorized) {
      return auth.response;
    }

    const body = await request.json();

    const {
      companyId,
      title,
      category,
      subCategory,
      price,
      originalPrice,
      stock,
      images,
      description,
      weaveDetails,
      dimensions,
      washCare,
    } = body;

    const numericPrice = Number(price);
    const numericOriginalPrice =
      originalPrice === undefined || originalPrice === null
        ? numericPrice
        : Number(originalPrice);

    const numericStock =
      stock === undefined || stock === null
        ? 1
        : Number(stock);

    if (
      typeof companyId !== "string" ||
      !companyId.trim() ||
      typeof title !== "string" ||
      !title.trim() ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0 ||
      !Number.isFinite(numericOriginalPrice) ||
      numericOriginalPrice < 0 ||
      !Number.isInteger(numericStock) ||
      numericStock < 0 ||
      !Array.isArray(images) ||
      images.length === 0 ||
      !images.every((image: unknown) => typeof image === "string")
    ) {
      return NextResponse.json(
        { success: false, message: "Missing or invalid required product fields" },
        { status: 400 }
      );
    }

    // Verify that the selected company exists and is active.
    const { data: company, error: companyError } = await auth.supabase
      .from("companies")
      .select("id, name")
      .eq("id", companyId)
      .eq("is_active", true)
      .maybeSingle();

    if (companyError) {
      console.error("Product company lookup error:", companyError);

      return NextResponse.json(
        { success: false, message: "Unable to verify company" },
        { status: 500 }
      );
    }

    if (!company) {
      return NextResponse.json(
        { success: false, message: "Company not found or inactive" },
        { status: 400 }
      );
    }

    const discountPercentage =
      numericOriginalPrice > numericPrice
        ? Math.round(
            ((numericOriginalPrice - numericPrice) /
              numericOriginalPrice) *
              100
          )
        : 0;

    const productRow = {
      id: `prod-${randomUUID()}`,
      company_id: companyId,
      title: title.trim(),
      category: category || "saree",
      sub_category: subCategory || "Traditional Handloom",
      price: numericPrice,
      original_price: numericOriginalPrice,
      discount_percentage: discountPercentage,
      stock: numericStock,
      images,
      description: description || "",
      weave_details: {
        fabric: weaveDetails?.fabric || "100% Pure Handloom",
        loomType: weaveDetails?.loomType || "Traditional Loom",
        craftTimeDays: Number(weaveDetails?.craftTimeDays || 10),
        originState: weaveDetails?.originState || "India",
        giCertified: Boolean(weaveDetails?.giCertified),
        artisanName: weaveDetails?.artisanName || "Master Artisan",
        zariType: weaveDetails?.zariType || "",
      },
      dimensions: dimensions || "Standard Dimensions",
      wash_care: washCare || "Dry Clean Recommended",
      featured: Boolean(body.featured),
      is_active: true,
    };

    const { data: created, error } = await auth.supabase
      .from("products")
      .insert(productRow)
      .select("*, companies(name)")
      .single();

    if (error) {
      console.error("Product creation error:", error);

      return NextResponse.json(
        { success: false, message: "Failed to create product" },
        { status: 500 }
      );
    }

    const { data: payout } = await auth.supabase
      .from("vendor_payout_accounts")
      .select("upi_id, bank_name")
      .eq("company_id", companyId)
      .maybeSingle();

    return NextResponse.json(
      {
        success: true,
        product: mapProduct(created, payout),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/products error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to create product" },
      { status: 500 }
    );
  }
}
