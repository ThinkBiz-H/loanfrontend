import { Lock, ShieldCheck, BadgeCheck } from "lucide-react";
import Container from "@/components/ui/Container";

const BADGES = [
  { icon: Lock, label: "256-bit SSL Encryption" },
  { icon: ShieldCheck, label: "Soft Credit Check Only" },
  { icon: BadgeCheck, label: "Vetted Lending Partners" },
];

export default function TrustBadges() {
  return (
    <div className="border-y border-[var(--color-border)] bg-white py-6">
      <Container className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
        {BADGES.map((b) => (
          <span key={b.label} className="flex items-center gap-2 text-sm font-medium text-[var(--color-ink-soft)]">
            <b.icon className="h-4 w-4 text-[var(--color-green)]" />
            {b.label}
          </span>
        ))}
      </Container>
    </div>
  );
}
