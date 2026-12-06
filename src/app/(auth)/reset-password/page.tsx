"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, KeySquare, Loader2 } from "lucide-react";
import AuthCard from "@/components/common/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForgotPasswordResetMutation } from "@/redux/features/auth/authApi";
import { setNewPasswordSchema } from "@/schemas/auth.schema";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [resetPassword, { isLoading }] = useForgotPasswordResetMutation();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const validation = setNewPasswordSchema.safeParse({ password, confirmPassword });
    if (!validation.success) {
      setError(validation.error.issues[0]?.message || "Check your password.");
      return;
    }
    const token = sessionStorage.getItem("forgotPasswordToken") || "";
    if (!token) {
      setError("Your recovery session has expired. Please request a new code.");
      return;
    }
    try {
      await resetPassword({ token, password: validation.data.password }).unwrap();
      sessionStorage.removeItem("forgotPasswordToken");
      router.replace("/login");
    } catch (requestError) {
      const message = (requestError as { data?: { message?: string } })?.data?.message;
      setError(message || "Unable to update your password. Please try again.");
    }
  };

  return (
    <AuthCard
      icon={<KeySquare className="h-6 w-6" />}
      title="Set New Password"
      description="Use at least 6 characters, including one letter and one number."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2 text-left">
          <Label htmlFor="password" className="text-xs font-semibold text-slate-700">New Password</Label>
          <Input id="password" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} disabled={isLoading} className="h-11 rounded-lg" />
        </div>
        <div className="space-y-2 text-left">
          <Label htmlFor="confirmPassword" className="text-xs font-semibold text-slate-700">Confirm Password</Label>
          <Input id="confirmPassword" type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} disabled={isLoading} className="h-11 rounded-lg" />
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={isLoading} className="w-full h-11 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-lg gap-2">
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Update password
        </Button>
        <Link href="/forgot-password" className="flex items-center justify-center gap-2 text-sm text-slate-600 hover:text-blue-600">
          <ArrowLeft className="h-4 w-4" /> Start recovery again
        </Link>
      </form>
    </AuthCard>
  );
}
