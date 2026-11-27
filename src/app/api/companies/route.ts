
import { NextResponse } from "next/server";
import { Company } from "@/types";
import { requireAdmin } from "@/lib/supabase/require-admin";
import { createClient } from "@/lib/supabase/server";

function mapCompany(row: any, payout?: any): Company {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    tagline: row.tagline || "",
    description: row.description || "",
    state: row.state || "",
    city: row.city || "",
    registeredYear: row.registered_year || 0,
    artisanCount: row.artisan_count || 0,
    rating: Number(row.rating || 0),
    reviewCount: row.review_count || 0,
    verified: row.verified ?? false,
    logo: row.logo || "",
    bannerImage: row.banner_image || "",
    specialties: row.specialties || [],
    bankDetails: {
      accountHolderName: payout?.account_holder_name || "",
      bankName: payout?.bank_name || "",
      accountNumber: payout?.account_number || "",
      ifsc: payout?.ifsc || "",
      upiId: payout?.upi_id || "",
      merchantCode: payout?.merchant_code || "",
    },
    contactPhone: row.contact_phone || "",
    contactEmail: row.contact_email || "",
    address: row.address || "",
  };
}

export async function GET(request: Request) {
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

    const { data: rows, error } = await supabase
      .from("companies")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Companies fetch error:", error);
      return NextResponse.json(
        { success: false, message: "Failed to fetch companies" },
        { status: 500 }
      );
    }

    const companyRows = rows || [];

    let payoutMap: Record<string, any> = {};

    if (isAdmin && companyRows.length > 0) {
      const adminAuth = await requireAdmin();

      if (!adminAuth.authorized) {
        return adminAuth.response;
      }

      const { data: payouts, error: payoutError } =
        await adminAuth.supabase
          .from("vendor_payout_accounts")
          .select("*");

      if (payoutError) {
        console.error("Payout accounts fetch error:", payoutError);
        return NextResponse.json(
          { success: false, message: "Failed to fetch payout details" },
          { status: 500 }
        );
      }

      for (const payout of payouts || []) {
        payoutMap[payout.company_id] = payout;
      }
    }

    const companies = companyRows.map((row) =>
      mapCompany(row, isAdmin ? payoutMap[row.id] : undefined)
    );

    return NextResponse.json({
      success: true,
      count: companies.length,
      companies,
    });
  } catch (error) {
    console.error("GET /api/companies error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch companies" },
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
      name,
      state,
      city,
      bankDetails,
      contactPhone,
      contactEmail,
    } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      !bankDetails ||
      typeof bankDetails.accountNumber !== "string" ||
      !bankDetails.accountNumber.trim() ||
      typeof bankDetails.upiId !== "string" ||
      !bankDetails.upiId.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Company name, account number and UPI ID are required",
        },
        { status: 400 }
      );
    }

    const slug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    if (!slug) {
      return NextResponse.json(
        { success: false, message: "Invalid company name" },
        { status: 400 }
      );
    }

    const companyId = `comp-${Date.now().toString(36)}`;

    const companyRow = {
      id: companyId,
      name: name.trim(),
      slug,
      tagline: body.tagline || "Authentic Handloom Crafts",
      description: body.description || "",
      state: state || "India",
      city: city || "",
      registered_year: Number(
        body.registeredYear || new Date().getFullYear()
      ),
      artisan_count: Number(body.artisanCount || 20),
      rating: 0,
      review_count: 0,
      verified: false,
      logo: body.logo || "",
      banner_image: body.bannerImage || "",
      specialties: body.specialties || ["Traditional Weaving"],
      contact_phone: contactPhone || "",
      contact_email: contactEmail || "",
      address: body.address || "",
      is_active: true,
    };

    const { data: createdCompany, error: companyError } =
      await auth.supabase
        .from("companies")
        .insert(companyRow)
        .select()
        .single();

    if (companyError) {
      console.error("Company creation error:", companyError);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to create company. Check whether its slug already exists.",
        },
        { status: 400 }
      );
    }

    const payoutRow = {
      company_id: companyId,
      account_holder_name:
        bankDetails.accountHolderName || name.trim(),
      bank_name: bankDetails.bankName || null,
      account_number: bankDetails.accountNumber.trim(),
      ifsc: bankDetails.ifsc || null,
      upi_id: bankDetails.upiId.trim(),
      merchant_code: bankDetails.merchantCode || null,
    };

    const { data: createdPayout, error: payoutError } =
      await auth.supabase
        .from("vendor_payout_accounts")
        .insert(payoutRow)
        .select()
        .single();

    if (payoutError) {
      console.error("Payout account creation error:", payoutError);

      // Roll back company creation if payout details cannot be saved.
      const { error: rollbackError } = await auth.supabase
        .from("companies")
        .delete()
        .eq("id", companyId);

      if (rollbackError) {
        console.error("Company rollback error:", rollbackError);
      }

      return NextResponse.json(
        {
          success: false,
          message: "Could not save payout details. Company creation was cancelled.",
        },
        { status: 500 }
      );
    }

    const company = mapCompany(createdCompany, createdPayout);

    return NextResponse.json(
      { success: true, company },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/companies error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to add company" },
      { status: 500 }
    );
  }
}
