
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
    weaveDetails: {
      fabric: row.weave_details?.fabric || "",
      loomType: row.weave_details?.loomType || "",
      craftTimeDays: Number(row.weave_details?.craftTimeDays || 0),
      originState: row.weave_details?.originState || "",
      giCertified: Boolean(row.weave_details?.giCertified),
      artisanName: row.weave_details?.artisanName || "",
      zariType: row.weave_details?.zariType || "",
    },
    dimensions: row.dimensions || "",
    washCare: row.wash_care || "",
    featured: row.featured ?? false,
    isActive: row.is_active ?? true,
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

    if (!isAdmin) {
      dbQuery = dbQuery.or("is_active.eq.true,is_active.is.null");
    }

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
      discountPercentage: rawDiscountPercentage,
      stock,
      images,
      description,
      weaveDetails,
      dimensions,
      washCare,
      featured,
      isActive,
    } = body;

    const numericPrice = Number(price);
    const numericOriginalPrice =
      originalPrice === undefined ||
      originalPrice === null ||
      String(originalPrice).trim() === ""
        ? numericPrice
        : Number(originalPrice);

    const numericStock =
      stock === undefined || stock === null || String(stock).trim() === ""
        ? 0
        : Number(stock);

    const normalizedImages: string[] = Array.isArray(images)
      ? images
          .filter((image: unknown): image is string => typeof image === "string")
          .map((image) => image.trim())
          .filter(Boolean)
      : [];

    if (
      typeof companyId !== "string" ||
      !companyId.trim() ||
      typeof title !== "string" ||
      !title.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      !Number.isFinite(numericPrice) ||
      numericPrice < 0 ||
      !Number.isFinite(numericOriginalPrice) ||
      numericOriginalPrice < 0 ||
      !Number.isInteger(numericStock) ||
      numericStock < 0 ||
      (images !== undefined && !Array.isArray(images))
    ) {
      return NextResponse.json(
        { success: false, message: "Missing or invalid required product fields" },
        { status: 400 }
      );
    }

    let discountPercentage = 0;
    if (
      rawDiscountPercentage !== undefined &&
      rawDiscountPercentage !== null &&
      String(rawDiscountPercentage).trim() !== ""
    ) {
      const parsedDiscount = Number(rawDiscountPercentage);
      if (
        !Number.isFinite(parsedDiscount) ||
        parsedDiscount < 0 ||
        parsedDiscount > 100
      ) {
        return NextResponse.json(
          { success: false, message: "Discount percentage must be between 0 and 100" },
          { status: 400 }
        );
      }
      discountPercentage = Math.round(parsedDiscount * 100) / 100;
    } else if (numericOriginalPrice > numericPrice && numericOriginalPrice > 0) {
      discountPercentage =
        Math.round(
          ((numericOriginalPrice - numericPrice) / numericOriginalPrice) *
            10000
        ) / 100;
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

    const craftDays =
      weaveDetails?.craftTimeDays !== undefined &&
      weaveDetails?.craftTimeDays !== null &&
      String(weaveDetails.craftTimeDays).trim() !== ""
        ? Number(weaveDetails.craftTimeDays)
        : 0;

    if (!Number.isFinite(craftDays) || craftDays < 0) {
      return NextResponse.json(
        { success: false, message: "Craft time days must be 0 or greater" },
        { status: 400 }
      );
    }

    const cleanWeaveDetails: Record<string, any> = {
      fabric:
        typeof weaveDetails?.fabric === "string"
          ? weaveDetails.fabric.trim()
          : "",
      loomType:
        typeof weaveDetails?.loomType === "string"
          ? weaveDetails.loomType.trim()
          : "",
      craftTimeDays: craftDays,
      originState:
        typeof weaveDetails?.originState === "string"
          ? weaveDetails.originState.trim()
          : "",
      giCertified: Boolean(weaveDetails?.giCertified),
      artisanName:
        typeof weaveDetails?.artisanName === "string"
          ? weaveDetails.artisanName.trim()
          : "",
      zariType:
        typeof weaveDetails?.zariType === "string"
          ? weaveDetails.zariType.trim()
          : "",
    };

    const productRow = {
      id: `prod-${randomUUID()}`,
      company_id: companyId.trim(),
      title: title.trim(),
      category: category.trim(),
      sub_category:
        typeof subCategory === "string" && subCategory.trim()
          ? subCategory.trim()
          : null,
      price: Math.round(numericPrice * 100) / 100,
      original_price: Math.round(numericOriginalPrice * 100) / 100,
      discount_percentage: discountPercentage,
      stock: numericStock,
      images: normalizedImages,
      description:
        typeof description === "string" && description.trim()
          ? description.trim()
          : null,
      weave_details: cleanWeaveDetails,
      dimensions:
        typeof dimensions === "string" && dimensions.trim()
          ? dimensions.trim()
          : null,
      wash_care:
        typeof washCare === "string" && washCare.trim() ? washCare.trim() : null,
      featured: typeof featured === "boolean" ? featured : false,
      is_active: typeof isActive === "boolean" ? isActive : true,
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
