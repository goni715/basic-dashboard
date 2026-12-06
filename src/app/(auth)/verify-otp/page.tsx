"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Loader2, RotateCcw, ShieldCheck } from "lucide-react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import AuthCard from "@/components/common/auth-card";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  useForgotPasswordResendOtpMutation,
  useForgotPasswordVerifyOtpMutation,
} from "@/redux/features/auth/authApi";
import { forgotPasswordOtpSchema } from "@/schemas/auth.schema";

function VerifyForgotPasswordOtp() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const [otp, setOtp] = useState("");
  const [deadline, setDeadline] = useState(searchParams.get("resendAvailableAt") || "");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [error, setError] = useState("");
  const [verifyOtp, { isLoading }] = useForgotPasswordVerifyOtpMutation();
  const [resendOtp, { isLoading: isResending }] = useForgotPasswordResendOtpMutation();

  useEffect(() => {
    if (!deadline) return;
    const updateCountdown = () => {
      const remaining = Math.ceil((Date.parse(deadline) - Date.now()) / 1000);
      setSecondsLeft(Number.isFinite(remaining) ? Math.max(0, remaining) : 0);
    };
    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, [deadline]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const validation = forgotPasswordOtpSchema.safeParse({ email, otp });
    if (!validation.success) {
      setError(validation.error.issues[0]?.message || "Enter the 6-digit code.");
      return;
    }
    try {
      const response = await verifyOtp(validation.data).unwrap();
      const token = response?.data?.token;
      if (!token) {
        setError("OTP verification did not return a recovery token.");
        return;
      }
      sessionStorage.setItem("forgotPasswordToken", token);
      router.push("/reset-password");
    } catch (requestError) {
      const message = (requestError as { data?: { message?: string } })?.data?.message;
      setError(message || "The code could not be verified. Please try again.");
    }
  };

  const handleResend = async () => {
    if (!email || secondsLeft > 0 || isResending) return;
    setError("");
    try {
      const response = await resendOtp({ email }).unwrap();
      const nextDeadline =
        response?.data?.resendAvailableAt || new Date(Date.now() + 60_000).toISOString();
      setDeadline(nextDeadline);
      window.history.replaceState(
        null,
        "",
        `/verify-otp?email=${encodeURIComponent(email)}&resendAvailableAt=${encodeURIComponent(nextDeadline)}`
      );
    } catch (requestError) {
      const message = (requestError as { data?: { message?: string } })?.data?.message;
      setError(message || "Unable to resend the code.");
    }
  };

  return (
    <AuthCard
      icon={<ShieldCheck className="h-6 w-6" />}
      title="Verify recovery code"
      description={`Enter the 6-digit code sent to ${email || "your email address"}.`}
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="flex justify-center">
          <InputOTP
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            inputMode="numeric"
            value={otp}
            onChange={(value) => setOtp(value.replace(/\D/g, ""))}
            disabled={isLoading}
          >
            <InputOTPGroup className="gap-2">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <InputOTPSlot key={index} index={index} className="w-10 h-12 rounded-lg border" />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </div>
        {error && <p role="alert" className="text-center text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={isLoading || otp.length !== 6 || !email} className="w-full h-11 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-lg gap-2">
          {isLoading && <Loader2 className="h-4 w-4 animate-spin" />} Verify code
        </Button>
      </form>
      <div className="mt-4 text-center text-sm text-slate-500">
        {secondsLeft > 0 ? (
          <>Resend available in <strong className="tabular-nums text-slate-800">{secondsLeft}s</strong></>
        ) : (
          <button type="button" onClick={handleResend} disabled={isResending || !email} className="inline-flex items-center gap-2 font-semibold text-teal-600 disabled:opacity-50">
            <RotateCcw className="h-4 w-4" /> {isResending ? "Sending..." : "Resend code"}
          </button>
        )}
      </div>
      <Link href="/forgot-password" className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-600 hover:text-blue-600">
        <ArrowLeft className="h-4 w-4" /> Change email
      </Link>
    </AuthCard>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-slate-400">Loading verification...</div>}>
      <VerifyForgotPasswordOtp />
    </Suspense>
  );
}
