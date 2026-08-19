import { useState } from "react";
import {
  FormProvider,
  useForm,
  Controller,
  useFormContext,
} from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Lock, ShieldCheck } from "lucide-react";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import ProgressBar from "./ProgressBar";
import SuccessScreen from "./SuccessScreen";
import { FieldWrap, OptionCard } from "@/components/ui/FormFields";
import { inputClassName } from "@/lib/formStyles";
import {
  BUSINESS_LOAN_RANGES,
  BUSINESS_TYPES,
  BUSINESS_INDUSTRIES,
  US_STATES,
} from "@/lib/constants";
import type { BusinessApplicationData } from "@/types";
import { Building2, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const STEP_LABELS = ["Business", "Financials", "Loan", "Owner & Review"];
const TOTAL_STEPS = STEP_LABELS.length;

const STEP_FIELDS: (keyof BusinessApplicationData)[][] = [
  [
    "businessName",
    "businessType",
    "industry",
    "yearsInBusiness",
    "businessAddress",
    "businessCity",
    "businessState",
    "businessZipCode",
    "numberOfEmployees",
  ],
  [
    "annualRevenue",
    "monthlyRevenue",
    "existingBusinessDebt",
    "hasBusinessBankAccount",
  ],
  ["loanAmount", "loanPurpose"],
  [
    "ownerFirstName",
    "ownerLastName",
    "ownerEmail",
    "ownerPhone",
    "certifyTrue",
    "agreeTerms",
    "consentContact",
  ],
];

const LOAN_PURPOSES = [
  "Working Capital",
  "Equipment Purchase",
  "Inventory",
  "Expansion",
  "Debt Refinancing",
  "Marketing",
  "Payroll",
  "Renovation",
  "Other",
];

function generateReference() {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `CB-${new Date().getFullYear()}-${rand}`;
}

function StepBusiness() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<BusinessApplicationData>();
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldWrap
          label="Business Name"
          required
          error={errors.businessName?.message}
        >
          <input
            className={inputClassName(!!errors.businessName)}
            placeholder="Acme Supply Co."
            {...register("businessName", {
              required: "Business name is required",
            })}
          />
        </FieldWrap>
        <FieldWrap
          label="Years in Business"
          required
          error={errors.yearsInBusiness?.message}
        >
          <input
            className={inputClassName(!!errors.yearsInBusiness)}
            placeholder="3"
            {...register("yearsInBusiness", { required: "Required" })}
          />
        </FieldWrap>
      </div>

      <FieldWrap
        label="Business Type"
        required
        error={errors.businessType?.message}
      >
        <Controller
          name="businessType"
          control={control}
          rules={{ required: "Please select a business type" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {BUSINESS_TYPES.map((t) => (
                <OptionCard
                  key={t}
                  label={t}
                  selected={field.value === t}
                  onClick={() => field.onChange(t)}
                />
              ))}
            </div>
          )}
        />
      </FieldWrap>

      <FieldWrap label="Industry" required error={errors.industry?.message}>
        <select
          className={inputClassName(!!errors.industry)}
          {...register("industry", { required: "Please select an industry" })}
          defaultValue=""
        >
          <option value="" disabled>
            Select an industry
          </option>
          {BUSINESS_INDUSTRIES.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </FieldWrap>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldWrap
          label="Business Address"
          required
          error={errors.businessAddress?.message}
        >
          <input
            className={inputClassName(!!errors.businessAddress)}
            placeholder="123 Main St"
            {...register("businessAddress", { required: "Required" })}
          />
        </FieldWrap>
        <FieldWrap label="City" required error={errors.businessCity?.message}>
          <input
            className={inputClassName(!!errors.businessCity)}
            placeholder="Austin"
            {...register("businessCity", { required: "Required" })}
          />
        </FieldWrap>
        <FieldWrap label="State" required error={errors.businessState?.message}>
          <select
            className={inputClassName(!!errors.businessState)}
            {...register("businessState", { required: "Required" })}
            defaultValue=""
          >
            <option value="" disabled>
              Select state
            </option>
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
          error={errors.businessZipCode?.message}
        >
          <input
            className={inputClassName(!!errors.businessZipCode)}
            placeholder="78759"
            {...register("businessZipCode", {
              required: "Required",
              minLength: { value: 5, message: "Enter a valid ZIP" },
            })}
          />
        </FieldWrap>
        <FieldWrap
          label="Number of Employees"
          required
          error={errors.numberOfEmployees?.message}
        >
          <input
            className={inputClassName(!!errors.numberOfEmployees)}
            placeholder="12"
            {...register("numberOfEmployees", { required: "Required" })}
          />
        </FieldWrap>
        <FieldWrap label="EIN" hint="Optional">
          <input
            className={inputClassName(false)}
            placeholder="12-3456789"
            {...register("ein")}
          />
        </FieldWrap>
      </div>
    </div>
  );
}

function StepFinancials() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<BusinessApplicationData>();
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldWrap
          label="Annual Revenue"
          required
          error={errors.annualRevenue?.message}
        >
          <input
            className={inputClassName(!!errors.annualRevenue)}
            placeholder="$450,000"
            {...register("annualRevenue", { required: "Required" })}
          />
        </FieldWrap>
        <FieldWrap
          label="Monthly Revenue"
          required
          error={errors.monthlyRevenue?.message}
        >
          <input
            className={inputClassName(!!errors.monthlyRevenue)}
            placeholder="$38,000"
            {...register("monthlyRevenue", { required: "Required" })}
          />
        </FieldWrap>
        <FieldWrap
          label="Existing Business Debt"
          required
          error={errors.existingBusinessDebt?.message}
          hint="Enter $0 if none"
        >
          <input
            className={inputClassName(!!errors.existingBusinessDebt)}
            placeholder="$0"
            {...register("existingBusinessDebt", { required: "Required" })}
          />
        </FieldWrap>
      </div>

      <FieldWrap
        label="Do you have a dedicated business bank account?"
        required
        error={errors.hasBusinessBankAccount?.message}
      >
        <Controller
          name="hasBusinessBankAccount"
          control={control}
          rules={{ required: "Please select an option" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-3 max-w-xs">
              {["Yes", "No"].map((v) => (
                <OptionCard
                  key={v}
                  label={v}
                  selected={field.value === v}
                  onClick={() => field.onChange(v)}
                />
              ))}
            </div>
          )}
        />
      </FieldWrap>
    </div>
  );
}

function StepLoan() {
  const {
    control,
    formState: { errors },
  } = useFormContext<BusinessApplicationData>();
  return (
    <div className="flex flex-col gap-8">
      <FieldWrap
        label="Loan Amount Needed"
        required
        error={errors.loanAmount?.message}
      >
        <Controller
          name="loanAmount"
          control={control}
          rules={{ required: "Please select a loan amount" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {BUSINESS_LOAN_RANGES.map((r) => {
                const value = `$${r.min}–$${r.max}`;
                return (
                  <OptionCard
                    key={value}
                    label={r.label}
                    selected={field.value === value}
                    onClick={() => field.onChange(value)}
                  />
                );
              })}
            </div>
          )}
        />
      </FieldWrap>

      <FieldWrap
        label="Loan Purpose"
        required
        error={errors.loanPurpose?.message}
      >
        <Controller
          name="loanPurpose"
          control={control}
          rules={{ required: "Please select a purpose" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {LOAN_PURPOSES.map((p) => (
                <OptionCard
                  key={p}
                  label={p}
                  selected={field.value === p}
                  onClick={() => field.onChange(p)}
                />
              ))}
            </div>
          )}
        />
      </FieldWrap>
    </div>
  );
}

function StepOwnerReview() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BusinessApplicationData>();
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldWrap
          label="Owner First Name"
          required
          error={errors.ownerFirstName?.message}
        >
          <input
            className={inputClassName(!!errors.ownerFirstName)}
            placeholder="Jordan"
            {...register("ownerFirstName", { required: "Required" })}
          />
        </FieldWrap>
        <FieldWrap
          label="Owner Last Name"
          required
          error={errors.ownerLastName?.message}
        >
          <input
            className={inputClassName(!!errors.ownerLastName)}
            placeholder="Rivera"
            {...register("ownerLastName", { required: "Required" })}
          />
        </FieldWrap>
        <FieldWrap
          label="Owner Email"
          required
          error={errors.ownerEmail?.message}
        >
          <input
            type="email"
            className={inputClassName(!!errors.ownerEmail)}
            placeholder="jordan@acmesupply.com"
            {...register("ownerEmail", {
              required: "Required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email",
              },
            })}
          />
        </FieldWrap>
        <FieldWrap
          label="Owner Mobile Number"
          required
          error={errors.ownerPhone?.message}
        >
          <input
            type="tel"
            className={inputClassName(!!errors.ownerPhone)}
            placeholder="(555) 555-0100"
            {...register("ownerPhone", {
              required: "Required",
              minLength: { value: 10, message: "Enter a valid phone number" },
            })}
          />
        </FieldWrap>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-[var(--color-border)] bg-white p-5">
        <label className="flex items-start gap-3 text-sm text-[var(--color-ink-soft)] leading-relaxed cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-green)]"
            {...register("certifyTrue", {
              required: "You must certify this information is accurate",
            })}
          />
          I certify that the information provided is true and accurate.
        </label>
        {errors.certifyTrue && (
          <p className="text-xs text-[var(--color-red)] -mt-2">
            {errors.certifyTrue.message}
          </p>
        )}

        <label className="flex items-start gap-3 text-sm text-[var(--color-ink-soft)] leading-relaxed cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-green)]"
            {...register("agreeTerms", {
              required: "You must agree to the Terms of Service",
            })}
          />
          I agree to the Terms of Service and authorize a soft credit check.
        </label>
        {errors.agreeTerms && (
          <p className="text-xs text-[var(--color-red)] -mt-2">
            {errors.agreeTerms.message}
          </p>
        )}

        <label className="flex items-start gap-3 text-sm text-[var(--color-ink-soft)] leading-relaxed cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-green)]"
            {...register("consentContact")}
          />
          I consent to be contacted by phone, email, or text about this
          application.
        </label>
      </div>
    </div>
  );
}

const STEPS = [StepBusiness, StepFinancials, StepLoan, StepOwnerReview];

export default function BusinessApplyForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState("");

  const methods = useForm<BusinessApplicationData>({
    mode: "onSubmit",
    defaultValues: {
      businessName: "",
      businessType: "",
      industry: "",
      yearsInBusiness: "",
      annualRevenue: "",
      monthlyRevenue: "",
      businessAddress: "",
      businessCity: "",
      businessState: "",
      businessZipCode: "",
      ein: "",
      numberOfEmployees: "",
      loanAmount: "",
      loanPurpose: "",
      existingBusinessDebt: "",
      hasBusinessBankAccount: "",
      ownerFirstName: "",
      ownerLastName: "",
      ownerEmail: "",
      ownerPhone: "",
      certifyTrue: false,
      agreeTerms: false,
      consentContact: false,
    },
  });

  const { trigger, handleSubmit } = methods;

  const goNext = async () => {
    const valid = await trigger(STEP_FIELDS[step - 1]);

    if (!valid) return;

    setDirection(1);
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1100));

    toast.success("Business application submitted successfully!");

    setReferenceNumber(generateReference());
    setSubmitted(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <Card className="p-7 md:p-10">
        <SuccessScreen referenceNumber={referenceNumber} />
      </Card>
    );
  }

  const CurrentStep = STEPS[step - 1];

  return (
    <Card className="p-6 md:p-10">
      <div className="mb-8">
        <h3 className="text-center text-lg font-semibold text-[var(--color-navy)] mb-4">
          Select Loan Type
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => navigate("/apply")}
            className="rounded-2xl border border-gray-300 bg-white p-5 text-left transition hover:border-green-500 hover:shadow-md"
          >
            <User className="h-8 w-8 text-green-600 mb-3" />
            <h4 className="text-lg font-semibold">Personal Loan</h4>
            <p className="text-sm text-gray-500 mt-1">
              Fast personal financing with quick approval.
            </p>
          </button>

          <button
            type="button"
            className="rounded-2xl border-2 border-green-600 bg-green-50 p-5 text-left shadow-sm"
          >
            <Building2 className="h-8 w-8 text-green-600 mb-3" />
            <h4 className="text-lg font-semibold">Business Loan</h4>
            <p className="text-sm text-gray-500 mt-1">
              Funding for startups and growing businesses.
            </p>
          </button>
        </div>
      </div>
      <ProgressBar currentStep={step} labels={STEP_LABELS} />

      <FormProvider {...methods}>
        <form
          onSubmit={
            step === TOTAL_STEPS
              ? handleSubmit(onSubmit)
              : (e) => e.preventDefault()
          }
          noValidate
        >
          <div className="mt-8 mb-2">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[var(--color-navy)]">
              {
                [
                  "Business Information",
                  "Business Financials",
                  "Loan Request",
                  "Owner Details & Review",
                ][step - 1]
              }
            </h2>
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="mt-6"
            >
              <CurrentStep />
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between gap-4">
            {step > 1 ? (
              <Button type="button" variant="ghost" onClick={goBack}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
            ) : (
              <span />
            )}

            {step < TOTAL_STEPS ? (
              <Button type="button" onClick={goNext}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => {
                  console.log("Current Step:", step);

                  if (step === TOTAL_STEPS) {
                    handleSubmit(onSubmit)();
                  } else {
                    goNext();
                  }
                }}
              >
                {step === TOTAL_STEPS
                  ? "Check My Business Options"
                  : "Continue"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </form>
      </FormProvider>

      <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="flex items-center gap-1.5 text-xs text-[var(--color-ink-faint)]">
          <Lock className="h-3.5 w-3.5" /> 256-bit SSL secure
        </span>
        <span className="flex items-center gap-1.5 text-xs text-[var(--color-ink-faint)]">
          <ShieldCheck className="h-3.5 w-3.5" /> Soft credit check only
        </span>
      </div>
    </Card>
  );
}
