import type { ReactNode } from "react";

export default function Badge({
  children,
  tone = "navy",
  className = "",
}: {
  children: ReactNode;
  tone?: "navy" | "green" | "blue" | "neutral";
  className?: string;
}) {
  const tones: Record<string, string> = {
    navy: "bg-[var(--color-navy-50)] text-[var(--color-navy)]",
    green: "bg-[var(--color-green-50)] text-[var(--color-green-700)]",
    blue: "bg-[var(--color-blue-50)] text-[var(--color-blue-700)]",
    neutral: "bg-slate-100 text-[var(--color-ink-soft)]",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
