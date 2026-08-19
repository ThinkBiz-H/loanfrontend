import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const BENEFITS = [
  "Fast decisions from a network of vetted lending partners",
  "A simple, guided process with no confusing paperwork",
  "Safe & secure handling of your personal information",
  "No hidden fees to submit or review your request",
];

const STATS = [
  { value: 12, suffix: "+", label: "Years connecting borrowers to lenders" },
  { value: 480000, suffix: "+", label: "Pre-qualification requests processed" },
  { value: 60, suffix: "+", label: "Lending partners in our network" },
];

export default function Benefits() {
  return (
    <section className="py-20 md:py-24 bg-[var(--color-navy)]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-6"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-green)]">
              Why borrowers choose us
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight max-w-md">
              Built around clarity, not fine print
            </h2>
            <ul className="flex flex-col gap-4 mt-2">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[var(--color-green)] flex-shrink-0 mt-0.5" />
                  <span className="text-white/75 text-[15px] leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-5">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl bg-white/6 border border-white/10 p-7"
              >
                <p className="font-tabular text-3xl md:text-4xl font-semibold text-white">
                  <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-white/60 leading-snug">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
