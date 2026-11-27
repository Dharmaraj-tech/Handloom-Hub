
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/require-admin";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // Verify that the requester is an authenticated admin
    const auth = await requireAdmin();

    if (!auth.authorized) {
      return auth.response;
    }

    // Do not accept transaction references as proof of payment.
    // Payment verification will be implemented through Cashfree.
    return NextResponse.json(
      {
        success: false,
        message:
          "Manual payment verification is temporarily disabled. Payment verification will be available through the secure payment gateway.",
      },
      { status: 503 }
    );
  } catch (error) {
    console.error("POST /api/orders/[id]/pay error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
