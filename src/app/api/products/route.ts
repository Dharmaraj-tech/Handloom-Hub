import { NextResponse } from "next/server";
import { getProducts, addProduct } from "@/lib/db";
import { Product } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId") || undefined;
    const category = searchParams.get("category") || undefined;
    const state = searchParams.get("state") || undefined;
    const query = searchParams.get("query") || undefined;

    const scope = searchParams.get("scope");
    const rawProducts = getProducts({ companyId, category, state, query });

    if (scope === "admin" || scope === "vendor") {
      return NextResponse.json({ success: true, count: rawProducts.length, products: rawProducts });
    }

    // Hide bank and UPI details for customer
    const products = rawProducts.map((p) => ({
      ...p,
      companyUpiId: "",
      companyBankName: "",
    }));

    return NextResponse.json({ success: true, count: products.length, products });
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
    const body = await request.json();
    const {
      companyId,
      companyName,
      companyUpiId,
      companyBankName,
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

    if (!companyId || !title || !price || !images || !images.length) {
      return NextResponse.json(
        { success: false, message: "Missing required product fields" },
        { status: 400 }
      );
    }

    const newProduct: Product = {
      id: `prod-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      companyId,
      companyName: companyName || "Handloom Artisan Society",
      companyUpiId: companyUpiId || "artisan@upi",
      companyBankName: companyBankName || "Bank of India",
      title,
      category: category || "saree",
      subCategory: subCategory || "Traditional Handloom",
      price: Number(price),
      originalPrice: Number(originalPrice || price),
      discountPercentage: originalPrice && originalPrice > price
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0,
      stock: Number(stock || 1),
      images: Array.isArray(images) ? images : [images],
      description: description || "",
      weaveDetails: {
        fabric: weaveDetails?.fabric || "100% Pure Handloom",
        loomType: weaveDetails?.loomType || "Traditional Loom",
        craftTimeDays: Number(weaveDetails?.craftTimeDays || 10),
        originState: weaveDetails?.originState || "India",
        giCertified: Boolean(weaveDetails?.giCertified),
        artisanName: weaveDetails?.artisanName || "Master Artisan",
        zariType: weaveDetails?.zariType || undefined,
      },
      dimensions: dimensions || "Standard Dimensions",
      washCare: washCare || "Dry Clean Recommended",
      featured: Boolean(body.featured),
      createdAt: new Date().toISOString(),
    };

    const created = addProduct(newProduct);
    return NextResponse.json({ success: true, product: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create product" },
      { status: 500 }
    );
  }
}
