import { NextResponse } from "next/server";
import { getOrders, createOrder, getCompanyById } from "@/lib/db";
import { Order, OrderItem, CustomerDetails } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId") || undefined;
    const orders = getOrders(companyId);
    return NextResponse.json({ success: true, count: orders.length, orders });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customer,
      items,
      companyId,
    }: {
      customer: CustomerDetails;
      items: OrderItem[];
      companyId: string;
    } = body;

    if (!customer || !customer.name || !customer.phone || !customer.address) {
      return NextResponse.json(
        { success: false, message: "Customer name, phone, and delivery address are required" },
        { status: 400 }
      );
    }

    if (!items || !items.length) {
      return NextResponse.json(
        { success: false, message: "Cart items are required" },
        { status: 400 }
      );
    }

    // Lookup company to ensure we have the verified UPI ID & Bank details
    const targetCompanyId = companyId || items[0].companyId;
    const company = getCompanyById(targetCompanyId);

    const companyName = company ? company.name : items[0].companyName;
    const upiId = company ? company.bankDetails.upiId : items[0].companyUpiId;
    const bankName = company
      ? `${company.bankDetails.bankName} (A/C: ...${company.bankDetails.accountNumber.slice(-4)})`
      : items[0].companyBankName;

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `ORD-${new Date().getFullYear()}-${randomSuffix}`;
    const trackingNumber = `HLM${Math.floor(100000000 + Math.random() * 900000000)}IN`;

    const encodedCompanyName = encodeURIComponent(companyName.slice(0, 30));
    const upiDeepLink = `upi://pay?pa=${upiId}&pn=${encodedCompanyName}&am=${totalAmount}&cu=INR&tn=${orderId}`;

    const now = new Date();
    const estDelivery = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];

    const newOrder: Order = {
      id: orderId,
      createdAt: now.toISOString(),
      customer,
      items,
      companyId: targetCompanyId,
      companyName,
      totalAmount,
      payment: {
        method: "UPI",
        upiId,
        recipientName: company ? company.bankDetails.accountHolderName : companyName,
        recipientBank: bankName,
        status: "PENDING",
        upiDeepLink,
      },
      status: "PAYMENT_PENDING",
      shipping: {
        carrier: "India Post Speed Post",
        trackingNumber,
        trackingUrl: `https://www.indiapost.gov.in/`,
        estimatedDeliveryDate: estDelivery,
      },
      timeline: [
        {
          status: "PAYMENT_PENDING",
          title: "Order Initiated - Direct UPI Payment Requested",
          description: `Awaiting direct UPI payment of ₹${totalAmount.toLocaleString(
            "en-IN"
          )} to ${companyName} UPI ID: ${upiId}.`,
          location: "Payment Gateway",
          timestamp: now.toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          completed: true,
        },
      ],
    };

    const saved = createOrder(newOrder);

    return NextResponse.json(
      {
        success: true,
        order: saved,
        paymentDetails: {
          upiId,
          recipientName: newOrder.payment.recipientName,
          recipientBank: bankName,
          totalAmount,
          upiDeepLink,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create order" },
      { status: 500 }
    );
  }
}
