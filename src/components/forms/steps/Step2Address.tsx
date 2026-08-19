import { useFormContext, Controller } from "react-hook-form";
import type { ApplicationData } from "@/types";
import { FieldWrap, OptionCard } from "@/components/ui/FormFields";
import { inputClassName } from "@/lib/formStyles";
import { US_STATES } from "@/lib/constants";

const DURATIONS = ["Less than 1 year", "1–2 years", "3+ years"];

export default function Step2Address() {
  const { register, control, formState: { errors } } = useFormContext<ApplicationData>();

  return (
    <div className="flex flex-col gap-5">
      <FieldWrap label="Street Address" required error={errors.streetAddress?.message}>
        <input className={inputClassName(!!errors.streetAddress)} placeholder="123 Main Street" {...register("streetAddress", { required: "Street address is required" })} />
      </FieldWrap>

      <FieldWrap label="Apartment / Suite">
        <input className={inputClassName()} placeholder="Apt 4B (optional)" {...register("aptSuite")} />
      </FieldWrap>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FieldWrap label="City" required error={errors.city?.message}>
          <input className={inputClassName(!!errors.city)} placeholder="Austin" {...register("city", { required: "City is required" })} />
        </FieldWrap>
        <FieldWrap label="State" required error={errors.state?.message}>
          <select className={inputClassName(!!errors.state)} defaultValue="" {...register("state", { required: "State is required" })}>
            <option value="" disabled>Select state</option>
            {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </FieldWrap>
        <FieldWrap label="ZIP Code" required error={errors.zipCode?.message}>
          <input
            className={inputClassName(!!errors.zipCode)}
            placeholder="78701"
            {...register("zipCode", { required: "ZIP code is required", pattern: { value: /^\d{5}(-\d{4})?$/, message: "Enter a valid ZIP code" } })}
          />
        </FieldWrap>
      </div>

      <FieldWrap label="How long have you lived here?" required error={errors.timeAtAddress?.message}>
        <Controller
          name="timeAtAddress"
          control={control}
          rules={{ required: "Please select an option" }}
          render={({ field }) => (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {DURATIONS.map((d) => (
                <OptionCard key={d} label={d} selected={field.value === d} onClick={() => field.onChange(d)} />
              ))}
            </div>
          )}
        />
      </FieldWrap>
    </div>
  );
}
