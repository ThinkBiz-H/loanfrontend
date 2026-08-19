import { ShieldCheck, Lock, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import ApplyForm from "@/components/forms/ApplyForm";
import Seo from "@/components/shared/Seo";

export default function Apply() {
  return (
    <>
      <Seo
        title="Apply Now | Clearpath Lending"
        description="Complete our secure six-step personal loan pre-qualification form to see your available loan options."
        path="/apply"
      />

      <section className="bg-[var(--color-navy)] py-12 md:py-14">
        <Container>
          <div className="max-w-2xl">
            <h1 className="text-2xl md:text-3xl font-semibold text-white">
              Check Your Loan Options
            </h1>

            <p className="mt-2 text-white/65 text-sm md:text-base">
              Six quick steps, about five minutes, no impact on your credit
              score.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <span className="flex items-center gap-1.5 text-xs text-white/60">
                <Lock className="h-3.5 w-3.5 text-[var(--color-green)]" />
                Secure &amp; encrypted
              </span>

              <span className="flex items-center gap-1.5 text-xs text-white/60">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-green)]" />
                Soft credit check only
              </span>

              <span className="flex items-center gap-1.5 text-xs text-white/60">
                <Clock className="h-3.5 w-3.5 text-[var(--color-green)]" />
                ~5 minutes to complete
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container className="max-w-3xl">
          <ApplyForm />
        </Container>
      </section>
    </>
  );
}
