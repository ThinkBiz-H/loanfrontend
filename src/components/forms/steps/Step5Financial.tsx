import { useFormContext, Controller } from "react-hook-form";
import type { ApplicationData } from "@/types";
import { FieldWrap, OptionCard } from "@/components/ui/FormFields";
import { inputClassName } from "@/lib/formStyles";

const CREDIT_SCORES = ["720+", "680–719", "620–679", "580–619", "Below 580", "Not Sure"];
const HOUSING = ["Own", "Mortgage", "Rent", "Living with Family"];
const YES_NO = ["Yes", "No"];

export default function Step5Financial() {
  const { register, control, formState: { errors } } = useFormContext<ApplicationData>();

  return (
    <div className="flex flex-col gap-6">
      <FieldWrap label="Estimated Credit Score" required error={errors.creditScore?.message}>
        <Controller
          name="creditScore"
          control={control}
          rules={{ required: "Please select an estimated range" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CREDIT_SCORES.map((c) => (
                <OptionCard key={c} label={c} selected={field.value === c} onClick={() => field.onChange(c)} />
              ))}
            </div>
          )}
        />
      </FieldWrap>

      <FieldWrap label="Housing Status" required error={errors.housingStatus?.message}>
        <Controller
          name="housingStatus"
          control={control}
          rules={{ required: "Please select your housing status" }}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {HOUSING.map((h) => (
                <OptionCard key={h} label={h} selected={field.value === h} onClick={() => field.onChange(h)} />
              ))}
            </div>
          )}
        />
      </FieldWrap>

      <FieldWrap label="Monthly Housing Payment">
        <input className={inputClassName()} placeholder="$1,200 (optional)" {...register("monthlyHousingPayment")} />
      </FieldWrap>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <FieldWrap label="Active Checking Account?" required error={errors.hasCheckingAccount?.message}>
          <Controller
            name="hasCheckingAccount"
            control={control}
            rules={{ required: "Please select an option" }}
            render={({ field }) => (
              <div className="grid grid-cols-2 gap-3">
                {YES_NO.map((y) => (
                  <OptionCard key={y} label={y} selected={field.value === y} onClick={() => field.onChange(y)} />
                ))}
              </div>
            )}
          />
        </FieldWrap>

        <FieldWrap label="Direct Deposit?">
          <Controller
            name="hasDirectDeposit"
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
    </div>
  );
}
