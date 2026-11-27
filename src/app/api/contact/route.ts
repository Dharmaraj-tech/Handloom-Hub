
import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

const MAX_BODY_SIZE = 8 * 1024;

const ENQUIRY_TYPES = [
  "General Enquiry",
  "Order Related",
  "Product Related",
  "Shipping & Delivery",
  "Cancellation & Refund",
  "Other",
] as const;

function cleanText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;

  const cleaned = value.trim();

  if (!cleaned || cleaned.length > maxLength) return null;

  return cleaned;
}

export async function POST(request: NextRequest) {
  try {
    // Accept JSON requests only.
    const contentType = request.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Invalid request format." },
        { status: 415 }
      );
    }

    // Reject oversized requests.
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json(
        { error: "Your message is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > MAX_BODY_SIZE) {
      return NextResponse.json(
        { error: "Your message is too large." },
        { status: 413 }
      );
    }

    let body: Record<string, unknown>;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    const name = cleanText(body.name, 100);
    const email = cleanText(body.email, 254)?.toLowerCase();
    const orderId =
      body.orderId === "" || body.orderId == null
        ? null
        : cleanText(body.orderId, 50);

    const enquiryType = cleanText(body.enquiryType, 50);
    const subject = cleanText(body.subject, 150);
    const message = cleanText(body.message, 5000);

    // Validate required fields.
    if (!name || !email || !enquiryType || !subject || !message) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    // Validate optional order ID when provided.
    if (
      body.orderId != null &&
      body.orderId !== "" &&
      !orderId
    ) {
      return NextResponse.json(
        { error: "Please enter a valid order ID." },
        { status: 400 }
      );
    }

    // Basic email validation.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Only allow known enquiry categories.
    if (
      !ENQUIRY_TYPES.includes(
        enquiryType as (typeof ENQUIRY_TYPES)[number]
      )
    ) {
      return NextResponse.json(
        { error: "Please select a valid enquiry type." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { data, error } = await supabase
      .from("contact_messages")
      .insert({
        name,
        email,
        order_id: orderId,
        enquiry_type: enquiryType,
        subject,
        message,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Contact form database error:", error.message);

      return NextResponse.json(
        { error: "We couldn't submit your message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully. Thank you for contacting Handloom Hub!",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
