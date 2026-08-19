import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, EyeOff } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import LedgerRule from "@/components/ui/LedgerRule";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
const slides = [
  {
    badge: "Trusted by a nationwide lending network",
    title: "Personal Loans\nMade Simple.",
    description:
      "Check your loan options in minutes through our secure pre-qualification process. No paperwork upfront, no obligation, no impact on your credit score.",

    buttonText: "Check My Rate",
    buttonLink: "/apply",

    amount: 15000,
    amountLabel: "requested amount",

    apr: "7.99% – 24.99%",
    term: "24 – 60 months",
    payment: "$286 / mo",
  },

  {
    badge: "Business financing for growing companies",
    title: "Business Loans\nMade Simple.",
    description:
      "Get funding for equipment, expansion, payroll, inventory and working capital with fast approvals.",

    buttonText: "Apply for Business Loan",
    buttonLink: "/business-loans/apply",

    amount: 50000,
    amountLabel: "business financing",

    apr: "6.99% – 18.99%",
    term: "12 – 84 months",
    payment: "$899 / mo",
  },
];
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-navy)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.5) 39px, rgba(255,255,255,0.5) 40px)",
        }}
        aria-hidden="true"
      />
      <Container className="relative py-20 md:py-28 lg:py-32">
        <Swiper
          modules={[Autoplay, Pagination]}
          loop={true}
          speed={1500} // Transition smooth (1.5 sec)
          autoplay={{
            delay: 9000, // 9 sec baad next slide
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.title}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
                {/* LEFT */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="lg:col-span-7 flex flex-col gap-7"
                >
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/8 border border-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/85 uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-green)]" />
                    {slide.badge}
                  </span>

                  <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] text-white whitespace-pre-line">
                    {slide.title}
                  </h1>

                  <LedgerRule className="w-40" />

                  <p className="text-lg text-white/70 leading-relaxed max-w-lg">
                    {slide.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <ButtonLink to={slide.buttonLink} size="lg">
                      {slide.buttonText}
                      <ArrowRight className="h-4 w-4" />
                    </ButtonLink>

                    <ButtonLink
                      to="/how-it-works"
                      variant="outline"
                      size="lg"
                      className="!border-white/25 !text-white hover:!bg-white/10"
                    >
                      See How It Works
                    </ButtonLink>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-4 text-sm text-white/60">
                    <span className="flex items-center gap-2">
                      <EyeOff className="h-4 w-4 text-[var(--color-green)]" />
                      No impact on credit score
                    </span>

                    <span className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-[var(--color-green)]" />
                      Results in minutes
                    </span>
                  </div>
                </motion.div>

                {/* RIGHT */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="lg:col-span-5"
                >
                  <div className="rounded-2xl bg-white p-7 md:p-8 shadow-[var(--shadow-raised)]">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)] mb-1">
                      Sample Pre-Qualification
                    </p>

                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-3xl font-semibold text-[var(--color-navy)]">
                        $<AnimatedCounter to={slide.amount} />
                      </span>

                      <span className="text-sm text-[var(--color-ink-faint)]">
                        {slide.amountLabel}
                      </span>
                    </div>

                    <div className="flex flex-col gap-4">
                      {[
                        {
                          label: "Estimated APR range",
                          value: slide.apr,
                        },
                        {
                          label: "Term length",
                          value: slide.term,
                        },
                        {
                          label: "Est. monthly payment",
                          value: slide.payment,
                        },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between border-b border-[var(--color-border)] pb-3 last:border-none"
                        >
                          <span className="text-sm text-[var(--color-ink-soft)]">
                            {row.label}
                          </span>

                          <span className="text-sm font-semibold text-[var(--color-navy)]">
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-2 rounded-lg bg-[var(--color-green-50)] px-4 py-3">
                      <ShieldCheck className="h-4 w-4 text-[var(--color-green-700)]" />
                      <p className="text-xs text-[var(--color-green-700)]">
                        Illustrative example only. Your actual rate and terms
                        depend on the lender and your qualifications.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}
