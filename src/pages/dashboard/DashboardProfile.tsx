import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import {
  BadgeCheck,
  Clock3,
  ShieldAlert,
  ShieldQuestion,
  Camera,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FieldWrap } from "@/components/ui/FormFields";
import { inputClassName } from "@/lib/formStyles";
import FormAlert from "@/components/ui/FormAlert";
import { US_STATES } from "@/lib/constants";
import { api, ApiRequestError } from "@/lib/api";
import { useApiData } from "@/lib/useFetch";
import type { UserProfile } from "@/types";
import {
  SectionSkeleton,
  ErrorState,
} from "@/components/dashboard/DashboardStates";
import Seo from "@/components/shared/Seo";

const KYC_META: Record<
  UserProfile["kycStatus"],
  { label: string; icon: typeof BadgeCheck; className: string }
> = {
  verified: {
    label: "Verified",
    icon: BadgeCheck,
    className: "bg-[var(--color-green-50)] text-[var(--color-green-700)]",
  },
  pending: {
    label: "Pending Review",
    icon: Clock3,
    className: "bg-[var(--color-blue-50)] text-[var(--color-blue-700)]",
  },
  rejected: {
    label: "Rejected",
    icon: ShieldAlert,
    className: "bg-[var(--color-red-50)] text-[var(--color-red)]",
  },
  unverified: {
    label: "Not Started",
    icon: ShieldQuestion,
    className: "bg-slate-100 text-[var(--color-ink-soft)]",
  },
};

function VerificationRow({
  label,
  verified,
}: {
  label: string;
  verified: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-[var(--color-border)] last:border-b-0">
      <span className="text-sm text-[var(--color-ink-soft)]">{label}</span>
      {verified ? (
        <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-green-700)]">
          <BadgeCheck className="h-3.5 w-3.5" /> Verified
        </span>
      ) : (
        <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-faint)]">
          <Clock3 className="h-3.5 w-3.5" /> Pending
        </span>
      )}
    </div>
  );
}

export default function DashboardProfile() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
  };
  const { data, isLoading, error, refetch } =
    useApiData<UserProfile>("/profile");
  const [serverMessage, setServerMessage] = useState<{
    tone: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserProfile>();

  useEffect(() => {
    if (data) reset(data);
  }, [data, reset]);

  const onSubmit = async (values: UserProfile) => {
    setServerMessage(null);
    try {
      await api.put("/profile", values);
      setServerMessage({
        tone: "success",
        text: "Your profile was updated successfully.",
      });
      refetch();
    } catch (err) {
      setServerMessage({
        tone: "error",
        text:
          err instanceof ApiRequestError
            ? err.message
            : "We couldn't save your changes. Please try again.",
      });
    }
  };

  return (
    <>
      <Seo
        title="Profile | Clearpath Lending"
        description="Manage your Clearpath Lending profile."
        path="/dashboard/profile"
      />
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-navy)]">
            Profile
          </h1>
          <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
            Keep your personal and employment details up to date.
          </p>
        </div>

        {isLoading ? (
          <Card>
            <SectionSkeleton rows={6} />
          </Card>
        ) : error ? (
          <Card>
            <ErrorState message={error} onRetry={refetch} />
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-6 md:p-8">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex flex-col gap-6"
              >
                {serverMessage && (
                  <FormAlert
                    tone={serverMessage.tone}
                    message={serverMessage.text}
                  />
                )}

                <div className="flex items-center gap-4">
                  <div className="relative">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-navy-50)] text-lg font-semibold text-[var(--color-navy)] overflow-hidden">
                      {preview ? (
                        <img
                          src={preview}
                          alt="Profile"
                          className="h-full w-full object-cover"
                        />
                      ) : data?.photoUrl ? (
                        <img
                          src={data.photoUrl}
                          alt="Profile"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        `${data?.firstName?.[0] ?? ""}${data?.lastName?.[0] ?? ""}`
                      )}
                    </span>
                    <>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-navy)] text-white border-2 border-white"
                        aria-label="Change profile photo"
                      >
                        <Camera className="h-3 w-3" />
                      </button>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/jpg"
                        className="hidden"
                        onChange={handleImageChange}
                      />
                    </>
                  </div>
                  <div>
                    <p
                      onClick={() => fileInputRef.current?.click()}
                      className="text-sm font-semibold text-[var(--color-navy)] cursor-pointer hover:text-blue-600"
                    >
                      Profile Photo
                    </p>
                    <p className="text-xs text-[var(--color-ink-faint)]">
                      JPG or PNG, up to 5MB
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FieldWrap
                    label="First Name"
                    required
                    error={errors.firstName?.message}
                  >
                    <input
                      className={inputClassName(!!errors.firstName)}
                      {...register("firstName", { required: "Required" })}
                    />
                  </FieldWrap>
                  <FieldWrap
                    label="Last Name"
                    required
                    error={errors.lastName?.message}
                  >
                    <input
                      className={inputClassName(!!errors.lastName)}
                      {...register("lastName", { required: "Required" })}
                    />
                  </FieldWrap>
                  <FieldWrap
                    label="Email Address"
                    error={errors.email?.message}
                  >
                    <input
                      type="email"
                      disabled
                      className={
                        inputClassName(false) + " opacity-60 cursor-not-allowed"
                      }
                      {...register("email")}
                    />
                  </FieldWrap>
                  <FieldWrap
                    label="Phone"
                    required
                    error={errors.phone?.message}
                  >
                    <input
                      type="tel"
                      className={inputClassName(!!errors.phone)}
                      {...register("phone", { required: "Required" })}
                    />
                  </FieldWrap>
                  <FieldWrap
                    label="Date of Birth"
                    required
                    error={errors.dateOfBirth?.message}
                  >
                    <input
                      type="date"
                      className={inputClassName(!!errors.dateOfBirth)}
                      {...register("dateOfBirth", { required: "Required" })}
                    />
                  </FieldWrap>
                  <FieldWrap
                    label="Employment Status"
                    required
                    error={errors.employmentStatus?.message}
                  >
                    <select
                      className={inputClassName(!!errors.employmentStatus)}
                      {...register("employmentStatus", {
                        required: "Required",
                      })}
                    >
                      <option value="">Select status</option>
                      <option value="employed">Employed</option>
                      <option value="self_employed">Self-Employed</option>
                      <option value="unemployed">Unemployed</option>
                      <option value="retired">Retired</option>
                    </select>
                  </FieldWrap>
                  <FieldWrap label="Employer Name">
                    <input
                      className={inputClassName(false)}
                      {...register("employerName")}
                    />
                  </FieldWrap>
                  <FieldWrap
                    label="Monthly Income"
                    required
                    error={errors.monthlyIncome?.message}
                  >
                    <input
                      className={inputClassName(!!errors.monthlyIncome)}
                      placeholder="$5,000"
                      {...register("monthlyIncome", { required: "Required" })}
                    />
                  </FieldWrap>
                </div>

                <FieldWrap
                  label="Street Address"
                  required
                  error={errors.address?.message}
                >
                  <input
                    className={inputClassName(!!errors.address)}
                    {...register("address", { required: "Required" })}
                  />
                </FieldWrap>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <FieldWrap label="City" required error={errors.city?.message}>
                    <input
                      className={inputClassName(!!errors.city)}
                      {...register("city", { required: "Required" })}
                    />
                  </FieldWrap>
                  <FieldWrap
                    label="State"
                    required
                    error={errors.state?.message}
                  >
                    <select
                      className={inputClassName(!!errors.state)}
                      {...register("state", { required: "Required" })}
                    >
                      <option value="">Select</option>
                      {US_STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </FieldWrap>
                  <FieldWrap
                    label="ZIP Code"
                    required
                    error={errors.zipCode?.message}
                  >
                    <input
                      className={inputClassName(!!errors.zipCode)}
                      {...register("zipCode", { required: "Required" })}
                    />
                  </FieldWrap>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="self-start mt-2"
                >
                  {isSubmitting ? "Saving…" : "Save Changes"}
                </Button>
              </form>
            </Card>

            <div className="flex flex-col gap-6">
              <Card className="p-6">
                <h2 className="font-semibold text-[var(--color-navy)] mb-4">
                  KYC Status
                </h2>
                {data && (
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold ${KYC_META[data.kycStatus].className}`}
                  >
                    {(() => {
                      const Icon = KYC_META[data.kycStatus].icon;
                      return <Icon className="h-4 w-4" />;
                    })()}
                    {KYC_META[data.kycStatus].label}
                  </span>
                )}
              </Card>

              <Card className="p-6">
                <h2 className="font-semibold text-[var(--color-navy)] mb-2">
                  Verification
                </h2>
                <div className="mt-2">
                  <VerificationRow
                    label="Identity"
                    verified={!!data?.identityVerified}
                  />
                  <VerificationRow
                    label="Address"
                    verified={!!data?.addressVerified}
                  />
                  <VerificationRow
                    label="Employment"
                    verified={!!data?.employmentVerified}
                  />
                  <VerificationRow
                    label="Income"
                    verified={!!data?.incomeVerified}
                  />
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="font-semibold text-[var(--color-navy)] mb-3">
                  Profile Completion
                </h2>
                <p className="font-tabular text-2xl font-semibold text-[var(--color-navy)]">
                  {data?.profileCompletion ?? 0}%
                </p>
                <div className="h-1.5 w-full rounded-full bg-[var(--color-border)] overflow-hidden mt-3">
                  <div
                    className="h-full rounded-full bg-[var(--color-green)] transition-all duration-500"
                    style={{ width: `${data?.profileCompletion ?? 0}%` }}
                  />
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
