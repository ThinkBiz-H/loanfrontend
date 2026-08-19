import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, MailCheck } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import { FieldWrap } from "@/components/ui/FormFields";
import FormAlert from "@/components/ui/FormAlert";
import { inputClassName } from "@/lib/formStyles";
import { Button } from "@/components/ui/Button";
import { api, ApiRequestError } from "@/lib/api";
import Seo from "@/components/shared/Seo";

interface ForgotPasswordValues {
  email: string;
}

export default function ForgotPassword() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>();

  const onSubmit = async (values: ForgotPasswordValues) => {
    setServerError(null);
    try {
      await api.post("/auth/forgot-password", values, { auth: false });
      setSubmitted(true);
    } catch (err) {
      // For security, we still show the success state even on most errors —
      // but surface a genuine server/network failure so the user can retry.
      if (err instanceof ApiRequestError && err.status >= 500) {
        setServerError("Something went wrong on our end. Please try again in a moment.");
      } else {
        setSubmitted(true);
      }
    }
  };

  if (submitted) {
    return (
      <AuthLayout
        eyebrow="Password reset"
        title="Check your email"
        description="If an account exists for that address, we've sent a link to reset your password. It expires in 60 minutes."
      >
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-green-50)]">
            <MailCheck className="h-6 w-6 text-[var(--color-green-700)]" />
          </span>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-blue-600)] hover:text-[var(--color-blue-700)]"
          >
            <ArrowLeft className="h-4 w-4" /> Return to login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <>
      <Seo title="Forgot Password | Clearpath Lending" description="Reset your Clearpath Lending account password." path="/forgot-password" />
      <AuthLayout
        eyebrow="Password reset"
        title="Forgot your password?"
        description="Enter the email address on your account and we'll send you a link to reset your password."
        footer={
          <Link to="/login" className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-blue-600)] hover:text-[var(--color-blue-700)]">
            <ArrowLeft className="h-3.5 w-3.5" /> Return to login
          </Link>
        }
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          {serverError && <FormAlert tone="error" message={serverError} />}

          <FieldWrap label="Email Address" required error={errors.email?.message}>
            <input
              type="email"
              autoComplete="email"
              className={inputClassName(!!errors.email)}
              placeholder="alex@email.com"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" },
              })}
            />
          </FieldWrap>

          <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2 w-full justify-center">
            {isSubmitting ? "Sending…" : "Send Reset Link"} <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </AuthLayout>
    </>
  );
}
