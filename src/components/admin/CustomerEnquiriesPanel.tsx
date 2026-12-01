"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Mail, MessageSquare, Search, Send, Trash2 } from "lucide-react";

export type EnquiryStatus =
  | "NEW"
  | "IN_PROGRESS"
  | "REPLIED"
  | "RESOLVED"
  | "CLOSED";

export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  order_id: string | null;
  enquiry_type: string;
  subject: string;
  message: string;
  status: string;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

const STATUS_OPTIONS: EnquiryStatus[] = [
  "NEW",
  "IN_PROGRESS",
  "REPLIED",
  "RESOLVED",
  "CLOSED",
];

function getStatusBadgeClass(status: string) {
  switch ((status || "").toUpperCase()) {
    case "NEW":
      return "bg-[#722F37] text-white border-[#722F37]";
    case "IN_PROGRESS":
      return "bg-amber-100 text-amber-800 border-amber-300";
    case "REPLIED":
      return "bg-[#254C3A]/15 text-[#254C3A] border-[#254C3A]/30";
    case "RESOLVED":
      return "bg-emerald-100 text-emerald-800 border-emerald-300";
    case "CLOSED":
      return "bg-gray-200 text-gray-700 border-gray-300";
    default:
      return "bg-[#F7F2E8] text-[#332B27] border-[#E5D9C9]";
  }
}

function formatDateTime(iso: string) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return iso;
  }
}

interface CustomerEnquiriesPanelProps {
  enquiries: ContactEnquiry[];
  setEnquiries: React.Dispatch<React.SetStateAction<ContactEnquiry[]>>;
  loadingData: boolean;
  onStatusMsg: (msg: { type: "success" | "error"; text: string } | null) => void;
}

export default function CustomerEnquiriesPanel({
  enquiries,
  setEnquiries,
  loadingData,
  onStatusMsg,
}: CustomerEnquiriesPanelProps) {
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(
    enquiries[0]?.id || null
  );

  const [replyText, setReplyText] = useState("");
  const [replyTargetStatus, setReplyTargetStatus] =
    useState<EnquiryStatus>("REPLIED");
  const [isSavingReply, setIsSavingReply] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedId((prev) => {
      if (prev && enquiries.some((item) => item.id === prev)) {
        return prev;
      }
      return enquiries[0]?.id || null;
    });
  }, [enquiries]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (
        statusFilter !== "ALL" &&
        (item.status || "NEW").toUpperCase() !== statusFilter
      ) {
        return false;
      }
      if (!q) return true;
      return [
        item.name,
        item.email,
        item.order_id,
        item.enquiry_type,
        item.subject,
        item.message,
      ]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(q));
    });
  }, [enquiries, statusFilter, searchQuery]);

  const selectedEnquiry = useMemo(
    () => enquiries.find((item) => item.id === selectedId) || null,
    [enquiries, selectedId]
  );

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: enquiries.length,
      NEW: 0,
      IN_PROGRESS: 0,
      REPLIED: 0,
      RESOLVED: 0,
      CLOSED: 0,
    };
    for (const item of enquiries) {
      const key = (item.status || "NEW").toUpperCase();
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }, [enquiries]);

  const handleStatusChange = async (id: string, nextStatus: EnquiryStatus) => {
    setIsUpdatingStatus(true);
    onStatusMsg(null);
    try {
      const res = await fetch(`/api/contact/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to update status.");
      }

      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? data.enquiry : item))
      );
      onStatusMsg({
        type: "success",
        text: `Enquiry status updated to ${data.enquiry?.status || nextStatus}.`,
      });
      setTimeout(() => onStatusMsg(null), 3500);
    } catch (err) {
      onStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to update status.",
      });
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const saveReplyToDatabase = async (
    enquiry: ContactEnquiry,
    cleanedMessage: string,
    options: { sendEmail: boolean; replyChannel: "Admin Log" | "Gmail" | "Email App" }
  ) => {
    setIsSavingReply(true);
    onStatusMsg(null);

    try {
      const res = await fetch(
        `/api/contact/${encodeURIComponent(enquiry.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            replyMessage: cleanedMessage,
            status: replyTargetStatus,
            sendEmail: options.sendEmail,
            replyChannel: options.replyChannel,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Unable to save reply.");
      }

      setEnquiries((prev) =>
        prev.map((item) => (item.id === enquiry.id ? data.enquiry : item))
      );
      setReplyText("");

      const savedStatus = data.enquiry?.status || replyTargetStatus;
      const infoText =
        options.replyChannel !== "Admin Log"
          ? `Reply saved to database (${savedStatus}) and opened in ${options.replyChannel}.`
          : data.emailSent
            ? `Reply emailed to ${enquiry.email} and saved (${savedStatus}).`
            : data.emailNote
              ? `Reply saved in database (${savedStatus}). ${data.emailNote}`
              : `Reply saved to database (${savedStatus}).`;

      onStatusMsg({
        type: "success",
        text: infoText,
      });
      setTimeout(() => onStatusMsg(null), 4000);
    } catch (err) {
      onStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save reply.",
      });
    } finally {
      setIsSavingReply(false);
    }
  };

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry) return;

    const cleaned = replyText.trim();
    if (!cleaned) {
      onStatusMsg({
        type: "error",
        text: "Please enter a reply message before saving.",
      });
      return;
    }

    await saveReplyToDatabase(selectedEnquiry, cleaned, {
      sendEmail: true,
      replyChannel: "Admin Log",
    });
  };

  const handleExternalEmailReply = async (channel: "gmail" | "mailto") => {
    if (!selectedEnquiry) return;

    const targetHref =
      channel === "gmail"
        ? buildGmailComposeHref(selectedEnquiry)
        : buildMailtoHref(selectedEnquiry);

    // Launch external compose synchronously on user click so browsers don't block it.
    if (channel === "gmail") {
      window.open(targetHref, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = targetHref;
    }

    const cleaned = replyText.trim();
    if (!cleaned) return;

    await saveReplyToDatabase(selectedEnquiry, cleaned, {
      sendEmail: false,
      replyChannel: channel === "gmail" ? "Gmail" : "Email App",
    });
  };

  const handleDeleteEnquiry = async (item: ContactEnquiry) => {
    if (
      !window.confirm(
        `Delete enquiry "${item.subject}" from ${item.name}? This cannot be undone.`
      )
    ) {
      return;
    }

    setDeletingId(item.id);
    onStatusMsg(null);

    try {
      const res = await fetch(`/api/contact/${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Unable to delete enquiry.");
      }

      const nextList = enquiries.filter((entry) => entry.id !== item.id);
      setEnquiries(nextList);
      if (selectedId === item.id) {
        setSelectedId(nextList[0]?.id || null);
      }
      onStatusMsg({
        type: "success",
        text: `Enquiry from "${item.name}" deleted.`,
      });
      setTimeout(() => onStatusMsg(null), 3500);
    } catch (err) {
      onStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to delete enquiry.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const buildReplyEmailFields = (item: ContactEnquiry) => {
    const subjectText = `Re: ${item.subject} [Handloom Hub Support]`;
    const bodyText = replyText.trim()
      ? `Dear ${item.name},\n\n${replyText.trim()}\n\n---\nWarm regards,\nHandloom Hub (Sri Traders)\n+91 9655843693 | srivaran92@gmail.com`
      : `Dear ${item.name},\n\nThank you for contacting Handloom Hub regarding "${item.subject}".\n\n`;
    return { subjectText, bodyText };
  };

  const buildMailtoHref = (item: ContactEnquiry) => {
    const { subjectText, bodyText } = buildReplyEmailFields(item);
    return `mailto:${item.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const buildGmailComposeHref = (item: ContactEnquiry) => {
    const { subjectText, bodyText } = buildReplyEmailFields(item);
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      item.email
    )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(
      bodyText
    )}`;
  };

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="bg-[#FFFFFF] p-4 rounded-[8px] border border-[#E5D9C9] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {["ALL", ...STATUS_OPTIONS].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-[6px] text-[11px] font-semibold uppercase tracking-wider border transition-colors ${
                statusFilter === st
                  ? "bg-[#722F37] text-white border-[#722F37]"
                  : "bg-[#FAF7F1] text-[#332B27] border-[#E5D9C9] hover:bg-[#F2EAE0]"
              }`}
            >
              {st.replace("_", " ")} ({statusCounts[st] || 0})
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <input
            type="text"
            placeholder="Search name, email, order ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAF7F2] pl-9 pr-3 py-2 text-base sm:text-xs text-[#1A1412] placeholder-[#665A50] border border-[#E5D9C9] rounded-[6px] focus:outline-none focus:border-[#722F37]"
          />
          <Search className="w-3.5 h-3.5 text-[#665A50] absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Two-Pane Inbox + Detail / Reply View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Pane: Messages List */}
        <div className="lg:col-span-5 bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] shadow-sm overflow-hidden">
          <div className="p-3.5 bg-[#FAF7F1] border-b border-[#E5D9C9] flex items-center justify-between">
            <h3 className="font-serif text-sm font-bold text-[#332B27]">
              Customer Inbox ({filteredEnquiries.length})
            </h3>
            <span className="text-[10px] uppercase tracking-wider text-[#665A50] font-semibold">
              Newest First
            </span>
          </div>

          {loadingData && enquiries.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#665A50]">
              Loading customer messages…
            </div>
          ) : filteredEnquiries.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#665A50]">
              No customer enquiries match this filter.
            </div>
          ) : (
            <div className="divide-y divide-[#E5D9C9]/70 max-h-[680px] overflow-y-auto">
              {filteredEnquiries.map((item) => {
                const isSelected = selectedEnquiry?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      setReplyText("");
                      setReplyTargetStatus("REPLIED");
                    }}
                    className={`w-full text-left p-4 space-y-1.5 transition-colors ${
                      isSelected
                        ? "bg-[#FAF6EE] border-l-4 border-l-[#722F37]"
                        : "hover:bg-[#FAF7F1]/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-xs text-[#1A1412] truncate">
                        {item.name}
                      </span>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-[4px] border text-[9px] font-bold uppercase tracking-wider ${getStatusBadgeClass(
                          item.status
                        )}`}
                      >
                        {(item.status || "NEW").replace("_", " ")}
                      </span>
                    </div>

                    <p className="text-[11px] font-mono text-[#665A50] truncate">
                      {item.email}
                    </p>

                    <p className="font-serif text-xs font-semibold text-[#332B27] truncate">
                      {item.subject}
                    </p>

                    <p className="text-[11px] text-[#665A50] line-clamp-2 leading-relaxed">
                      {item.message}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[10px] text-[#735A4B]">
                      <span className="px-1.5 py-0.5 rounded bg-[#F7F2E8] border border-[#E5D9C9] font-semibold">
                        {item.enquiry_type}
                      </span>
                      {item.order_id && (
                        <span className="font-mono font-bold text-[#722F37]">
                          #{item.order_id}
                        </span>
                      )}
                      <span className="ml-auto">
                        {formatDateTime(item.created_at)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Pane: Selected Message + Reply Composer */}
        <div className="lg:col-span-7 bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] shadow-sm overflow-hidden">
          {!selectedEnquiry ? (
            <div className="p-12 text-center space-y-2">
              <MessageSquare className="w-8 h-8 text-[#C5A46D] mx-auto" />
              <p className="font-serif text-base font-bold text-[#332B27]">
                Select a Customer Enquiry
              </p>
              <p className="text-xs text-[#665A50]">
                Click any message from the inbox to read full details and compose a reply.
              </p>
            </div>
          ) : (
            <div className="p-5 sm:p-7 space-y-6">
              {/* Header */}
              <div className="border-b border-[#E5D9C9] pb-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-[4px] border text-[10px] font-bold uppercase tracking-wider ${getStatusBadgeClass(
                          selectedEnquiry.status
                        )}`}
                      >
                        {(selectedEnquiry.status || "NEW").replace("_", " ")}
                      </span>
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#FAF7F1] border border-[#E5D9C9] text-[10px] font-semibold text-[#332B27]">
                        {selectedEnquiry.enquiry_type}
                      </span>
                      {selectedEnquiry.order_id && (
                        <span className="px-2 py-0.5 rounded-[4px] bg-[#722F37]/10 text-[#722F37] font-mono text-[10px] font-bold">
                          Order: {selectedEnquiry.order_id}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1A1412]">
                      {selectedEnquiry.subject}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={selectedEnquiry.status || "NEW"}
                      disabled={isUpdatingStatus}
                      onChange={(e) =>
                        handleStatusChange(
                          selectedEnquiry.id,
                          e.target.value as EnquiryStatus
                        )
                      }
                      aria-label="Update enquiry status"
                      className="bg-[#FAF7F2] border border-[#E5D9C9] rounded-[6px] px-2.5 py-1.5 text-xs font-semibold text-[#332B27]"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st.replace("_", " ")}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      disabled={deletingId === selectedEnquiry.id}
                      onClick={() => handleDeleteEnquiry(selectedEnquiry)}
                      title="Delete enquiry"
                      className="p-2 rounded-[6px] border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#665A50]">
                  <span>
                    From:{" "}
                    <strong className="text-[#1A1412]">
                      {selectedEnquiry.name}
                    </strong>
                  </span>
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="font-mono text-[#722F37] font-semibold hover:underline"
                  >
                    {selectedEnquiry.email}
                  </a>
                  <span className="text-[11px]">
                    Received: {formatDateTime(selectedEnquiry.created_at)}
                  </span>
                </div>
              </div>

              {/* Original Customer Message */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#665A50] block">
                  Customer Message
                </span>
                <div className="bg-[#FAF7F2] border border-[#E5D9C9] rounded-[8px] p-4 text-xs sm:text-sm text-[#1A1412] leading-relaxed whitespace-pre-wrap">
                  {selectedEnquiry.message}
                </div>
              </div>

              {/* Reply Composer */}
              <form
                onSubmit={handleReplySubmit}
                className="space-y-3 pt-2 border-t border-[#E5D9C9]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="admin-enquiry-reply"
                    className="text-xs font-bold uppercase tracking-wider text-[#722F37]"
                  >
                    Reply to {selectedEnquiry.name}
                  </label>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setReplyText(
                          "Thank you for reaching out to Handloom Hub. We are checking this with the fulfilling weavers society and will update you shortly."
                        )
                      }
                      className="px-2 py-1 rounded bg-[#FAF7F1] hover:bg-[#F2EAE0] border border-[#E5D9C9] text-[10px] font-semibold text-[#332B27]"
                    >
                      + Checking Society
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setReplyText(
                          "Thank you for contacting Handloom Hub regarding your 7-day return/replacement request. Please share photos of the item and packaging by replying to this email or WhatsApp at +91 9655843693 so we can arrange pickup."
                        )
                      }
                      className="px-2 py-1 rounded bg-[#FAF7F1] hover:bg-[#F2EAE0] border border-[#E5D9C9] text-[10px] font-semibold text-[#332B27]"
                    >
                      + Return Info
                    </button>
                  </div>
                </div>

                <textarea
                  id="admin-enquiry-reply"
                  rows={5}
                  placeholder={`Write your reply to ${selectedEnquiry.email}...`}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] focus:outline-none focus:border-[#722F37]"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#665A50] font-medium">
                      Set status on reply:
                    </span>
                    <select
                      value={replyTargetStatus}
                      onChange={(e) =>
                        setReplyTargetStatus(e.target.value as EnquiryStatus)
                      }
                      className="bg-[#FAF7F2] border border-[#E5D9C9] rounded-[6px] px-2.5 py-1.5 text-xs font-semibold text-[#332B27]"
                    >
                      <option value="REPLIED">REPLIED</option>
                      <option value="IN_PROGRESS">IN PROGRESS</option>
                      <option value="RESOLVED">RESOLVED</option>
                      <option value="CLOSED">CLOSED</option>
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={isSavingReply}
                      onClick={() => handleExternalEmailReply("gmail")}
                      className="px-4 py-2 bg-[#FFFFFF] hover:bg-[#FAF7F1] disabled:opacity-60 text-[#332B27] border border-[#C5A46D] rounded-[8px] text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#722F37]" />
                      <span>Reply in Gmail</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSavingReply}
                      onClick={() => handleExternalEmailReply("mailto")}
                      className="px-4 py-2 bg-[#FAF7F1] hover:bg-[#F2EAE0] disabled:opacity-60 text-[#332B27] border border-[#E5D9C9] rounded-[8px] text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#722F37]" />
                      <span>Open in Email App</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSavingReply || !replyText.trim()}
                      className="px-5 py-2 bg-[#722F37] hover:bg-[#5e262c] disabled:opacity-60 text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm inline-flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5 text-[#C5A46D]" />
                      <span>
                        {isSavingReply ? "Saving Reply..." : "Save Reply"}
                      </span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Reply History / Admin Notes Log */}
              {selectedEnquiry.admin_notes && (
                <div className="space-y-1.5 pt-3 border-t border-[#E5D9C9]">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#254C3A] block">
                    Saved Replies & Admin Log
                  </span>
                  <div className="bg-[#FAF6EE] border border-[#C5A46D]/50 rounded-[8px] p-4 text-xs text-[#2E2420] leading-relaxed whitespace-pre-wrap max-h-64 overflow-y-auto">
                    {selectedEnquiry.admin_notes}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
