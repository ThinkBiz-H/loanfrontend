export function inputClassName(hasError?: boolean) {
  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] outline-none transition-colors focus:border-[var(--color-blue-600)]";
  return `${inputBase} ${hasError ? "border-[var(--color-red)]" : "border-[var(--color-border)]"}`;
}
