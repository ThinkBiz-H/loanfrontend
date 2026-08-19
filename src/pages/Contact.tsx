import { Phone, Mail, MapPin, Clock, LifeBuoy } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import ContactForm from "@/components/forms/ContactForm";
import { CONTACT_INFO } from "@/lib/constants";
import Seo from "@/components/shared/Seo";

const INFO_CARDS = [
  { icon: Phone, title: "Call Us", value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone}` },
  { icon: Mail, title: "Email Us", value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
  { icon: MapPin, title: "Visit Us", value: CONTACT_INFO.address },
  { icon: Clock, title: "Business Hours", value: `${CONTACT_INFO.hoursWeekday} · ${CONTACT_INFO.hoursWeekend}` },
];

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us | Clearpath Lending"
        description="Reach the Clearpath Lending support team by phone, email, or contact form for questions about your pre-qualification request."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="We're here to help"
        description="Questions about the process, your application, or a specific offer? Reach out any time."
      />

      <section className="py-20 md:py-24">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {INFO_CARDS.map((c) => (
              <Card key={c.title} className="p-6 flex flex-col gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-navy-50)]">
                  <c.icon className="h-5 w-5 text-[var(--color-navy)]" />
                </span>
                <h3 className="text-sm font-semibold text-[var(--color-navy)]">{c.title}</h3>
                {c.href ? (
                  <a href={c.href} className="text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-blue-600)] transition-colors">{c.value}</a>
                ) : (
                  <p className="text-sm text-[var(--color-ink-soft)] leading-snug">{c.value}</p>
                )}
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <Card className="p-7 md:p-9">
                <h2 className="font-display text-2xl font-semibold text-[var(--color-navy)] mb-1">Send us a message</h2>
                <p className="text-sm text-[var(--color-ink-faint)] mb-7">We typically respond within one business day.</p>
                <ContactForm />
              </Card>
            </div>
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-navy-50)] h-56 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-[var(--color-ink-faint)]">
                  <MapPin className="h-7 w-7" />
                  <span className="text-xs">Map placeholder — Austin, TX office</span>
                </div>
              </div>
              <Card className="p-6 flex flex-col gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-green-50)]">
                  <LifeBuoy className="h-5 w-5 text-[var(--color-green-700)]" />
                </span>
                <h3 className="font-semibold text-[var(--color-navy)] text-sm">Existing applicant?</h3>
                <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">
                  Have your reference number ready when you contact us about a submitted application, it helps our team locate your request faster.
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
