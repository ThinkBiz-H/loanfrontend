import type { ReactNode } from "react";
import PageHero from "@/components/shared/PageHero";
import Container from "@/components/ui/Container";
import Seo from "@/components/shared/Seo";

export default function LegalLayout({
  title,
  description,
  path,
  updated,
  children,
}: {
  title: string;
  description: string;
  path: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Seo title={`${title} | Clearpath Lending`} description={description} path={path} />
      <PageHero eyebrow="Legal" title={title} description={`Last updated: ${updated}`} />
      <section className="py-16 md:py-20">
        <Container className="max-w-3xl">
          <div className="prose-legal flex flex-col gap-8">{children}</div>
        </Container>
      </section>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-display text-xl font-semibold text-[var(--color-navy)]">{title}</h2>
      <div className="text-[15px] text-[var(--color-ink-soft)] leading-relaxed flex flex-col gap-3">{children}</div>
    </div>
  );
}
