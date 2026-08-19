import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import { FieldWrap } from "@/components/ui/FormFields";
import FormAlert from "@/components/ui/FormAlert";
import { inputClassName } from "@/lib/formStyles";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth";
import { ApiRequestError } from "@/lib/api";
import type { LoginPayload } from "@/types";
import Seo from "@/components/shared/Seo";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const justRegistered = (location.state as { justRegistered?: boolean } | null)
    ?.justRegistered;

  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginPayload>({ defaultValues: { rememberMe: true } });

  const onSubmit = async (values: LoginPayload) => {
    setServerError(null);

    try {
      await login(values);

      const state = location.state as {
        from?: string;
        submitAfterLogin?: boolean;
      } | null;

      if (state?.from === "/apply" && state?.submitAfterLogin) {
        navigate("/apply", {
          state: {
            submitAfterLogin: true,
          },
          replace: true,
        });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      if (err instanceof ApiRequestError && err.status === 403) {
        setServerError(
          "Your account is pending activation. We'll email you once an account specialist approves it.",
        );
      } else {
        setServerError(
          err instanceof ApiRequestError
            ? err.message
            : "Invalid email or password.",
        );
      }
    }
  };

  return (
    <>
      <Seo
        title="Log In | Clearpath Lending"
        description="Log in to your Clearpath Lending dashboard to manage your loan applications."
        path="/login"
      />
      <AuthLayout
        eyebrow="Welcome back"
        title="Log in to your account"
        description="Access your dashboard to check application status, upload documents, and manage your wallet."
        footer={
          <>
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[var(--color-blue-600)] hover:text-[var(--color-blue-700)]"
            >
              Register
            </Link>
          </>
        }
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-5"
        >
          {justRegistered && !serverError && (
            <FormAlert
              tone="success"
              message="Account created. Log in once your account has been activated."
            />
          )}
          {serverError && <FormAlert tone="error" message={serverError} />}

          <FieldWrap
            label="Email Address"
            required
            error={errors.email?.message}
          >
            <input
              type="email"
              autoComplete="email"
              className={inputClassName(!!errors.email)}
              placeholder="alex@email.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
          </FieldWrap>

          <FieldWrap label="Password" required error={errors.password?.message}>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                className={inputClassName(!!errors.password) + " pr-11"}
                placeholder="••••••••"
                {...register("password", { required: "Password is required" })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--color-ink-faint)] hover:text-[var(--color-ink-soft)]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4.5 w-4.5" />
                ) : (
                  <Eye className="h-4.5 w-4.5" />
                )}
              </button>
            </div>
          </FieldWrap>

          <div className="flex items-center justify-between -mt-1">
            <label className="flex items-center gap-2 text-sm text-[var(--color-ink-soft)] cursor-pointer">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-green)] focus:ring-[var(--color-green)]"
                {...register("rememberMe")}
              />
              Remember me
            </label>
            <Link
              to="/forgot-password"
              className="text-sm font-medium text-[var(--color-blue-600)] hover:text-[var(--color-blue-700)]"
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="mt-2 w-full justify-center"
          >
            {isSubmitting ? "Logging in…" : "Log In"}{" "}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </AuthLayout>
    </>
  );
}
