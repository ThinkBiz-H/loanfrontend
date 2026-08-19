import { motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, Phone, Home } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { CONTACT_INFO } from "@/lib/constants";

export default function SuccessScreen({ referenceNumber }: { referenceNumber: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center gap-6 py-6"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-green-50)]">
        <CheckCircle2 className="h-8 w-8 text-[var(--color-green-700)]" />
      </span>
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-[var(--color-navy)]">
          Application Received
        </h2>
        <p className="text-[15px] text-[var(--color-ink-soft)] max-w-md">
          Thanks for submitting your pre-qualification request. We're reviewing it against our lending network now.
        </p>
      </div>

      <Card className="w-full max-w-sm p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)] mb-1">Reference Number</p>
        <p className="font-mono text-xl font-semibold text-[var(--color-navy)] tracking-wide">{referenceNumber}</p>
      </Card>

      <div className="w-full max-w-md flex flex-col gap-4 text-left">
        <h2 className="text-sm font-semibold text-[var(--color-navy)] text-center">What happens next</h2>
        {[
          { icon: Clock, text: "We'll review your request against our lending partners, usually within a few hours." },
          { icon: Mail, text: "If matched, you'll receive an email with your available offers to compare." },
          { icon: Phone, text: `Questions in the meantime? Call us at ${CONTACT_INFO.phone}.` },
        ].map((step, i) => (
          <div key={i} className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-white p-4">
            <step.icon className="h-4 w-4 text-[var(--color-green-700)] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">{step.text}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-[var(--color-ink-faint)] max-w-sm leading-relaxed">
        This confirmation is not a loan approval or an offer of credit. Final terms are determined solely by participating lenders.
      </p>

      <ButtonLink to="/" variant="outline">
        <Home className="h-4 w-4" /> Back to Home
      </ButtonLink>
      <Link to="/contact" className="text-sm font-medium text-[var(--color-blue-600)] hover:underline">
        Contact Support
      </Link>
    </motion.div>
  );
}
