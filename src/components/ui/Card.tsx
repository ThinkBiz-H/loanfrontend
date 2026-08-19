import type { ReactNode, HTMLAttributes } from "react";

export default function Card({
  children,
  className = "",
  hoverable = false,
  ...props
}: {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-2xl bg-white border border-[var(--color-border)] shadow-[var(--shadow-card)] ${
        hoverable ? "transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
