import { useId, isValidElement, cloneElement } from "react";
import type { ReactElement, ReactNode } from "react";

const LABELABLE_TAGS = new Set(["input", "select", "textarea"]);

export function FieldWrap({
  label,
  required,
  error,
  children,
  hint,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  hint?: string;
}) {
  const generatedId = useId();
  const errorId = `${generatedId}-error`;
  const hintId = `${generatedId}-hint`;

  // Only wire up id/aria attributes when the child is a native form control
  // (single input/select/textarea). Button-group fields (OptionCard grids)
  // render their own accessible labelling via the group's visible text.
  const isNativeControl = isValidElement(children) && typeof (children as ReactElement).type === "string" && LABELABLE_TAGS.has((children as ReactElement).type as string);
  const describedBy = [error ? errorId : null, hint && !error ? hintId : null].filter(Boolean).join(" ") || undefined;

  let fieldId: string | undefined;
  let content = children;
  if (isNativeControl) {
    fieldId = generatedId;
    content = cloneElement(children as ReactElement<Record<string, unknown>>, {
      id: fieldId,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy,
    });
  }

  return (
    <div className="flex flex-col gap-1.5">
      {isNativeControl ? (
        <label htmlFor={fieldId} className="text-sm font-medium text-[var(--color-navy)]">
          {label} {required && <span className="text-[var(--color-red)]">*</span>}
        </label>
      ) : (
        <span id={`${generatedId}-label`} className="text-sm font-medium text-[var(--color-navy)]">
          {label} {required && <span className="text-[var(--color-red)]">*</span>}
        </span>
      )}
      {isNativeControl ? (
        content
      ) : (
        <div role="group" aria-labelledby={`${generatedId}-label`} aria-describedby={describedBy}>
          {content}
        </div>
      )}
      {hint && !error && <p id={hintId} className="text-xs text-[var(--color-ink-faint)]">{hint}</p>}
      {error && <p id={errorId} role="alert" className="text-xs text-[var(--color-red)]">{error}</p>}
    </div>
  );
}

export function OptionCard({
  label,
  selected,
  onClick,
  sub,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  sub?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-xl border-2 px-4 py-3 text-left transition-all duration-150 ${
        selected
          ? "border-[var(--color-green)] bg-[var(--color-green-50)]"
          : "border-[var(--color-border)] bg-white hover:border-[var(--color-navy-100)]"
      }`}
    >
      <span className={`block text-sm font-semibold ${selected ? "text-[var(--color-green-700)]" : "text-[var(--color-navy)]"}`}>
        {label}
      </span>
      {sub && <span className="block text-xs text-[var(--color-ink-faint)] mt-0.5">{sub}</span>}
    </button>
  );
}
