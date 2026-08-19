import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-green)] text-white hover:bg-[var(--color-green-700)] shadow-[0_1px_2px_rgba(10,37,64,0.06)] hover:shadow-[var(--shadow-card-hover)] active:scale-[0.98]",
  secondary:
    "bg-[var(--color-navy)] text-white hover:bg-[var(--color-navy-800)] shadow-[0_1px_2px_rgba(10,37,64,0.06)] hover:shadow-[var(--shadow-card-hover)] active:scale-[0.98]",
  outline:
    "border-2 border-[var(--color-navy)] text-[var(--color-navy)] hover:bg-[var(--color-navy-50)] active:scale-[0.98]",
  ghost:
    "text-[var(--color-navy)] hover:bg-[var(--color-navy-50)]",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[15px]",
  lg: "px-8 py-4 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
}

interface ButtonProps extends CommonProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  to?: undefined;
  children: ReactNode;
}

interface LinkProps extends CommonProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
  to: string;
  children: ReactNode;
  state?: unknown;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => (
    <button ref={ref} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  )
);
Button.displayName = "Button";

export function ButtonLink({ variant = "primary", size = "md", className = "", children, to, ...props }: LinkProps) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </Link>
  );
}
