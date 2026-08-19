import { motion } from "framer-motion";
import { FileText, ShieldCheck, Users, SearchCheck, Landmark, ArrowRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import Seo from "@/components/shared/Seo";

const TIMELINE = [
  {
    icon: FileText,
    title: "Application",
    time: "~5 minutes",
    description: "Tell us about yourself, your income, and how much you're looking to borrow through our six-step secure form.",
  },
  {
    icon: ShieldCheck,
    title: "Verification",
    time: "Instant",
    description: "We run a soft credit inquiry, which does not affect your credit score, to understand your general eligibility.",
  },
  {
    icon: Users,
    title: "Matching",
    time: "Under a minute",
    description: "Your request is compared against the criteria of lending partners in our network to identify potential matches.",
  },
  {
    icon: SearchCheck,
    title: "Review",
    time: "Same day, typically",
    description: "If matched, you'll see one or more offers with clear rates and terms. Compare them and choose, or walk away with no obligation.",
  },
  {
    icon: Landmark,
    title: "Funding",
    time: "Varies by lender",
    description: "Once you accept an offer and complete the lender's own verification, funds are sent according to that lender's process and timeline.",
  },
];

const FAQ = [
  { question: "Does this process guarantee I'll get a loan?", answer: "No. Completing our process means your request is reviewed against lender criteria, but it does not guarantee a match, an offer, or approval. Final decisions are made solely by individual lenders." },
  { question: "How many lenders will see my request?", answer: "Your request is only shared with lending partners whose general criteria appear to align with your profile, not broadcast to our entire network indiscriminately." },
  { question: "Can I stop the process at any point?", answer: "Yes. You are never obligated to accept an offer or continue with a specific lending partner at any stage of the process." },
  { question: "Is there a fee for any part of this process?", answer: "Submitting your request and reviewing offers through Clearpath Lending is always free. Any fees associated with a specific loan would be disclosed directly by the lending partner." },
];

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How It Works | Clearpath Lending"
        description="See the full personal loan pre-qualification process, from application to funding, and what happens at each step."
        path="/how-it-works"
      />
      <PageHero
        eyebrow="How it works"
        title="From application to funding, step by step"
        description="A transparent look at what happens after you submit your pre-qualification request."
      />

      <section className="py-20 md:py-24">
        <Container>
          <div className="relative flex flex-col gap-12 md:gap-16">
            <div className="hidden md:block absolute left-[27px] top-4 bottom-4 w-px bg-[var(--color-border)]" aria-hidden="true" />
            {TIMELINE.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="relative flex gap-6 md:gap-8"
              >
                <span className="relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[var(--color-navy)] shadow-[var(--shadow-card)]">
                  <step.icon className="h-6 w-6 text-white" strokeWidth={2} />
                </span>
                <div className="flex-1 pt-1.5">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-display text-xl font-semibold text-[var(--color-navy)]">
                      {i + 1}. {step.title}
                    </h3>
                    <span className="font-mono text-xs rounded-full bg-[var(--color-blue-50)] text-[var(--color-blue-700)] px-3 py-1">
                      {step.time}
                    </span>
                  </div>
                  <p className="text-[15px] text-[var(--color-ink-soft)] leading-relaxed max-w-xl">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 bg-white border-y border-[var(--color-border)]">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Process questions" />
          <div className="mt-10">
            <Accordion items={FAQ} />
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="rounded-3xl bg-[var(--color-navy)] px-8 py-14 md:px-16 text-center flex flex-col items-center gap-6">
            <h2 className="text-3xl md:text-4xl font-semibold text-white max-w-lg leading-tight">
              Start your pre-qualification request today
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
