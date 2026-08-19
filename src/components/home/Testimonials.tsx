import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];

  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-20 md:py-24 bg-white border-y border-[var(--color-border)]">
      <Container>
        <SectionHeading eyebrow="Borrower stories" title="What people are saying" />

        <div className="mt-12 max-w-2xl mx-auto">
          <div className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-8 md:p-10 min-h-[260px] flex flex-col justify-between">
            <Quote className="h-8 w-8 text-[var(--color-navy-100)]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col justify-center gap-6 py-4"
              >
                <p className="text-lg md:text-xl text-[var(--color-navy)] leading-relaxed font-medium">
                  "{t.quote}"
                </p>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="font-semibold text-[var(--color-navy)] text-sm">{t.name}</p>
                    <p className="text-xs text-[var(--color-ink-faint)]">{t.location}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-tabular text-[var(--color-ink-soft)]">
                    <span className="rounded-full bg-white border border-[var(--color-border)] px-3 py-1">{t.amount}</span>
                    <span className="rounded-full bg-white border border-[var(--color-border)] px-3 py-1">{t.purpose}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] hover:bg-[var(--color-navy-50)] transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4 text-[var(--color-navy)]" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-[var(--color-green)]" : "w-1.5 bg-[var(--color-border)]"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] hover:bg-[var(--color-navy-50)] transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4 text-[var(--color-navy)]" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
