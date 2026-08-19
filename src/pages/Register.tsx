import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import { FieldWrap } from "@/components/ui/FormFields";
import FormAlert from "@/components/ui/FormAlert";
import { inputClassName } from "@/lib/formStyles";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth";
import { ApiRequestError } from "@/lib/api";
import type { RegisterPayload } from "@/types";
import Seo from "@/components/shared/Seo";

interface RegisterFormValues extends RegisterPayload {}

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ defaultValues: { acceptPrivacyPolicy: false } });

  const password = watch("password");

  const onSubmit = async (values: RegisterFormValues) => {
    setServerError(null);
    try {
      const result = await registerUser(values);
      if (result.requiresActivation) {
        setSubmitted(true);
      } else {
        navigate("/login", { state: { justRegistered: true } });
      }
    } catch (err) {
      setServerError(err instanceof ApiRequestError ? err.message : "We couldn't create your account. Please try again.");
    }
  };

  if (submitted) {
    return (
      <AuthLayout
        eyebrow="Almost there"
        title="Check your inbox"
        description="We've sent a verification link to your email. Once verified, an account specialist will activate your account so you can log in."
      >
        <div className="flex flex-col gap-4">
          <FormAlert
            tone="success"
            message="Your account was created successfully. Verify your email, then wait for account activation before logging in."
          />
          <Link
            to="/login"
            className="text-sm font-semibold text-[var(--color-blue-600)] hover:text-[var(--color-blue-700)] text-center"
          >
            Return to login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <>
      <Seo title="Create an Account | Clearpath Lending" description="Register for a free Clearpath Lending account to start your loan application." path="/register" />
      <AuthLayout
        eyebrow="Get started"
        title="Create your account"
        description="Register to start a personal or business loan application and track everything from one dashboard."
        footer={
          <>
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-[var(--color-blue-600)] hover:text-[var(--color-blue-700)]">
              Log in
            </Link>
          </>
        }
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          {serverError && <FormAlert tone="error" message={serverError} />}

          <div className="grid grid-cols-2 gap-4">
            <FieldWrap label="First Name" required error={errors.firstName?.message}>
              <input
                className={inputClassName(!!errors.firstName)}
                placeholder="Alex"
                {...register("firstName", { required: "First name is required" })}
              />
            </FieldWrap>
            <FieldWrap label="Last Name" required error={errors.lastName?.message}>
              <input
                className={inputClassName(!!errors.lastName)}
                placeholder="Morgan"
                {...register("lastName", { required: "Last name is required" })}
              />
            </FieldWrap>
          </div>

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

          <FieldWrap label="Mobile Number" required error={errors.phone?.message}>
            <input
              type="tel"
              autoComplete="tel"
              className={inputClassName(!!errors.phone)}
              placeholder="(555) 555-0100"
              {...register("phone", { required: "Mobile number is required", minLength: { value: 10, message: "Enter a valid phone number" } })}
            />
          </FieldWrap>

          <FieldWrap label="Password" required error={errors.password?.message} hint="At least 8 characters, with a number and a letter.">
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

          <FieldWrap label="Confirm Password" required error={errors.confirmPassword?.message}>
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

          <FieldWrap label="" error={errors.acceptPrivacyPolicy?.message}>
            <label className="flex items-start gap-3 text-sm text-[var(--color-ink-soft)] leading-relaxed cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-green)] focus:ring-[var(--color-green)]"
                {...register("acceptPrivacyPolicy", { required: "You must accept the Privacy Policy to continue" })}
              />
              <span>
                I have read and accept the{" "}
                <Link to="/privacy-policy" className="font-medium text-[var(--color-blue-600)] hover:underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link to="/terms-of-service" className="font-medium text-[var(--color-blue-600)] hover:underline">
                  Terms of Service
                </Link>
                .
              </span>
            </label>
          </FieldWrap>

          <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2 w-full justify-center">
            {isSubmitting ? "Creating account…" : "Register"} <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </AuthLayout>
    </>
  );
}
