import { motion } from "framer-motion";
import { Zap, ShieldCheck, Network, SlidersHorizontal } from "lucide-react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";

const FEATURES = [
  { icon: Zap, title: "Fast Process", description: "Complete pre-qualification in about five minutes and see your options the same day." },
  { icon: ShieldCheck, title: "Secure by Design", description: "Every submission is encrypted in transit, and checking your rate never affects your credit score." },
  { icon: Network, title: "Trusted Lending Network", description: "We match your request against a vetted network of U.S. lenders and lending partners." },
  { icon: SlidersHorizontal, title: "Flexible Loan Amounts", description: "From $1,000 to $100,000, with terms suited to a range of financial situations." },
];

export default function Features() {
  return (
    <section className="py-20 md:py-24">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card hoverable className="p-7 h-full flex flex-col gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-navy-50)]">
                  <f.icon className="h-5 w-5 text-[var(--color-navy)]" strokeWidth={2} />
                </span>
                <h3 className="font-display text-lg font-semibold text-[var(--color-navy)]">{f.title}</h3>
                <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">{f.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
