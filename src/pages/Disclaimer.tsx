import LegalLayout, { LegalSection } from "@/components/shared/LegalLayout";
import { COMPANY_NAME } from "@/lib/constants";

export default function Disclaimer() {
  return (
    <LegalLayout
      title="Disclaimer"
      description="Important information about the nature of the Clearpath Lending service and the limits of the information on this site."
      path="/disclaimer"
      updated="August 1, 2026"
    >
      <LegalSection title="Not a Lender">
        <p>
          {COMPANY_NAME} is not a lender, does not make credit decisions, and is not a broker or agent for any lender. We operate a lead generation and matching platform that connects consumers who submit a pre-qualification request with independent, third-party lenders and lending partners.
        </p>
      </LegalSection>

      <LegalSection title="No Guarantee of Offers or Approval">
        <p>
          Submitting a pre-qualification request through our website does not guarantee that you will be matched with a lender, that you will receive a loan offer, or that any offer you receive will be approved. Not all applicants qualify, and matching depends on the independent criteria of each lending partner in our network.
        </p>
      </LegalSection>

      <LegalSection title="No Guarantee of Instant Funding">
        <p>
          Funding timelines vary by lending partner and are never guaranteed. References to fast or same-day matching describe our request-review process, not the disbursement of funds, which is controlled entirely by the lender that ultimately extends you an offer.
        </p>
      </LegalSection>

      <LegalSection title="Illustrative Information Only">
        <p>
          Any loan amounts, interest rates, monthly payments, or repayment terms shown on this website, including in examples or sample scenarios, are provided for illustrative purposes only and do not represent an actual offer of credit. Your actual terms, if any, will be determined solely by the lending partner based on your individual application and their underwriting standards.
        </p>
      </LegalSection>

      <LegalSection title="State Availability">
        <p>
          Our matching service and the products offered by lending partners in our network may not be available in all U.S. states, and availability, rates, and terms are subject to change without notice.
        </p>
      </LegalSection>

      <LegalSection title="Your Responsibility">
        <p>
          We encourage you to carefully review the specific terms, rates, and fees of any loan offer before accepting it, and to consult a qualified financial advisor if you have questions about whether a personal loan is right for your situation.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
