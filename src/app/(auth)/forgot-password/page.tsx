"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Mail, Send, ShieldAlert } from "lucide-react";
import AuthCard from "@/components/common/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForgotPasswordSendOtpMutation } from "@/redux/features/auth/authApi";
import { forgotPasswordEmailSchema } from "@/schemas/auth.schema";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [sendOtp, { isLoading }] = useForgotPasswordSendOtpMutation();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const validation = forgotPasswordEmailSchema.safeParse({ email });
    if (!validation.success) {
      setError(validation.error.issues[0]?.message || "Enter a valid email address.");
      return;
    }

    try {
      const response = await sendOtp({ email: validation.data.email.toLowerCase() }).unwrap();
      const resendAvailableAt =
        response?.data?.resendAvailableAt || new Date(Date.now() + 60_000).toISOString();
      router.push(
        `/verify-otp?email=${encodeURIComponent(validation.data.email.toLowerCase())}&resendAvailableAt=${encodeURIComponent(resendAvailableAt)}`
      );
    } catch (requestError) {
      const message = (requestError as { data?: { message?: string } })?.data?.message;
      setError(message || "Unable to send the verification code. Please try again.");
    }
  };

  return (
    <AuthCard
      icon={<ShieldAlert className="h-6 w-6" />}
      title="Forgot Password"
      description="Enter your email and we'll send a 6-digit recovery code."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2 text-left">
          <Label htmlFor="email" className="text-xs font-semibold text-slate-700">Email Address</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@example.com"
              disabled={isLoading}
              className="h-11 pl-10 bg-slate-50/50 border-slate-200 rounded-lg"
            />
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="space-y-3">
          <Button type="submit" disabled={isLoading} className="w-full h-11 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-lg gap-2">
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Send recovery code
          </Button>
          <Link href="/login" className="flex items-center justify-center gap-2 text-sm text-slate-600 hover:text-blue-600">
            <ArrowLeft className="h-4 w-4" /> Back to Login
          </Link>
        </div>
      </form>
    </AuthCard>
  );
}
