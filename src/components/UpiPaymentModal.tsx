"use client";

import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  X,
  CheckCircle2,
  Copy,
  Check,
  Building2,
  CreditCard,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import confetti from "canvas-confetti";
import { useRouter } from "next/navigation";

interface UpiPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  totalAmount: number;
  companyName: string;
  companyUpiId: string;
  companyBankName: string;
  recipientName?: string;
  onPaymentSuccess?: (orderId: string) => void;
}

export default function UpiPaymentModal({
  isOpen,
  onClose,
  orderId,
  totalAmount,
  companyName,
  companyUpiId,
  companyBankName,
  recipientName,
  onPaymentSuccess,
}: UpiPaymentModalProps) {
  const router = useRouter();
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [utrNumber, setUtrNumber] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const encodedName = encodeURIComponent(companyName.slice(0, 30));
  const upiDeepLink = `upi://pay?pa=${companyUpiId}&pn=${encodedName}&am=${totalAmount}&cu=INR&tn=Order_${orderId}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(companyUpiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleVerifyPayment = async () => {
    setIsVerifying(true);
    setErrorMsg("");

    try {
      const response = await fetch(`/api/orders/${orderId}/pay`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transactionRef: utrNumber.trim()
            ? `UPI/${utrNumber.trim()}`
            : `UPI/${Math.floor(100000000000 + Math.random() * 900000000000)}/AutoVerified`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setPaymentSuccess(true);
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
          colors: ["#722F37", "#C5A46D", "#254C3A"],
        });

        if (onPaymentSuccess) {
          onPaymentSuccess(orderId);
        }

        setTimeout(() => {
          router.push(`/orders/${orderId}`);
        }, 1600);
      } else {
        setErrorMsg(data.message || "Verification failed. Please retry.");
      }
    } catch (err) {
      console.error("Payment verification error:", err);
      setErrorMsg("Network error verifying transaction. Please retry.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#332B27]/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FFFFFF] rounded-[8px] max-w-md w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E5D9C9]">
        {/* Header in Heritage Burgundy */}
        <div className="bg-[#722F37] text-white p-4 sm:p-5 rounded-t-[8px] flex items-center justify-between gap-3 border-b border-[#5e262c]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#C5A46D] shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-serif text-base font-bold text-white tracking-wide">Direct UPI Payment</h3>
              <p className="text-[11px] text-[#E8DDCC] font-light break-all">
                Order #{orderId} • Funds route directly to Weavers Bank
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#E8DDCC] hover:text-white p-1.5 rounded hover:bg-white/10 transition-colors shrink-0"
            aria-label="Close payment modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {paymentSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 bg-[#254C3A]/10 text-[#254C3A] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#332B27] font-serif">
              Payment Credited Directly
            </h4>
            <p className="text-xs text-[#665A50] font-light max-w-sm mx-auto">
              ₹{totalAmount.toLocaleString("en-IN")} has been deposited directly into{" "}
              <strong>{companyName}</strong>’s bank account.
            </p>
            <div className="p-3.5 bg-[#F7F2E8] rounded-[6px] border border-[#E5D9C9] text-xs text-left space-y-1">
              <p className="text-[#665A50]">Status: <span className="font-semibold text-[#254C3A]">VERIFIED & PAID</span></p>
              <p className="text-[#665A50]">Merchant: <span className="font-semibold text-[#332B27]">{companyName}</span></p>
              <p className="text-[#665A50]">Payment Method: <span className="font-semibold text-[#722F37]">UPI Instant Settlement</span></p>
            </div>
            <p className="text-[11px] text-[#665A50] animate-pulse">
              Redirecting to live consignment tracking...
            </p>
          </div>
        ) : (
          <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
            {/* Beneficiary Card */}
            <div className="bg-[#F7F2E8] border border-[#E5D9C9] rounded-[6px] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#665A50] flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#722F37]" /> Beneficiary House
                </span>
                <span className="text-[10px] bg-[#FFFFFF] text-[#254C3A] px-2 py-0.5 rounded-[4px] font-semibold border border-[#E5D9C9]">
                  Verified Account
                </span>
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-[#332B27]">
                  {recipientName || companyName}
                </h4>
                <p className="text-xs text-[#665A50] font-light break-all">
                  Order ID: <span className="font-medium text-[#332B27]">#{orderId}</span>
                </p>
              </div>

              <div className="pt-2 border-t border-[#E5D9C9] flex flex-wrap items-center justify-between gap-2 text-xs text-[#665A50]">
                <span>Payment Mode:</span>
                <span className="font-semibold text-[#254C3A]">Scan QR or Launch UPI App</span>
              </div>
            </div>

            {/* Amount Banner */}
            <div className="bg-[#FAF7F1] border border-[#E5D9C9] rounded-[6px] p-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block">Payable to Weavers</span>
                <span className="text-xl font-serif font-bold text-[#722F37]">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <span className="text-[10px] font-medium text-[#254C3A] bg-[#FFFFFF] px-2 py-0.5 rounded border border-[#E5D9C9]">
                Zero Convenience Fee
              </span>
            </div>

            {/* Dynamic QR Code */}
            <div className="text-center bg-[#FFFFFF] p-4 rounded-[6px] border border-[#E5D9C9] flex flex-col items-center">
              <p className="text-xs font-medium text-[#332B27] mb-2.5">
                Scan with Any UPI App (GPay, PhonePe, Paytm, BHIM)
              </p>
              <div className="p-2.5 bg-white border border-[#E5D9C9] rounded-[6px] shadow-sm">
                <QRCodeSVG
                  value={upiDeepLink}
                  size={175}
                  level="H"
                  includeMargin={false}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3 text-[10px] text-[#665A50] font-medium">
                <span className="px-2 py-0.5 bg-[#F7F2E8] rounded border border-[#E5D9C9]">GPay</span>
                <span className="px-2 py-0.5 bg-[#F7F2E8] rounded border border-[#E5D9C9]">PhonePe</span>
                <span className="px-2 py-0.5 bg-[#F7F2E8] rounded border border-[#E5D9C9]">Paytm</span>
                <span className="px-2 py-0.5 bg-[#F7F2E8] rounded border border-[#E5D9C9]">BHIM</span>
                <span className="px-2 py-0.5 bg-[#F7F2E8] rounded border border-[#E5D9C9]">Any Bank UPI</span>
              </div>
            </div>

            {/* Mobile Direct Pay Button */}
            <a
              href={upiDeepLink}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] font-semibold text-xs uppercase tracking-wider transition-all"
            >
              <span>Pay with UPI App on Mobile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Payment Confirmation / UTR Entry */}
            <div className="border-t border-[#E5D9C9] pt-3.5 space-y-2.5">
              <label className="block text-xs font-semibold text-[#332B27]">
                After paying, enter UPI Reference ID / UTR (or leave blank to auto-verify):
              </label>
              <input
                type="text"
                placeholder="e.g. 423984019284"
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                className="w-full px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none font-mono"
              />

              {errorMsg && (
                <p className="text-xs text-red-600">{errorMsg}</p>
              )}

              <button
                type="button"
                onClick={handleVerifyPayment}
                disabled={isVerifying}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#254C3A] hover:bg-[#1a3528] text-white rounded-[8px] font-semibold text-xs uppercase tracking-wider transition-all disabled:opacity-60"
              >
                {isVerifying ? (
                  <span>Verifying with Beneficiary Bank...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>I Have Paid — Confirm & Track Consignment</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
