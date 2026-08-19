import { Compass } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import LedgerRule from "@/components/ui/LedgerRule";
import Seo from "@/components/shared/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found | Clearpath Lending" description="The page you're looking for doesn't exist." path="/404" />
      <section className="py-28 md:py-36">
        <Container className="flex flex-col items-center text-center gap-6 max-w-lg">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-navy-50)]">
            <Compass className="h-7 w-7 text-[var(--color-navy)]" />
          </span>
          <p className="font-mono text-sm text-[var(--color-ink-faint)]">Error 404</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-[var(--color-navy)]">This page took a wrong turn</h1>
          <LedgerRule className="w-32" />
          <p className="text-[var(--color-ink-soft)] leading-relaxed">
            The page you're looking for may have moved or no longer exists. Let's get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <ButtonLink to="/">Back to Home</ButtonLink>
            <ButtonLink to="/apply" variant="outline">Check My Rate</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
