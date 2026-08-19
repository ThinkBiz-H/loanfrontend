import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { ShieldCheck, Lock, Clock, BadgeCheck } from "lucide-react";
import LedgerRule from "@/components/ui/LedgerRule";

const SIDE_POINTS = [
  { icon: Lock, label: "Bank-grade 256-bit encryption on every submission" },
  { icon: ShieldCheck, label: "Your dashboard tracks every application in one place" },
  { icon: BadgeCheck, label: "Documents, wallet, and status updates, all in real time" },
  { icon: Clock, label: "Pick up right where you left off, any time" },
];

export default function AuthLayout({
  eyebrow,
  title,
  description,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Brand side */}
      <div className="hidden lg:flex relative flex-col justify-between bg-[var(--color-navy)] px-14 py-14 overflow-hidden">
        <Link to="/" className="flex items-center gap-2.5 relative z-10" aria-label="Clearpath Lending home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 border border-white/15">
            <ShieldCheck className="h-5 w-5 text-white" strokeWidth={2.25} />
          </span>
          <span className="font-display text-lg font-semibold text-white">
            Clearpath<span className="text-[var(--color-green)]">Lending</span>
          </span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 max-w-md"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-green)]">
            Your loan dashboard
          </span>
          <h2 className="mt-3 text-3xl font-semibold text-white leading-tight">
            Every application, document, and update in one secure place.
          </h2>
          <LedgerRule className="mt-6 mb-8 w-28" />
          <ul className="flex flex-col gap-4">
            {SIDE_POINTS.map((p) => (
              <li key={p.label} className="flex items-start gap-3">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <p.icon className="h-4 w-4 text-[var(--color-green)]" />
                </span>
                <span className="text-sm text-white/70 leading-relaxed pt-1.5">{p.label}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <p className="relative z-10 text-xs text-white/40">© {new Date().getFullYear()} Clearpath Lending. All rights reserved.</p>

        {/* subtle background ledger texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #fff 0, #fff 1px, transparent 1px, transparent 32px)",
          }}
        />
      </div>

      {/* Form side */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 md:px-20 bg-[var(--color-bg)]">
        <div className="lg:hidden mb-10">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Clearpath Lending home">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-navy)]">
              <ShieldCheck className="h-5 w-5 text-white" strokeWidth={2.25} />
            </span>
            <span className="font-display text-lg font-semibold text-[var(--color-navy)]">
              Clearpath<span className="text-[var(--color-green)]">Lending</span>
            </span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md mx-auto lg:mx-0"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-green-700)]">
            {eyebrow}
          </span>
          <h1 className="mt-2 text-2xl md:text-3xl font-semibold text-[var(--color-navy)] leading-tight">{title}</h1>
          <p className="mt-2 text-sm text-[var(--color-ink-soft)] leading-relaxed">{description}</p>

          <div className="mt-8">{children}</div>

          {footer && <div className="mt-8 text-center text-sm text-[var(--color-ink-soft)]">{footer}</div>}
        </motion.div>
      </div>
    </div>
  );
}
