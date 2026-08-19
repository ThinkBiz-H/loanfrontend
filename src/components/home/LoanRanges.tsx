import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { LOAN_RANGES } from "@/lib/constants";

export default function LoanRanges() {
  return (
    <section className="py-20 md:py-24 bg-white border-y border-[var(--color-border)]">
      <Container>
        <SectionHeading
          eyebrow="Loan amounts"
          title="Whatever the amount, there's a range for it"
          description="Select the range that fits your need, submit one request, and let our network do the matching."
        />
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {LOAN_RANGES.map((range, i) => (
            <motion.div
              key={range.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 text-center hover:border-[var(--color-navy)] hover:bg-white hover:shadow-[var(--shadow-card)] transition-all duration-250"
            >
              <p className="font-tabular font-semibold text-[var(--color-navy)] text-base md:text-lg">{range.label}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink to="/apply" variant="outline">
            Find My Range <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
