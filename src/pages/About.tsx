import { Target, Eye, HandHeart, Users, Building2, Award, ArrowRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { ButtonLink } from "@/components/ui/Button";
import Seo from "@/components/shared/Seo";

const VALUES = [
  { icon: Target, title: "Our Mission", description: "To make comparing personal loan options as simple and transparent as checking a bank statement, so borrowers can make informed decisions with confidence." },
  { icon: Eye, title: "Our Vision", description: "A lending marketplace where clear terms and honest matching replace confusing paperwork and pressure tactics, for every borrower we serve." },
  { icon: HandHeart, title: "Our Values", description: "Transparency in every disclosure, security in every submission, and respect for your time throughout the entire process." },
];

const STATS = [
  { icon: Award, value: 12, suffix: "+", label: "Years of experience" },
  { icon: Users, value: 480000, suffix: "+", label: "Customers served" },
  { icon: Building2, value: 60, suffix: "+", label: "Lending partners" },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Clearpath Lending"
        description="Learn about Clearpath Lending's mission to make personal loan matching transparent, secure, and simple for U.S. consumers."
        path="/about"
      />
      <PageHero
        eyebrow="About us"
        title="A clearer path to the right loan"
        description="Clearpath Lending was built on a simple idea: comparing loan options shouldn't require handing over your information to a dozen different websites."
      />

      <section className="py-20 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div className="flex flex-col gap-5">
              <SectionHeading eyebrow="Our story" title="Built by people who found lending confusing too" align="left" />
              <p className="text-[15px] text-[var(--color-ink-soft)] leading-relaxed">
                Founded in 2014, Clearpath Lending started as a small team frustrated by how opaque personal loan shopping had become: scattered rate quotes, inconsistent disclosures, and hard credit pulls just to see what you might qualify for.
              </p>
              <p className="text-[15px] text-[var(--color-ink-soft)] leading-relaxed">
                Today, we operate a single, secure pre-qualification form that's matched against a growing network of U.S. lending partners, so you can see your options without the runaround. We're not a lender ourselves. We're the bridge that gets you to the ones that fit.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {STATS.map((s) => (
                <Card key={s.label} className="p-6 flex flex-col gap-3">
                  <s.icon className="h-5 w-5 text-[var(--color-green-700)]" />
                  <p className="font-tabular text-2xl font-semibold text-[var(--color-navy)]">
                    <AnimatedCounter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-xs text-[var(--color-ink-faint)] leading-snug">{s.label}</p>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 bg-white border-y border-[var(--color-border)]">
        <Container>
          <SectionHeading eyebrow="What drives us" title="Mission, vision, and values" />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((v) => (
              <Card key={v.title} hoverable className="p-7 flex flex-col gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-navy-50)]">
                  <v.icon className="h-5 w-5 text-[var(--color-navy)]" />
                </span>
                <h3 className="font-display text-lg font-semibold text-[var(--color-navy)]">{v.title}</h3>
                <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">{v.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="rounded-3xl bg-[var(--color-navy)] px-8 py-14 md:px-16 text-center flex flex-col items-center gap-6">
            <h2 className="text-3xl md:text-4xl font-semibold text-white max-w-lg leading-tight">
              See why thousands of borrowers start here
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
