import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import LedgerRule from "@/components/ui/LedgerRule";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-navy)] py-16 md:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl flex flex-col gap-5"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-green)]">{eyebrow}</span>
          <h1 className="text-3xl md:text-5xl font-semibold text-white leading-tight">{title}</h1>
          <LedgerRule className="w-32" />
          {description && <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-xl">{description}</p>}
          {children}
        </motion.div>
      </Container>
    </section>
  );
}
