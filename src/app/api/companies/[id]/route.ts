
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/require-admin";

type RouteContext = {
  params: { id: string };
};

function mapCompany(company: any, payout?: any, includeBankDetails = false) {
  return {
    id: company.id,
    name: company.name,
    slug: company.slug,
    tagline: company.tagline,
    description: company.description,
    state: company.state,
    city: company.city,
    registeredYear: company.registered_year,
    artisanCount: company.artisan_count,
    rating: company.rating,
    reviewCount: company.review_count,
    verified: company.verified,
    logo: company.logo,
    bannerImage: company.banner_image,
    specialties: company.specialties || [],
    contactPhone: company.contact_phone,
    contactEmail: company.contact_email,
    address: company.address,
    isActive: company.is_active,
    createdAt: company.created_at,
    updatedAt: company.updated_at,
    bankDetails: includeBankDetails
      ? {
          accountHolderName: payout?.account_holder_name || "",
          bankName: payout?.bank_name || "",
          accountNumber: payout?.account_number || "",
          ifsc: payout?.ifsc || "",
          upiId: payout?.upi_id || "",
          merchantCode: payout?.merchant_code || "",
        }
      : {
          accountHolderName: "",
          bankName: "",
          accountNumber: "",
          ifsc: "",
          upiId: "",
          merchantCode: "",
        },
  };
}

const companyFieldMap: Record<string, string> = {
  name: "name",
  slug: "slug",
  tagline: "tagline",
  description: "description",
  state: "state",
  city: "city",
  registeredYear: "registered_year",
  artisanCount: "artisan_count",
  rating: "rating",
  reviewCount: "review_count",
  verified: "verified",
  logo: "logo",
  bannerImage: "banner_image",
  specialties: "specialties",
  contactPhone: "contact_phone",
  contactEmail: "contact_email",
  address: "address",
  isActive: "is_active",
};

const payoutFieldMap: Record<string, string> = {
  accountHolderName: "account_holder_name",
  bankName: "bank_name",
  accountNumber: "account_number",
  ifsc: "ifsc",
  upiId: "upi_id",
  merchantCode: "merchant_code",
};

export async function GET(request: Request, { params }: RouteContext) {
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

    if (scope === "admin") {
      const auth = await requireAdmin();

      if (!auth.authorized) {
        return auth.response;
      }

      supabase = auth.supabase;
    } else {
      supabase = createClient();
    }

    const { data: company, error } = await supabase
      .from("companies")
      .select("*")
      .eq("id", params.id)
      .maybeSingle();

    if (error) {
      console.error("Company fetch error:", error);
      return NextResponse.json(
        { success: false, message: "Unable to fetch company" },
        { status: 500 }
      );
    }

    if (!company) {
      return NextResponse.json(
        { success: false, message: "Company not found" },
        { status: 404 }
      );
    }

    let payout = null;

    if (scope === "admin") {
      const { data, error: payoutError } = await supabase
        .from("vendor_payout_accounts")
        .select("*")
        .eq("company_id", params.id)
        .maybeSingle();

      if (payoutError) {
        console.error("Company payout fetch error:", payoutError);
        return NextResponse.json(
          { success: false, message: "Unable to fetch company payout details" },
          { status: 500 }
        );
      }

      payout = data;
    }

    return NextResponse.json({
      success: true,
      company: mapCompany(company, payout, scope === "admin"),
    });
  } catch (error) {
    console.error("GET /api/companies/[id] error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const auth = await requireAdmin();

    if (!auth.authorized) {
      return auth.response;
    }

    const body = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid update data" },
        { status: 400 }
      );
    }

    const companyUpdates: Record<string, any> = {};

    for (const [key, column] of Object.entries(companyFieldMap)) {
      if (Object.prototype.hasOwnProperty.call(body, key)) {
        companyUpdates[column] = body[key];
      }
    }

    // Normalize company column values for PostgreSQL types and constraints.
    if (companyUpdates.name !== undefined) {
      if (typeof companyUpdates.name !== "string" || !companyUpdates.name.trim()) {
        return NextResponse.json(
          { success: false, message: "Company name is required" },
          { status: 400 }
        );
      }
      companyUpdates.name = companyUpdates.name.trim();
    }

    if (companyUpdates.slug !== undefined) {
      const normalizedSlug = String(companyUpdates.slug || companyUpdates.name || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      if (!normalizedSlug) {
        return NextResponse.json(
          { success: false, message: "Invalid company slug" },
          { status: 400 }
        );
      }
      companyUpdates.slug = normalizedSlug;
    }

    if (companyUpdates.registered_year !== undefined) {
      const rawYear = companyUpdates.registered_year;
      if (rawYear === null || String(rawYear).trim() === "" || Number(rawYear) === 0) {
        companyUpdates.registered_year = null;
      } else {
        const parsedYear = Number(rawYear);
        if (
          !Number.isInteger(parsedYear) ||
          parsedYear < 1800 ||
          parsedYear > new Date().getFullYear() + 1
        ) {
          return NextResponse.json(
            { success: false, message: "Enter a valid registered year" },
            { status: 400 }
          );
        }
        companyUpdates.registered_year = parsedYear;
      }
    }

    if (companyUpdates.artisan_count !== undefined) {
      const rawArtisans = companyUpdates.artisan_count;
      if (rawArtisans === null || String(rawArtisans).trim() === "") {
        companyUpdates.artisan_count = 0;
      } else {
        const parsedArtisans = Number(rawArtisans);
        if (!Number.isInteger(parsedArtisans) || parsedArtisans < 0) {
          return NextResponse.json(
            { success: false, message: "Artisan count must be 0 or greater" },
            { status: 400 }
          );
        }
        companyUpdates.artisan_count = parsedArtisans;
      }
    }

    if (companyUpdates.specialties !== undefined) {
      companyUpdates.specialties = Array.isArray(companyUpdates.specialties)
        ? companyUpdates.specialties
            .filter((item: unknown): item is string => typeof item === "string")
            .map((item) => item.trim())
            .filter(Boolean)
        : typeof companyUpdates.specialties === "string"
          ? companyUpdates.specialties
              .split(",")
              .map((item: string) => item.trim())
              .filter(Boolean)
          : [];
    }

    for (const nullableCol of [
      "tagline",
      "description",
      "state",
      "city",
      "logo",
      "banner_image",
      "contact_phone",
      "contact_email",
      "address",
    ]) {
      if (companyUpdates[nullableCol] !== undefined) {
        const val = companyUpdates[nullableCol];
        companyUpdates[nullableCol] =
          typeof val === "string" && val.trim() ? val.trim() : null;
      }
    }

    const payoutUpdates: Record<string, any> = {};
    const bankDetails = body.bankDetails;

    if (bankDetails !== undefined) {
      if (
        !bankDetails ||
        typeof bankDetails !== "object" ||
        Array.isArray(bankDetails)
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid bank details" },
          { status: 400 }
        );
      }

      for (const [key, column] of Object.entries(payoutFieldMap)) {
        if (Object.prototype.hasOwnProperty.call(bankDetails, key)) {
          const val = bankDetails[key];
          payoutUpdates[column] =
            typeof val === "string" ? val.trim() : val ?? "";
        }
      }

      if (payoutUpdates.ifsc) {
        payoutUpdates.ifsc = String(payoutUpdates.ifsc).toUpperCase();
      }

      if (Object.keys(payoutUpdates).length > 0) {
        const { data: existingPayout, error: payoutFetchError } =
          await auth.supabase
            .from("vendor_payout_accounts")
            .select("id")
            .eq("company_id", params.id)
            .maybeSingle();

        if (payoutFetchError) {
          console.error("Payout lookup error:", payoutFetchError);
          return NextResponse.json(
            { success: false, message: "Unable to check payout details" },
            { status: 500 }
          );
        }

        const hasNonEmptyPayout = Boolean(
          payoutUpdates.upi_id ||
            payoutUpdates.bank_name ||
            payoutUpdates.account_number ||
            payoutUpdates.ifsc
        );

        if (!existingPayout) {
          if (hasNonEmptyPayout) {
            if (
              !payoutUpdates.upi_id ||
              !payoutUpdates.bank_name ||
              !payoutUpdates.account_number ||
              !payoutUpdates.ifsc
            ) {
              return NextResponse.json(
                {
                  success: false,
                  message: "UPI ID, Bank Name, Account Number, and IFSC are required to create payout details",
                },
                { status: 400 }
              );
            }

            const { error: payoutInsertError } = await auth.supabase
              .from("vendor_payout_accounts")
              .insert({
                id: `payout-${params.id}`,
                company_id: params.id,
                account_holder_name:
                  payoutUpdates.account_holder_name || companyUpdates.name || params.id,
                bank_name: payoutUpdates.bank_name,
                account_number: payoutUpdates.account_number,
                ifsc: payoutUpdates.ifsc,
                upi_id: payoutUpdates.upi_id,
                merchant_code: payoutUpdates.merchant_code || null,
              });

            if (payoutInsertError) {
              console.error("Payout insert error:", payoutInsertError);
              return NextResponse.json(
                { success: false, message: "Unable to save payout details" },
                { status: 500 }
              );
            }
          }
        } else {
          const { error: payoutUpdateError } = await auth.supabase
            .from("vendor_payout_accounts")
            .update({
              ...payoutUpdates,
              updated_at: new Date().toISOString(),
            })
            .eq("company_id", params.id);

          if (payoutUpdateError) {
            console.error("Payout update error:", payoutUpdateError);
            return NextResponse.json(
              { success: false, message: "Unable to update payout details" },
              { status: 500 }
            );
          }
        }
      }
    }

    if (Object.keys(companyUpdates).length > 0) {
      const { error: companyUpdateError } = await auth.supabase
        .from("companies")
        .update({
          ...companyUpdates,
          updated_at: new Date().toISOString(),
        })
        .eq("id", params.id);

      if (companyUpdateError) {
        console.error("Company update error:", companyUpdateError);
        return NextResponse.json(
          { success: false, message: "Unable to update company" },
          { status: 500 }
        );
      }
    }

    const { data: updatedCompany, error: fetchError } = await auth.supabase
      .from("companies")
      .select("*")
      .eq("id", params.id)
      .maybeSingle();

    if (fetchError) {
      console.error("Updated company fetch error:", fetchError);
      return NextResponse.json(
        { success: false, message: "Unable to retrieve updated company" },
        { status: 500 }
      );
    }

    if (!updatedCompany) {
      return NextResponse.json(
        { success: false, message: "Company not found" },
        { status: 404 }
      );
    }

    const { data: updatedPayout, error: updatedPayoutError } =
      await auth.supabase
        .from("vendor_payout_accounts")
        .select("*")
        .eq("company_id", params.id)
        .maybeSingle();

    if (updatedPayoutError) {
      console.error("Updated payout fetch error:", updatedPayoutError);
      return NextResponse.json(
        { success: false, message: "Company updated, but payout details could not be retrieved" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      company: mapCompany(updatedCompany, updatedPayout, true),
    });
  } catch (error) {
    console.error("PATCH /api/companies/[id] error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: RouteContext) {
  try {
    const auth = await requireAdmin();

    if (!auth.authorized) {
      return auth.response;
    }

    // Soft delete: preserve historical orders and product references.
    const { data: company, error } = await auth.supabase
      .from("companies")
      .update({
        is_active: false,
        updated_at: new Date().toISOString(),
      })
      .eq("id", params.id)
      .select("id")
      .maybeSingle();

    if (error) {
      console.error("Company deactivation error:", error);
      return NextResponse.json(
        { success: false, message: "Unable to deactivate company" },
        { status: 500 }
      );
    }

    if (!company) {
      return NextResponse.json(
        { success: false, message: "Company not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Company deactivated successfully",
      companyId: company.id,
    });
  } catch (error) {
    console.error("DELETE /api/companies/[id] error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
