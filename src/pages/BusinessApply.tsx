import { ShieldCheck, Lock, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import BusinessApplyForm from "@/components/forms/BusinessApplyForm";
import ApplicationAuthGate from "@/components/forms/ApplicationAuthGate";
import Seo from "@/components/shared/Seo";
import { useAuth } from "@/lib/auth";
import PageLoader from "@/components/shared/PageLoader";

export default function BusinessApply() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <>
      <Seo
        title="Apply for a Business Loan | Clearpath Lending"
        description="Complete our secure business loan pre-qualification form to see your available financing options."
        path="/business-loans/apply"
      />
      <section className="bg-[var(--color-navy)] py-12 md:py-14">
        <Container>
          <div className="max-w-2xl">
            <h1 className="text-2xl md:text-3xl font-semibold text-white">Check Your Business Financing Options</h1>
            <p className="mt-2 text-white/65 text-sm md:text-base">
              Four quick steps, about five minutes, no impact on your credit score.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <span className="flex items-center gap-1.5 text-xs text-white/60">
                <Lock className="h-3.5 w-3.5 text-[var(--color-green)]" /> Secure &amp; encrypted
              </span>
              <span className="flex items-center gap-1.5 text-xs text-white/60">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-green)]" /> Soft credit check only
              </span>
              <span className="flex items-center gap-1.5 text-xs text-white/60">
                <Clock className="h-3.5 w-3.5 text-[var(--color-green)]" /> ~5 minutes to complete
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container className="max-w-3xl">
          {isLoading ? (
            <PageLoader />
          ) : isAuthenticated ? (
            <BusinessApplyForm />
          ) : (
            <ApplicationAuthGate loanTypeLabel="business loan" />
          )}
        </Container>
      </section>
    </>
  );
}
