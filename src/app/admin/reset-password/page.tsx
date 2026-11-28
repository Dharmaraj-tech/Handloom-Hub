"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/client";
import {
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [checkingLink, setCheckingLink] = useState(true);
  const [recoveryReady, setRecoveryReady] = useState(false);
  const [accountEmail, setAccountEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    let active = true;
    const supabase = createClient();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!active) return;
        if (
          (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") &&
          session?.user
        ) {
          setRecoveryReady(true);
          setAccountEmail(session.user.email || "");
          setErrorMsg("");
          setCheckingLink(false);
        }
      }
    );

    const initRecovery = async () => {
      try {
        const errorDescription = searchParams.get("error_description");
        if (errorDescription) {
          throw new Error(errorDescription);
        }

        const code = searchParams.get("code");
        const tokenHash = searchParams.get("token_hash");
        const type = searchParams.get("type");

        if (code) {
          const { data, error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
          if (active && data.user) {
            setRecoveryReady(true);
            setAccountEmail(data.user.email || "");
            return;
          }
        } else if (tokenHash && type === "recovery") {
          const { data, error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: "recovery",
          });
          if (error) throw error;
          if (active && data.user) {
            setRecoveryReady(true);
            setAccountEmail(data.user.email || "");
            return;
          }
        }

        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!active) return;

        if (user) {
          setRecoveryReady(true);
          setAccountEmail(user.email || "");
        } else {
          setErrorMsg(
            "This password reset link is invalid or has expired. Request a new reset email from the Admin Login page."
          );
        }
      } catch (err) {
        if (!active) return;
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "Unable to verify password recovery link."
        );
      } finally {
        if (active) setCheckingLink(false);
      }
    };

    initRecovery();

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, [searchParams]);

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (newPassword.length < 8) {
      setErrorMsg("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg("New password and confirm password do not match.");
      return;
    }

    setIsSaving(true);
    const supabase = createClient();

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setErrorMsg(error.message || "Failed to update password.");
        return;
      }

      setSuccessMsg(
        "Your password has been updated. Redirecting you to the Admin Workspace..."
      );
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        router.push("/admin");
      }, 1800);
    } catch {
      setErrorMsg("Unexpected error while updating password. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#F7F2E8]">
      <div className="w-full max-w-md bg-[#FFFFFF] rounded-[8px] p-8 border border-[#E5D9C9] shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#332B27] text-[#C5A46D] rounded-[8px] flex items-center justify-center mx-auto shadow-sm">
            <KeyRound className="w-5 h-5" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#332B27]">
            Reset Admin Password
          </h1>
          <p className="text-xs text-[#665A50] font-light">
            {accountEmail
              ? `Setting a new password for ${accountEmail}`
              : "Set a new password for your HANDLOOM HUB admin account."}
          </p>
        </div>

        {checkingLink ? (
          <div className="py-6 text-center text-xs text-[#665A50]">
            Verifying password recovery link...
          </div>
        ) : successMsg ? (
          <div className="space-y-4">
            <div className="p-3 bg-[#254C3A]/10 border border-[#254C3A]/30 text-[#254C3A] text-xs rounded-[6px] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
            <Link
              href="/admin"
              className="w-full py-2.5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2"
            >
              <span>Continue to Admin Portal</span>
            </Link>
          </div>
        ) : !recoveryReady ? (
          <div className="space-y-4">
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-[6px] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
            <Link
              href="/admin"
              className="w-full py-2.5 bg-[#332B27] hover:bg-[#1A1412] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Admin Login</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleResetSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#332B27] block">
                  New Password *
                </label>
                <button
                  type="button"
                  onClick={() => setShowPasswords((prev) => !prev)}
                  className="text-[11px] font-medium text-[#722F37] hover:underline flex items-center gap-1"
                >
                  {showPasswords ? (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Hide</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Show</span>
                    </>
                  )}
                </button>
              </div>
              <input
                type={showPasswords ? "text" : "password"}
                required
                minLength={8}
                autoComplete="new-password"
                placeholder="Minimum 8 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#332B27] block">
                Confirm New Password *
              </label>
              <input
                type={showPasswords ? "text" : "password"}
                required
                minLength={8}
                autoComplete="new-password"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-[6px] flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-3 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold transition-all shadow-sm disabled:opacity-60"
            >
              {isSaving ? "Saving New Password..." : "Save New Password"}
            </button>

            <div className="text-center pt-1">
              <Link
                href="/admin"
                className="text-xs text-[#665A50] hover:text-[#722F37] hover:underline inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Back to Admin Login</span>
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function AdminResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#F7F2E8] text-xs text-[#665A50]">
          Loading password recovery...
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
