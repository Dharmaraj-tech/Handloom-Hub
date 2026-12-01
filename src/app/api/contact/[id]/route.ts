import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/require-admin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const VALID_STATUSES = [
  "NEW",
  "IN_PROGRESS",
  "REPLIED",
  "RESOLVED",
  "CLOSED",
] as const;

type RouteContext = {
  params: { id: string };
};

function formatReplyTimestamp() {
  return new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function getContactDbClient(fallbackClient: any) {
  try {
    return createAdminClient();
  } catch {
    return fallbackClient;
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const auth = await requireAdmin();
    if (!auth.authorized) {
      return auth.response;
    }

    const body = await request.json();
    const { status, replyMessage, adminNotes, sendEmail, replyChannel } =
      body || {};

    if (
      status !== undefined &&
      !VALID_STATUSES.includes(status as (typeof VALID_STATUSES)[number])
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid enquiry status." },
        { status: 400 }
      );
    }

    const cleanedReply =
      typeof replyMessage === "string" ? replyMessage.trim() : "";

    if (
      replyMessage !== undefined &&
      typeof replyMessage !== "string"
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid reply message format." },
        { status: 400 }
      );
    }

    if (cleanedReply.length > 5000) {
      return NextResponse.json(
        { success: false, message: "Reply message is too long (max 5000 characters)." },
        { status: 400 }
      );
    }

    let db = getContactDbClient(auth.supabase);
    let existingRes = await db
      .from("contact_messages")
      .select("*")
      .eq("id", params.id)
      .maybeSingle();

    if (existingRes.error && db !== auth.supabase) {
      const fallbackRes = await auth.supabase
        .from("contact_messages")
        .select("*")
        .eq("id", params.id)
        .maybeSingle();
      if (!fallbackRes.error) {
        db = auth.supabase;
        existingRes = fallbackRes;
      }
    }

    if (existingRes.error) {
      console.error("Fetch contact message error:", existingRes.error);
      return NextResponse.json(
        {
          success: false,
          message:
            existingRes.error.message || "Unable to load customer enquiry.",
        },
        { status: 500 }
      );
    }

    const existing = existingRes.data;
    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Customer enquiry not found." },
        { status: 404 }
      );
    }

    let nextNotes: string | null =
      typeof adminNotes === "string"
        ? adminNotes.trim() || null
        : existing.admin_notes || null;

    let emailSent = false;
    let emailErrorMessage = "";

    if (cleanedReply) {
      const resendApiKey = process.env.RESEND_API_KEY;
      if (sendEmail && resendApiKey) {
        try {
          const fromAddress =
            process.env.RESEND_FROM_EMAIL ||
            "Handloom Hub Support <onboarding@resend.dev>";
          const emailRes = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendApiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: fromAddress,
              to: [existing.email],
              reply_to: "srivaran92@gmail.com",
              subject: `Re: ${existing.subject} [Handloom Hub Support]`,
              text: `Dear ${existing.name},\n\n${cleanedReply}\n\n---\nYour original enquiry (${existing.enquiry_type}):\n"${existing.message}"\n\nWarm regards,\nHandloom Hub (Sri Traders)\n+91 9655843693 | srivaran92@gmail.com`,
            }),
          });

          if (emailRes.ok) {
            emailSent = true;
          } else {
            const errBody = await emailRes.text();
            console.error("Resend reply email failed:", errBody);
            emailErrorMessage =
              "Email provider rejected delivery; reply was still saved in database.";
          }
        } catch (emailErr) {
          console.error("Resend reply exception:", emailErr);
          emailErrorMessage =
            "Email delivery failed; reply was still saved in database.";
        }
      }

      const senderLabel = auth.user?.email || "Admin";
      const channelLabel =
        typeof replyChannel === "string" && replyChannel.trim()
          ? replyChannel.trim()
          : "";
      const deliveryTag = emailSent
        ? "Sent via email & saved"
        : channelLabel === "Gmail"
          ? "Opened in Gmail & saved"
          : channelLabel === "Email App"
            ? "Opened in Email App & saved"
            : "Saved in admin log";
      const entry = `[${formatReplyTimestamp()}] Reply by ${senderLabel} (${deliveryTag}):\n${cleanedReply}`;
      nextNotes = existing.admin_notes
        ? `${entry}\n\n---\n\n${existing.admin_notes}`
        : entry;
    }

    const nextStatus =
      status !== undefined
        ? status
        : cleanedReply
          ? "REPLIED"
          : existing.status;

    let updateRes = await db
      .from("contact_messages")
      .update({
        status: nextStatus,
        admin_notes: nextNotes,
        updated_at: new Date().toISOString(),
      })
      .eq("id", params.id)
      .select("*")
      .single();

    // If the database enforces a CHECK constraint that excludes "REPLIED",
    // automatically fall back to "RESOLVED" so the reply still persists cleanly.
    if (
      updateRes.error &&
      nextStatus === "REPLIED" &&
      (updateRes.error.code === "23514" ||
        String(updateRes.error.message || "").toLowerCase().includes("check"))
    ) {
      updateRes = await db
        .from("contact_messages")
        .update({
          status: "RESOLVED",
          admin_notes: nextNotes,
          updated_at: new Date().toISOString(),
        })
        .eq("id", params.id)
        .select("*")
        .single();
    }

    if (updateRes.error) {
      console.error("Update contact message error:", updateRes.error);
      return NextResponse.json(
        {
          success: false,
          message:
            updateRes.error.message || "Failed to save enquiry update.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      enquiry: updateRes.data,
      emailSent,
      emailNote: emailErrorMessage,
    });
  } catch (error) {
    console.error("PATCH /api/contact/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Server error updating enquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const auth = await requireAdmin();
    if (!auth.authorized) {
      return auth.response;
    }

    let db = getContactDbClient(auth.supabase);
    let deleteRes = await db
      .from("contact_messages")
      .delete()
      .eq("id", params.id)
      .select("id")
      .maybeSingle();

    if (deleteRes.error && db !== auth.supabase) {
      const fallbackRes = await auth.supabase
        .from("contact_messages")
        .delete()
        .eq("id", params.id)
        .select("id")
        .maybeSingle();
      if (!fallbackRes.error) {
        deleteRes = fallbackRes;
      }
    }

    if (deleteRes.error) {
      console.error("Delete contact message error:", deleteRes.error);
      return NextResponse.json(
        {
          success: false,
          message:
            deleteRes.error.message || "Unable to delete customer enquiry.",
        },
        { status: 500 }
      );
    }

    if (!deleteRes.data) {
      return NextResponse.json(
        { success: false, message: "Customer enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Customer enquiry deleted.",
    });
  } catch (error) {
    console.error("DELETE /api/contact/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Server error deleting enquiry." },
      { status: 500 }
    );
  }
}
