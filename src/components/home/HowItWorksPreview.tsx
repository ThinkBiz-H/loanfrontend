import { motion } from "framer-motion";
import { FileText, SearchCheck, Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import LedgerRule from "@/components/ui/LedgerRule";

const STEPS = [
  { number: "01", icon: FileText, title: "Complete Application", description: "Answer a few questions about yourself, your income, and how much you're looking to borrow." },
  { number: "02", icon: SearchCheck, title: "Review Eligibility", description: "Your request is checked against the criteria of lenders in our network with a soft credit inquiry." },
  { number: "03", icon: Mail, title: "Receive Loan Offers", description: "If matched, review offers side by side and choose the one that works for you, with no obligation." },
];

export default function HowItWorksPreview() {
  return (
    <section className="py-20 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="The process"
          title="Three steps to see your options"
          description="Built to be fast and transparent, from your first click to a decision you understand."
        />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm text-[var(--color-ink-faint)]">{step.number}</span>
                <LedgerRule className="flex-1" />
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-navy)]">
                <step.icon className="h-5 w-5 text-white" strokeWidth={2} />
              </span>
              <h3 className="font-display text-xl font-semibold text-[var(--color-navy)]">{step.title}</h3>
              <p className="text-[15px] text-[var(--color-ink-soft)] leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
