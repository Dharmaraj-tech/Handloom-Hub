import { NextResponse } from "next/server";
import { getCompanies, addCompany } from "@/lib/db";
import { Company } from "@/types";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const scope = searchParams.get("scope");
    const rawCompanies = getCompanies();

    if (scope === "admin" || scope === "vendor") {
      return NextResponse.json({ success: true, count: rawCompanies.length, companies: rawCompanies });
    }

    // Hide bank and UPI details for customer
    const companies = rawCompanies.map((c) => ({
      ...c,
      bankDetails: {
        accountHolderName: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        upiId: "",
        merchantCode: "",
      },
    }));

    return NextResponse.json({ success: true, count: companies.length, companies });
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
    const body = await request.json();
    const { name, state, city, bankDetails, contactPhone, contactEmail } = body;

    if (!name || !bankDetails?.upiId || !bankDetails?.accountNumber) {
      return NextResponse.json(
        { success: false, message: "Company name and bank/UPI details are required" },
        { status: 400 }
      );
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const newCompany: Company = {
      id: `comp-${Date.now().toString(36)}`,
      name,
      slug,
      tagline: body.tagline || "Authentic Handloom Crafts",
      description: body.description || "",
      state: state || "India",
      city: city || "",
      registeredYear: Number(body.registeredYear || new Date().getFullYear()),
      artisanCount: Number(body.artisanCount || 20),
      rating: 5.0,
      reviewCount: 1,
      verified: true,
      logo: body.logo || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=200&q=80",
      bannerImage: body.bannerImage || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
      specialties: body.specialties || ["Traditional Weaving"],
      bankDetails: {
        accountHolderName: bankDetails.accountHolderName || name,
        bankName: bankDetails.bankName || "State Bank of India",
        accountNumber: bankDetails.accountNumber,
        ifsc: bankDetails.ifsc || "SBIN0001000",
        upiId: bankDetails.upiId,
        merchantCode: bankDetails.merchantCode || "",
      },
      contactPhone: contactPhone || "",
      contactEmail: contactEmail || "",
      address: body.address || "",
    };

    const created = addCompany(newCompany);
    return NextResponse.json({ success: true, company: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/companies error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to add company" },
      { status: 500 }
    );
  }
}
