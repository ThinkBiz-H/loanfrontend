import Hero from "@/components/home/Hero";
import LoanTypeCards from "@/components/home/LoanTypeCards";
import Features from "@/components/home/Features";
import LoanRanges from "@/components/home/LoanRanges";
import HowItWorksPreview from "@/components/home/HowItWorksPreview";
import Benefits from "@/components/home/Benefits";
import Testimonials from "@/components/home/Testimonials";
import FaqPreview from "@/components/home/FaqPreview";
import FinalCta from "@/components/home/FinalCta";
import Seo from "@/components/shared/Seo";

export default function Home() {
  return (
    <>
      <Seo
        title="Clearpath Lending | Personal Loans Made Simple"
        description="Check your personal loan options in minutes with no impact on your credit score. Clearpath Lending connects you to a trusted network of U.S. lenders."
        path="/"
      />
      <Hero />
      <LoanTypeCards />
      <Features />
      <LoanRanges />
      <HowItWorksPreview />
      <Benefits />
      <Testimonials />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
