import { motion } from "framer-motion";
import { Layers, HeartPulse, AlertTriangle, Hammer, Briefcase, Heart, Plane, Wrench, CheckCircle2, ArrowRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import TrustBadges from "@/components/shared/TrustBadges";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { LOAN_USES } from "@/data/loanUses";
import { LOAN_RANGES } from "@/lib/constants";
import Seo from "@/components/shared/Seo";

const ICONS: Record<string, typeof Layers> = {
  Layers, HeartPulse, AlertTriangle, Hammer, Briefcase, Heart, Plane, Wrench,
};

const REQUIREMENTS = [
  "At least 18 years old (19 in AL and NE) and a U.S. resident",
  "A verifiable source of income",
  "An active checking account in your name",
  "A valid mobile number and email address",
];

const LOANS_FAQ = [
  {
    question: "How is a personal loan different from a payday loan?",
    answer: "Personal loans from our network typically offer fixed rates, longer repayment terms measured in months or years, and lower overall costs than short-term payday loans, which are usually due in full on your next payday.",
  },
  {
    question: "Will I know my exact rate before accepting an offer?",
    answer: "Yes. Any lending partner that extends an offer will disclose the specific APR, term, fees, and monthly payment before you're asked to accept or sign anything.",
  },
  {
    question: "Can I use a personal loan for more than one purpose?",
    answer: "Most personal loans are unsecured and disbursed as a lump sum, so you're generally free to use the funds across more than one need, subject to any restrictions set by your specific lender.",
  },
  {
    question: "What if I don't like any of the offers I receive?",
    answer: "You're never obligated to accept an offer. If nothing in your results fits your needs, you can simply decline and there's no cost or consequence for doing so.",
  },
];

export default function PersonalLoans() {
  return (
    <>
      <Seo
        title="Personal Loans | Clearpath Lending"
        description="Explore personal loan amounts from $1,000 to $100,000, common uses, eligibility requirements, and why borrowers choose Clearpath Lending."
        path="/personal-loans"
      />
      <PageHero
        eyebrow="Personal Loans"
        title="One request, a network of options"
        description="Personal loans give you a lump sum with a fixed repayment schedule, well suited for planned expenses or unexpected costs alike."
      >
        <ButtonLink to="/apply" size="lg" className="mt-2 w-fit">
          Check My Rate <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </PageHero>
      <TrustBadges />

      <section className="py-20 md:py-24">
        <Container>
          <SectionHeading eyebrow="Loan amounts" title="Borrow what fits your situation" align="left" />
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {LOAN_RANGES.map((r) => (
              <div key={r.label} className="rounded-2xl border border-[var(--color-border)] p-5 text-center bg-[var(--color-bg)]">
                <p className="font-tabular font-semibold text-[var(--color-navy)]">{r.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 bg-white border-y border-[var(--color-border)]">
        <Container>
          <SectionHeading eyebrow="Common uses" title="What borrowers use personal loans for" />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LOAN_USES.map((use, i) => {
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
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-green-50)]">
                      <Icon className="h-5 w-5 text-[var(--color-green-700)]" />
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
              <SectionHeading eyebrow="Why Clearpath Lending" title="Why borrowers choose our network" align="left" />
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "One simple form matched against dozens of lending partners",
                  "A soft credit check that never affects your score",
                  "Transparent terms disclosed before you accept any offer",
                  "No cost to submit a request or review your options",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[var(--color-green)] flex-shrink-0 mt-0.5" />
                    <span className="text-[15px] text-[var(--color-ink-soft)] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading eyebrow="Eligibility" title="What you'll need to apply" align="left" />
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
          <SectionHeading eyebrow="FAQ" title="Personal loan questions" />
          <div className="mt-10">
            <Accordion items={LOANS_FAQ} />
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="rounded-3xl bg-[var(--color-navy)] px-8 py-14 md:px-16 text-center flex flex-col items-center gap-6">
            <h2 className="text-3xl md:text-4xl font-semibold text-white max-w-lg leading-tight">
              Ready to see what you pre-qualify for?
            </h2>
            <ButtonLink to="/apply" size="lg">
              Check My Rate <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
