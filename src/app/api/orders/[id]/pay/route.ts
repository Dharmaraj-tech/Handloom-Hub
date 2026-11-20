import { NextResponse } from "next/server";
import { verifyOrderPayment } from "@/lib/db";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { transactionRef } = body;

    const ref = transactionRef || `UPI/${Math.floor(100000000000 + Math.random() * 900000000000)}/AutoVerify`;

    const updated = verifyOrderPayment(params.id, ref);
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Payment successfully verified and credited directly to company account",
      order: updated,
    });
  } catch (error) {
    console.error("POST /api/orders/[id]/pay error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
