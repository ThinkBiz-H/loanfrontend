import { useFormContext, Controller } from "react-hook-form";
import type { ApplicationData } from "@/types";
import { FieldWrap, OptionCard } from "@/components/ui/FormFields";
import { inputClassName } from "@/lib/formStyles";

const STATUSES = ["Full-Time", "Part-Time", "Self-Employed", "Retired", "Military", "Unemployed"];
const SOURCES = ["Salary", "Self-Employment", "Pension", "Social Security", "Other"];

export default function Step4Employment() {
  const { register, control, formState: { errors } } = useFormContext<ApplicationData>();

  return (
    <div className="flex flex-col gap-6">
      <FieldWrap label="Employment Status" required error={errors.employmentStatus?.message}>
        <Controller
          name="employmentStatus"
          control={control}
          rules={{ required: "Please select your employment status" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {STATUSES.map((s) => (
                <OptionCard key={s} label={s} selected={field.value === s} onClick={() => field.onChange(s)} />
              ))}
            </div>
          )}
        />
      </FieldWrap>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldWrap label="Employer Name">
          <input className={inputClassName()} placeholder="Optional" {...register("employerName")} />
        </FieldWrap>
        <FieldWrap label="Monthly Gross Income" required error={errors.monthlyIncome?.message}>
          <input
            className={inputClassName(!!errors.monthlyIncome)}
            placeholder="$4,500"
            {...register("monthlyIncome", { required: "Monthly income is required" })}
          />
        </FieldWrap>
      </div>

      <FieldWrap label="Income Source" required error={errors.incomeSource?.message}>
        <Controller
          name="incomeSource"
          control={control}
          rules={{ required: "Please select an income source" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SOURCES.map((s) => (
                <OptionCard key={s} label={s} selected={field.value === s} onClick={() => field.onChange(s)} />
              ))}
            </div>
          )}
        />
      </FieldWrap>
    </div>
  );
}
