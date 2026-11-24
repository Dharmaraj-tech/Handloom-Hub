import { NextResponse } from "next/server";
import { getCompanyById, updateCompany } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { searchParams } = new URL(request.url);
    const scope = searchParams.get("scope");
    const company = getCompanyById(params.id);
    if (!company) {
      return NextResponse.json(
        { success: false, message: "Company not found" },
        { status: 404 }
      );
    }

    if (scope === "admin" || scope === "vendor") {
      return NextResponse.json({ success: true, company });
    }

    // Hide bank and UPI details for customer
    const sanitizedCompany = {
      ...company,
      bankDetails: {
        accountHolderName: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        upiId: "",
        merchantCode: "",
      },
    };

    return NextResponse.json({ success: true, company: sanitizedCompany });
  } catch (error) {
    console.error("GET /api/companies/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const updates = await request.json();
    const updated = updateCompany(params.id, updates);
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Company not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, company: updated });
  } catch (error) {
    console.error("PATCH /api/companies/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
