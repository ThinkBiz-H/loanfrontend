import { motion } from "framer-motion";
import { User, Building2, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import LedgerRule from "@/components/ui/LedgerRule";

const LOAN_TYPES = [
  {
    to: "/personal-loans",
    icon: User,
    eyebrow: "For individuals",
    title: "Personal Loans",
    amount: "$1,000 – $100,000",
    description: "A lump sum with a fixed repayment schedule for debt consolidation, medical bills, home projects, and more.",
    tone: "green" as const,
  },
  {
    to: "/business-loans",
    icon: Building2,
    eyebrow: "For business owners",
    title: "Business Loans",
    amount: "$5,000 – $500,000",
    description: "Term loans, lines of credit, and short-term financing for working capital, equipment, and expansion.",
    tone: "blue" as const,
  },
];

export default function LoanTypeCards() {
  return (
    <section className="py-20 md:py-24 bg-white border-y border-[var(--color-border)]">
      <Container>
        <SectionHeading eyebrow="Two paths, one platform" title="Which kind of financing are you looking for?" />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {LOAN_TYPES.map((loan, i) => {
            const accentText = loan.tone === "green" ? "text-[var(--color-green-700)]" : "text-[var(--color-blue-700)]";
            const accentBg = loan.tone === "green" ? "bg-[var(--color-green-50)]" : "bg-[var(--color-blue-50)]";
            return (
              <motion.div
                key={loan.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  to={loan.to}
                  className="group block h-full rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg)] p-8 md:p-10 shadow-[var(--shadow-card)] transition-all duration-300 hover:shadow-[var(--shadow-raised)] hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between">
                    <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accentBg}`}>
                      <loan.icon className={`h-6 w-6 ${accentText}`} strokeWidth={2} />
                    </span>
                    <ArrowUpRight className="h-6 w-6 text-[var(--color-ink-faint)] transition-all duration-300 group-hover:text-[var(--color-navy)] group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>

                  <span className={`mt-6 block text-xs font-semibold uppercase tracking-[0.14em] ${accentText}`}>
                    {loan.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-[var(--color-navy)]">
                    {loan.title}
                  </h3>
                  <p className="mt-2 font-tabular text-sm font-semibold text-[var(--color-ink)]">{loan.amount}</p>

                  <LedgerRule className="mt-6 mb-6 w-full" />

                  <p className="text-[15px] text-[var(--color-ink-soft)] leading-relaxed">{loan.description}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
