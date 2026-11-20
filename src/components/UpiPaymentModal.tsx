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
  ArrowRight,
  Sparkles,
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

  // Standard Indian UPI Deep Link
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
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#d97d44", "#c98b18", "#1e3a5f", "#22c55e"],
        });

        if (onPaymentSuccess) {
          onPaymentSuccess(orderId);
        }

        setTimeout(() => {
          router.push(`/orders/${orderId}`);
        }, 1800);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-handloom-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-handloom-900 to-handloom-800 text-white p-5 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-goldenZari-500/20 border border-goldenZari-400 flex items-center justify-center text-goldenZari-400">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold">Direct UPI Payment</h3>
              <p className="text-xs text-handloom-200">
                Order #{orderId} • Funds route directly to Weavers Bank
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-handloom-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {paymentSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900 font-serif">
              Payment Credited to Weavers!
            </h4>
            <p className="text-sm text-gray-600 max-w-sm mx-auto">
              ₹{totalAmount.toLocaleString("en-IN")} has been deposited directly into{" "}
              <strong>{companyName}</strong>’s bank account.
            </p>
            <div className="p-4 bg-[#fdf8f4] rounded-xl border border-handloom-200 text-xs text-left space-y-1">
              <p className="text-gray-500">Transaction Status: <span className="font-semibold text-green-600">VERIFIED</span></p>
              <p className="text-gray-500">Beneficiary: <span className="font-semibold text-gray-800">{companyName}</span></p>
              <p className="text-gray-500">Bank Account: <span className="font-semibold text-gray-800">{companyBankName}</span></p>
              <p className="text-gray-500">Beneficiary UPI: <span className="font-semibold text-gray-800">{companyUpiId}</span></p>
            </div>
            <p className="text-xs text-gray-500 animate-pulse">
              Redirecting to your live order tracking timeline...
            </p>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {/* Recipient Artisan Society Card */}
            <div className="bg-[#fdf8f4] border border-handloom-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider font-semibold text-handloom-700 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-handloom-600" /> Beneficiary Weaving Society
                </span>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Account
                </span>
              </div>
              <div>
                <h4 className="font-semibold text-handloom-950 text-base">
                  {recipientName || companyName}
                </h4>
                <p className="text-xs text-gray-600">
                  Bank: <span className="font-medium text-gray-800">{companyBankName}</span>
                </p>
              </div>

              {/* UPI ID with Copy Button */}
              <div className="pt-2 border-t border-handloom-200 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-gray-500 block">Direct UPI ID:</span>
                  <span className="text-sm font-mono font-bold text-handloom-900 select-all">
                    {companyUpiId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-handloom-700 bg-white border border-handloom-300 rounded-lg hover:bg-handloom-50 transition-colors shadow-sm"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy UPI
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Amount Banner */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-center justify-between">
              <div>
                <span className="text-xs text-amber-800 block">Total Amount to Pay</span>
                <span className="text-2xl font-bold text-amber-950 font-serif">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <span className="text-xs text-amber-700 bg-amber-100/80 px-2.5 py-1 rounded-md font-medium">
                No Extra Convenience Fees
              </span>
            </div>

            {/* Dynamic QR Code Section */}
            <div className="text-center bg-white p-4 rounded-xl border border-gray-200 shadow-inner flex flex-col items-center">
              <p className="text-xs font-medium text-gray-700 mb-2.5">
                Scan with Any UPI App (Google Pay, PhonePe, Paytm, BHIM)
              </p>
              <div className="p-3 bg-white border-2 border-dashed border-handloom-400 rounded-xl shadow-sm">
                <QRCodeSVG
                  value={upiDeepLink}
                  size={190}
                  level="H"
                  includeMargin={false}
                />
              </div>

              {/* Supported UPI App Logos / Names */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-[11px] text-gray-600 font-medium">
                <span className="px-2 py-0.5 bg-gray-100 rounded border border-gray-200">GPay</span>
                <span className="px-2 py-0.5 bg-gray-100 rounded border border-gray-200">PhonePe</span>
                <span className="px-2 py-0.5 bg-gray-100 rounded border border-gray-200">Paytm</span>
                <span className="px-2 py-0.5 bg-gray-100 rounded border border-gray-200">BHIM UPI</span>
                <span className="px-2 py-0.5 bg-gray-100 rounded border border-gray-200">Any Bank App</span>
              </div>
            </div>

            {/* Mobile Direct Pay Button */}
            <a
              href={upiDeepLink}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-handloom-700 hover:bg-handloom-800 text-white rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all"
            >
              <span>Pay with UPI App on This Device</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            {/* Payment Confirmation / UTR Entry */}
            <div className="border-t border-gray-200 pt-4 space-y-3">
              <label className="block text-xs font-semibold text-gray-700">
                After paying, enter UPI Reference ID / UTR (or leave blank to auto-verify):
              </label>
              <input
                type="text"
                placeholder="e.g. 423984019284"
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-handloom-500 focus:outline-none font-mono"
              />

              {errorMsg && (
                <p className="text-xs text-red-600">{errorMsg}</p>
              )}

              <button
                type="button"
                onClick={handleVerifyPayment}
                disabled={isVerifying}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold text-sm shadow transition-all disabled:opacity-60"
              >
                {isVerifying ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Verifying with Weavers Bank...
                  </span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>I Have Paid — Confirm & Track Order</span>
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
