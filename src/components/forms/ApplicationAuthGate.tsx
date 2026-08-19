import { UserPlus, LogIn, ArrowRight } from "lucide-react";
import { useLocation } from "react-router-dom";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import LedgerRule from "@/components/ui/LedgerRule";

const STEPS = [
  "Create a free account in under a minute",
  "Log in to your personal dashboard",
  "Complete your application and upload documents",
  "Track review, approval, and funding status in real time",
];

export default function ApplicationAuthGate({ loanTypeLabel }: { loanTypeLabel: string }) {
  const location = useLocation();

  return (
    <Card className="p-7 md:p-10 max-w-xl mx-auto">
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-green-700)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-green)]" />
        Before you apply
      </span>
      <h2 className="mt-3 font-display text-2xl md:text-3xl font-semibold text-[var(--color-navy)] leading-tight">
        Create an account to start your {loanTypeLabel} application
      </h2>
      <p className="mt-3 text-[15px] text-[var(--color-ink-soft)] leading-relaxed">
        We moved applications behind a free account so you can save your progress, upload documents securely, and
        track your status, instead of starting over every time.
      </p>

      <LedgerRule className="my-7 w-full" />

      <ol className="flex flex-col gap-4">
        {STEPS.map((step, i) => (
          <li key={step} className="flex items-start gap-3">
            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-navy-50)] text-[11px] font-bold text-[var(--color-navy)]">
              {i + 1}
            </span>
            <span className="text-sm text-[var(--color-ink-soft)] leading-relaxed pt-0.5">{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <ButtonLink to="/register" state={{ from: location.pathname }} size="lg" className="flex-1 justify-center">
          <UserPlus className="h-4 w-4" /> Create Account
        </ButtonLink>
        <ButtonLink
          to="/login"
          state={{ from: location.pathname }}
          variant="outline"
          size="lg"
          className="flex-1 justify-center"
        >
          <LogIn className="h-4 w-4" /> Log In <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </div>
    </Card>
  );
}
