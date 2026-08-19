import { Check } from "lucide-react";

const DEFAULT_STEP_LABELS = ["Contact", "Address", "Loan", "Employment", "Financial", "Review"];

export default function ProgressBar({ currentStep, labels }: { currentStep: number; labels?: string[] }) {
  const STEP_LABELS = labels ?? DEFAULT_STEP_LABELS;
  const totalSteps = STEP_LABELS.length;
  const percent = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-xs font-semibold text-[var(--color-green-700)]">{Math.round(percent)}% complete</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[var(--color-border)] overflow-hidden">
        <div
          className="h-full rounded-full bg-[var(--color-green)] transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="hidden md:flex items-center justify-between mt-4">
        {STEP_LABELS.map((label, i) => {
          const step = i + 1;
          const state = step < currentStep ? "done" : step === currentStep ? "active" : "upcoming";
          return (
            <div key={label} className="flex flex-col items-center gap-1.5 flex-1">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                  state === "done"
                    ? "bg-[var(--color-green)] text-white"
                    : state === "active"
                    ? "bg-[var(--color-navy)] text-white"
                    : "bg-[var(--color-border)] text-[var(--color-ink-faint)]"
                }`}
              >
                {state === "done" ? <Check className="h-3 w-3" /> : step}
              </span>
              <span
                className={`text-[11px] font-medium ${
                  state === "upcoming" ? "text-[var(--color-ink-faint)]" : "text-[var(--color-navy)]"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
