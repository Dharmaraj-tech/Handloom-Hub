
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
    isActive: row.is_active ?? true,
  } as Company & { isActive: boolean };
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

    let query = supabase
      .from("companies")
      .select("*")
      .order("created_at", { ascending: false });

    if (!isAdmin) {
      query = query.or("is_active.eq.true,is_active.is.null");
    }

    const { data: rows, error } = await query;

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
      const { data: payouts, error: payoutError } = await supabase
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
      slug: requestedSlug,
      tagline,
      description,
      state,
      city,
      registeredYear,
      artisanCount,
      verified,
      logo,
      bannerImage,
      specialties,
      bankDetails,
      contactPhone,
      contactEmail,
      address,
      isActive,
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

    const rawSlugSource =
      typeof requestedSlug === "string" && requestedSlug.trim()
        ? requestedSlug
        : name;

    const slug = rawSlugSource
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    if (!slug) {
      return NextResponse.json(
        { success: false, message: "Invalid company name or slug" },
        { status: 400 }
      );
    }

    const parsedYear =
      registeredYear !== undefined &&
      registeredYear !== null &&
      String(registeredYear).trim() !== ""
        ? Number(registeredYear)
        : null;

    if (
      parsedYear !== null &&
      (!Number.isInteger(parsedYear) ||
        parsedYear < 1800 ||
        parsedYear > new Date().getFullYear() + 1)
    ) {
      return NextResponse.json(
        { success: false, message: "Enter a valid registered year" },
        { status: 400 }
      );
    }

    const parsedArtisans =
      artisanCount !== undefined &&
      artisanCount !== null &&
      String(artisanCount).trim() !== ""
        ? Number(artisanCount)
        : 0;

    if (!Number.isInteger(parsedArtisans) || parsedArtisans < 0) {
      return NextResponse.json(
        { success: false, message: "Artisan count must be 0 or greater" },
        { status: 400 }
      );
    }

    const normalizedSpecialties: string[] = Array.isArray(specialties)
      ? specialties
          .filter((item: unknown): item is string => typeof item === "string")
          .map((item) => item.trim())
          .filter(Boolean)
      : typeof specialties === "string"
        ? specialties
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        : [];

    const companyId = `comp-${Date.now().toString(36)}`;

    const companyRow = {
      id: companyId,
      name: name.trim(),
      slug,
      tagline: typeof tagline === "string" && tagline.trim() ? tagline.trim() : null,
      description:
        typeof description === "string" && description.trim()
          ? description.trim()
          : null,
      state: typeof state === "string" && state.trim() ? state.trim() : null,
      city: typeof city === "string" && city.trim() ? city.trim() : null,
      registered_year: parsedYear,
      artisan_count: parsedArtisans,
      rating: 0,
      review_count: 0,
      verified: typeof verified === "boolean" ? verified : false,
      logo: typeof logo === "string" && logo.trim() ? logo.trim() : null,
      banner_image:
        typeof bannerImage === "string" && bannerImage.trim()
          ? bannerImage.trim()
          : null,
      specialties: normalizedSpecialties,
      contact_phone:
        typeof contactPhone === "string" && contactPhone.trim()
          ? contactPhone.trim()
          : null,
      contact_email:
        typeof contactEmail === "string" && contactEmail.trim()
          ? contactEmail.trim()
          : null,
      address:
        typeof address === "string" && address.trim() ? address.trim() : null,
      is_active: typeof isActive === "boolean" ? isActive : true,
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
