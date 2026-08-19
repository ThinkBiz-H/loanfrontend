import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, ShieldAlert } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import { FieldWrap } from "@/components/ui/FormFields";
import FormAlert from "@/components/ui/FormAlert";
import { inputClassName } from "@/lib/formStyles";
import { Button } from "@/components/ui/Button";
import { api, ApiRequestError } from "@/lib/api";
import Seo from "@/components/shared/Seo";

interface ResetPasswordValues {
  password: string;
  confirmPassword: string;
}

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>();
  const password = watch("password");

  const onSubmit = async (values: ResetPasswordValues) => {
    if (!token) return;
    setServerError(null);
    try {
      await api.post("/auth/reset-password", { token, password: values.password }, { auth: false });
      navigate("/login", { state: { justReset: true } });
    } catch (err) {
      setServerError(
        err instanceof ApiRequestError ? err.message : "This reset link is invalid or has expired. Please request a new one."
      );
    }
  };

  if (!token) {
    return (
      <AuthLayout eyebrow="Password reset" title="Invalid reset link" description="This password reset link is missing or malformed.">
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-red-50)]">
            <ShieldAlert className="h-6 w-6 text-[var(--color-red)]" />
          </span>
          <Link to="/forgot-password" className="text-sm font-semibold text-[var(--color-blue-600)] hover:text-[var(--color-blue-700)]">
            Request a new reset link
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <>
      <Seo title="Reset Password | Clearpath Lending" description="Choose a new password for your Clearpath Lending account." path="/reset-password" />
      <AuthLayout
        eyebrow="Password reset"
        title="Choose a new password"
        description="Your new password must be different from previously used passwords."
        footer={
          <Link to="/login" className="font-semibold text-[var(--color-blue-600)] hover:text-[var(--color-blue-700)]">
            Return to login
          </Link>
        }
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          {serverError && <FormAlert tone="error" message={serverError} />}

          <FieldWrap label="New Password" required error={errors.password?.message} hint="At least 8 characters, with a number and a letter.">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                className={inputClassName(!!errors.password) + " pr-11"}
                placeholder="••••••••"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 8, message: "Password must be at least 8 characters" },
                  pattern: { value: /^(?=.*[A-Za-z])(?=.*\d).+$/, message: "Include at least one letter and one number" },
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--color-ink-faint)] hover:text-[var(--color-ink-soft)]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
              </button>
            </div>
          </FieldWrap>

          <FieldWrap label="Confirm New Password" required error={errors.confirmPassword?.message}>
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              className={inputClassName(!!errors.confirmPassword)}
              placeholder="••••••••"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) => value === password || "Passwords do not match",
              })}
            />
          </FieldWrap>

          <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2 w-full justify-center">
            {isSubmitting ? "Resetting…" : "Reset Password"} <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </AuthLayout>
    </>
  );
}
