import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { FAQ_ITEMS } from "@/data/faq";

export default function FaqPreview() {
  const preview = FAQ_ITEMS.slice(0, 5);
  return (
    <section className="py-20 md:py-24">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Common questions" title="Answers before you apply" />
        <div className="mt-10">
          <Accordion items={preview} />
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink to="/faq" variant="outline">
            View All FAQs
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
