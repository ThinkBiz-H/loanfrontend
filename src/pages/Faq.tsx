import { useMemo, useState } from "react";
import PageHero from "@/components/shared/PageHero";
import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import { FAQ_ITEMS } from "@/data/faq";
import Seo from "@/components/shared/Seo";

export default function Faq() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(FAQ_ITEMS.map((f) => f.category)))], []);
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.category === active);

  return (
    <>
      <Seo
        title="Frequently Asked Questions | Clearpath Lending"
        description="Answers to common questions about personal loan pre-qualification, eligibility, credit checks, funding, and more."
        path="/faq"
      />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Everything you need to know before starting your pre-qualification request."
      />
      <section className="py-20 md:py-24">
        <Container className="max-w-3xl">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === c
                    ? "bg-[var(--color-navy)] text-white"
                    : "bg-white border border-[var(--color-border)] text-[var(--color-ink-soft)] hover:bg-[var(--color-navy-50)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <Accordion items={filtered} key={active} />
        </Container>
      </section>
    </>
  );
}
