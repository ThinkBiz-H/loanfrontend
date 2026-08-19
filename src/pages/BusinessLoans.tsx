import { motion } from "framer-motion";
import {
  Wallet, Forklift, PackageSearch, TrendingUp, RefreshCcw, Megaphone, Users, Building2,
  CheckCircle2, ArrowRight, Landmark, Percent, CalendarClock,
} from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import TrustBadges from "@/components/shared/TrustBadges";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { BUSINESS_LOAN_USES } from "@/data/businessLoanUses";
import { BUSINESS_LOANS_FAQ } from "@/data/businessLoanFaq";
import Seo from "@/components/shared/Seo";

const ICONS: Record<string, typeof Wallet> = {
  Wallet, Forklift, PackageSearch, TrendingUp, RefreshCcw, Megaphone, Users, Building2,
};

const FINANCING_TYPES = [
  { icon: Landmark, title: "Term Loans", amount: "$5,000 – $500,000", desc: "A lump sum repaid over a fixed schedule, typically 1–5 years." },
  { icon: Percent, title: "Line of Credit", amount: "Up to $250,000", desc: "Draw funds as needed and only pay interest on what you use." },
  { icon: CalendarClock, title: "Short-Term Financing", amount: "$5,000 – $150,000", desc: "Fast funding for time-sensitive needs, repaid over 3–18 months." },
];

const REQUIREMENTS = [
  "At least 6 months in business (varies by lending partner)",
  "Minimum monthly revenue, typically $8,000+",
  "A U.S.-registered business with an active business bank account",
  "Valid business documentation (EIN optional but recommended)",
];

export default function BusinessLoans() {
  return (
    <>
      <Seo
        title="Business Loans | Clearpath Lending"
        description="Explore business financing from $5,000 to $500,000 for working capital, equipment, expansion, and more. Compare offers from vetted lending partners."
        path="/business-loans"
      />
      <PageHero
        eyebrow="Business Loans"
        title="Capital built around how your business runs"
        description="From working capital to equipment financing, compare offers from lenders who understand the rhythm of running a business, not just a credit score."
      >
        <ButtonLink to="/business-loans/apply" size="lg" className="mt-2 w-fit">
          Check My Business Rate <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </PageHero>
      <TrustBadges />

      <section className="py-20 md:py-24">
        <Container>
          <SectionHeading eyebrow="Financing types" title="Choose the structure that fits your business" align="left" />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {FINANCING_TYPES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card className="p-7 h-full flex flex-col gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-blue-50)]">
                    <f.icon className="h-5 w-5 text-[var(--color-blue-700)]" />
                  </span>
                  <h3 className="font-semibold text-[var(--color-navy)] text-lg">{f.title}</h3>
                  <p className="font-tabular text-sm font-semibold text-[var(--color-green-700)]">{f.amount}</p>
                  <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 bg-white border-y border-[var(--color-border)]">
        <Container>
          <SectionHeading eyebrow="Common uses" title="What business owners use financing for" />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_LOAN_USES.map((use, i) => {
              const Icon = ICONS[use.icon];
              return (
                <motion.div
                  key={use.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Card hoverable className="p-6 h-full flex flex-col gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-navy-50)]">
                      <Icon className="h-5 w-5 text-[var(--color-navy)]" />
                    </span>
                    <h3 className="font-semibold text-[var(--color-navy)]">{use.title}</h3>
                    <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">{use.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            <div>
              <SectionHeading eyebrow="Why Clearpath Lending" title="Built for how businesses actually get funded" align="left" />
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "One application matched against lenders who specialize in your industry and size",
                  "A soft credit check that never affects your personal or business score",
                  "Separate tracking from any personal loan you may also have open",
                  "Transparent rates, terms, and repayment structure before you accept anything",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[var(--color-green)] flex-shrink-0 mt-0.5" />
                    <span className="text-[15px] text-[var(--color-ink-soft)] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading eyebrow="Eligibility" title="What your business will need" align="left" />
              <div className="mt-8 rounded-2xl border border-[var(--color-border)] bg-white p-7">
                <ul className="flex flex-col gap-4">
                  {REQUIREMENTS.map((req) => (
                    <li key={req} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-[var(--color-blue-600)] flex-shrink-0 mt-0.5" />
                      <span className="text-[15px] text-[var(--color-ink-soft)] leading-relaxed">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 bg-white border-t border-[var(--color-border)]">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Business loan questions" />
          <div className="mt-10">
            <Accordion items={BUSINESS_LOANS_FAQ} />
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="rounded-3xl bg-[var(--color-navy)] px-8 py-14 md:px-16 text-center flex flex-col items-center gap-6">
            <h2 className="text-3xl md:text-4xl font-semibold text-white max-w-lg leading-tight">
              See what your business could qualify for
            </h2>
            <ButtonLink to="/business-loans/apply" size="lg">
              Check My Business Rate <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
