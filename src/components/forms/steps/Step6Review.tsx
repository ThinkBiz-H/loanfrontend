import { useFormContext, Controller } from "react-hook-form";
import type { ApplicationData } from "@/types";
import { FieldWrap, OptionCard } from "@/components/ui/FormFields";
import { Link } from "react-router-dom";

const YES_NO = ["Yes", "No"];
const TIMES = ["Morning", "Afternoon", "Evening"];

export default function Step6Review() {
  const { control, register, formState: { errors } } = useFormContext<ApplicationData>();

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <FieldWrap label="U.S. Citizen or Permanent Resident?">
          <Controller
            name="isCitizenOrResident"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-2 gap-3">
                {YES_NO.map((y) => (
                  <OptionCard key={y} label={y} selected={field.value === y} onClick={() => field.onChange(y)} />
                ))}
              </div>
            )}
          />
        </FieldWrap>
        <FieldWrap label="Military Veteran?">
          <Controller
            name="isVeteran"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-2 gap-3">
                {YES_NO.map((y) => (
                  <OptionCard key={y} label={y} selected={field.value === y} onClick={() => field.onChange(y)} />
                ))}
              </div>
            )}
          />
        </FieldWrap>
      </div>

      <FieldWrap label="Best Time to Contact You">
        <Controller
          name="bestTimeToContact"
          control={control}
          render={({ field }) => (
            <div className="grid grid-cols-3 gap-3">
              {TIMES.map((t) => (
                <OptionCard key={t} label={t} selected={field.value === t} onClick={() => field.onChange(t)} />
              ))}
            </div>
          )}
        />
      </FieldWrap>

      <div className="ledger-rule my-2" />

      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--color-green)]" {...register("certifyTrue", { required: "This confirmation is required" })} />
          <span className="text-sm text-[var(--color-ink-soft)] leading-relaxed">
            I certify that the information provided is true and accurate.
          </span>
        </label>
        {errors.certifyTrue && <p className="text-xs text-[var(--color-red)]">{errors.certifyTrue.message}</p>}

        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--color-green)]" {...register("agreeTerms", { required: "You must agree to continue" })} />
          <span className="text-sm text-[var(--color-ink-soft)] leading-relaxed">
            I agree to the <Link to="/terms-of-service" className="text-[var(--color-blue-600)] underline" target="_blank">Terms of Service</Link> and{" "}
            <Link to="/privacy-policy" className="text-[var(--color-blue-600)] underline" target="_blank">Privacy Policy</Link>.
          </span>
        </label>
        {errors.agreeTerms && <p className="text-xs text-[var(--color-red)]">{errors.agreeTerms.message}</p>}

        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--color-green)]" {...register("consentContact", { required: "Consent is required to submit" })} />
          <span className="text-sm text-[var(--color-ink-soft)] leading-relaxed">
            I consent to receive calls, emails, and SMS from participating lenders and lending partners regarding loan offers. Consent is not required to obtain credit.
          </span>
        </label>
        {errors.consentContact && <p className="text-xs text-[var(--color-red)]">{errors.consentContact.message}</p>}
      </div>
    </div>
  );
}
