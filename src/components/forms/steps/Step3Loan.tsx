import { useFormContext, Controller } from "react-hook-form";
import type { ApplicationData } from "@/types";
import { FieldWrap, OptionCard } from "@/components/ui/FormFields";
import { LOAN_RANGES } from "@/lib/constants";

const PURPOSES = [
  "Debt Consolidation", "Credit Card Refinance", "Home Improvement", "Medical Bills",
  "Auto Repair", "Business", "Wedding", "Vacation", "Other",
];

export default function Step3Loan() {
  const { control, formState: { errors } } = useFormContext<ApplicationData>();

  return (
    <div className="flex flex-col gap-8">
      <FieldWrap label="Amount Needed" required error={errors.loanAmount?.message}>
        <Controller
          name="loanAmount"
          control={control}
          rules={{ required: "Please select a loan amount" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {LOAN_RANGES.map((r) => {
                const value = `$${r.min}–$${r.max}`;
                return <OptionCard key={value} label={r.label} selected={field.value === value} onClick={() => field.onChange(value)} />;
              })}
            </div>
          )}
        />
      </FieldWrap>

      <FieldWrap label="Loan Purpose" required error={errors.loanPurpose?.message}>
        <Controller
          name="loanPurpose"
          control={control}
          rules={{ required: "Please select a purpose" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PURPOSES.map((p) => (
                <OptionCard key={p} label={p} selected={field.value === p} onClick={() => field.onChange(p)} />
              ))}
            </div>
          )}
        />
      </FieldWrap>
    </div>
  );
}
