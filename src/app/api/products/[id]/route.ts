
import { NextResponse } from "next/server";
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

// GET: Fetch one product
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { searchParams } = new URL(request.url);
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

    let productQuery = supabase
      .from("products")
      .select("*, companies(name)")
      .eq("id", params.id);

    if (!isAdmin) {
      productQuery = productQuery.or("is_active.eq.true,is_active.is.null");
    }

    const { data: product, error } = await productQuery.maybeSingle();

    if (error) {
      console.error("Product fetch error:", error);
      return NextResponse.json(
        { success: false, message: "Unable to fetch product" },
        { status: 500 }
      );
    }

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    let payout = null;

    if (isAdmin) {
      const { data: payoutData, error: payoutError } = await supabase
        .from("vendor_payout_accounts")
        .select("upi_id, bank_name")
        .eq("company_id", product.company_id)
        .maybeSingle();

      if (payoutError) {
        console.error("Payout account fetch error:", payoutError);
        return NextResponse.json(
          { success: false, message: "Unable to fetch vendor details" },
          { status: 500 }
        );
      }

      payout = payoutData;
    }

    return NextResponse.json({
      success: true,
      product: mapProduct(product, payout),
    });
  } catch (error) {
    console.error("GET /api/products/[id] error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

// PATCH: Update product (admin only)
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await requireAdmin();

    if (!auth.authorized) {
      return auth.response;
    }

    const body = await request.json();

    const allowedFields: Record<string, string> = {
      companyId: "company_id",
      title: "title",
      category: "category",
      subCategory: "sub_category",
      price: "price",
      originalPrice: "original_price",
      discountPercentage: "discount_percentage",
      stock: "stock",
      images: "images",
      description: "description",
      weaveDetails: "weave_details",
      dimensions: "dimensions",
      washCare: "wash_care",
      featured: "featured",
      isActive: "is_active",
    };

    const updates: Record<string, any> = {};

    for (const [key, column] of Object.entries(allowedFields)) {
      if (Object.prototype.hasOwnProperty.call(body, key)) {
        updates[column] = body[key];
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, message: "No valid fields provided" },
        { status: 400 }
      );
    }

    if (
      updates.title !== undefined &&
      (typeof updates.title !== "string" || !updates.title.trim())
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid product title" },
        { status: 400 }
      );
    }

    if (
      updates.price !== undefined &&
      (!Number.isFinite(Number(updates.price)) || Number(updates.price) < 0)
    ) {
      return NextResponse.json(
        { success: false, message: "Price must be zero or greater" },
        { status: 400 }
      );
    }

    if (
      updates.original_price !== undefined &&
      (!Number.isFinite(Number(updates.original_price)) ||
        Number(updates.original_price) < 0)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid original price" },
        { status: 400 }
      );
    }

    if (
      updates.stock !== undefined &&
      (!Number.isInteger(Number(updates.stock)) || Number(updates.stock) < 0)
    ) {
      return NextResponse.json(
        { success: false, message: "Stock must be a non-negative integer" },
        { status: 400 }
      );
    }

    if (
      updates.discount_percentage !== undefined &&
      (!Number.isFinite(Number(updates.discount_percentage)) ||
        Number(updates.discount_percentage) < 0 ||
        Number(updates.discount_percentage) > 100)
    ) {
      return NextResponse.json(
        { success: false, message: "Discount must be between 0 and 100" },
        { status: 400 }
      );
    }

    if (updates.images !== undefined) {
      if (
        !Array.isArray(updates.images) ||
        !updates.images.every(
          (image: any) => typeof image === "string" && image.trim()
        )
      ) {
        return NextResponse.json(
          { success: false, message: "Images must be an array of valid strings" },
          { status: 400 }
        );
      }
    }

    if (
      updates.weave_details !== undefined &&
      (updates.weave_details === null ||
        typeof updates.weave_details !== "object" ||
        Array.isArray(updates.weave_details))
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid weave details" },
        { status: 400 }
      );
    }

    if (updates.is_active !== undefined && typeof updates.is_active !== "boolean") {
      return NextResponse.json(
        { success: false, message: "isActive must be a boolean" },
        { status: 400 }
      );
    }

    if (
      updates.featured !== undefined &&
      typeof updates.featured !== "boolean"
    ) {
      return NextResponse.json(
        { success: false, message: "featured must be a boolean" },
        { status: 400 }
      );
    }

    if (updates.company_id !== undefined) {
      const { data: company, error: companyError } = await auth.supabase
        .from("companies")
        .select("id")
        .eq("id", updates.company_id)
        .eq("is_active", true)
        .maybeSingle();

      if (companyError || !company) {
        return NextResponse.json(
          { success: false, message: "Active company not found" },
          { status: 400 }
        );
      }
    }

    if (updates.title !== undefined) updates.title = String(updates.title).trim();
    if (updates.category !== undefined) updates.category = String(updates.category).trim();
    for (const nullableCol of ["sub_category", "description", "dimensions", "wash_care"]) {
      if (updates[nullableCol] !== undefined) {
        const val = updates[nullableCol];
        updates[nullableCol] = typeof val === "string" && val.trim() ? val.trim() : null;
      }
    }
    if (updates.price !== undefined) {
      updates.price = Math.round(Number(updates.price) * 100) / 100;
    }
    if (updates.original_price !== undefined) {
      updates.original_price = Math.round(Number(updates.original_price) * 100) / 100;
    }
    if (updates.discount_percentage !== undefined) {
      updates.discount_percentage =
        Math.round(Number(updates.discount_percentage) * 100) / 100;
    }
    if (updates.stock !== undefined) {
      updates.stock = Number(updates.stock);
    }
    updates.updated_at = new Date().toISOString();

    const { data: updatedProduct, error } = await auth.supabase
      .from("products")
      .update(updates)
      .eq("id", params.id)
      .select("*, companies(name)")
      .maybeSingle();

    if (error) {
      console.error("Product update error:", error);
      return NextResponse.json(
        { success: false, message: "Unable to update product" },
        { status: 500 }
      );
    }

    if (!updatedProduct) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    const { data: payout } = await auth.supabase
      .from("vendor_payout_accounts")
      .select("upi_id, bank_name")
      .eq("company_id", updatedProduct.company_id)
      .maybeSingle();

    return NextResponse.json({
      success: true,
      product: mapProduct(updatedProduct, payout),
    });
  } catch (error) {
    console.error("PATCH /api/products/[id] error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

// DELETE: Deactivate product (admin only)
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await requireAdmin();

    if (!auth.authorized) {
      return auth.response;
    }

    const { data: product, error } = await auth.supabase
      .from("products")
      .update({ is_active: false })
      .eq("id", params.id)
      .select("id")
      .maybeSingle();

    if (error) {
      console.error("Product deactivation error:", error);
      return NextResponse.json(
        { success: false, message: "Unable to deactivate product" },
        { status: 500 }
      );
    }

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product deactivated successfully",
    });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
