import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function FinalCta() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-[var(--color-navy)] px-8 py-14 md:px-16 md:py-16 text-center flex flex-col items-center gap-6"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
            <ShieldCheck className="h-6 w-6 text-[var(--color-green)]" />
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-white max-w-xl leading-tight">
            See your loan options without any commitment
          </h2>
          <p className="text-white/65 max-w-md">
            It takes about five minutes, and checking your rate never affects your credit score.
          </p>
          <ButtonLink to="/apply" size="lg" className="mt-2">
            Check My Rate <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </motion.div>
      </Container>
    </section>
  );
}
