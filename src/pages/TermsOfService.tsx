import LegalLayout, { LegalSection } from "@/components/shared/LegalLayout";
import { CONTACT_INFO, COMPANY_NAME } from "@/lib/constants";

export default function TermsOfService() {
  return (
    <LegalLayout
      title="Terms of Service"
      description="The terms and conditions governing your use of the Clearpath Lending website and matching service."
      path="/terms-of-service"
      updated="August 1, 2026"
    >
      <LegalSection title="1. Acceptance of Terms">
        <p>
          By accessing or using the {COMPANY_NAME} website, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or submit a pre-qualification request.
        </p>
      </LegalSection>

      <LegalSection title="2. Description of Service">
        <p>
          {COMPANY_NAME} is not a lender and does not make lending decisions. We operate a free matching service that allows consumers to submit a single pre-qualification request, which is then evaluated against the eligibility criteria of third-party lenders and lending partners in our network. We do not guarantee that you will be matched with a lender, receive a loan offer, or be approved for credit.
        </p>
      </LegalSection>

      <LegalSection title="3. Eligibility">
        <p>
          To use our service, you must be at least 18 years of age (19 in Alabama and Nebraska), a legal resident of the United States, and able to form a binding contract. By submitting a request, you represent that you meet these requirements and that all information you provide is true and accurate.
        </p>
      </LegalSection>

      <LegalSection title="4. No Guarantee of Approval or Terms">
        <p>
          Any loan amounts, rates, or terms referenced on our website are illustrative only. Actual approval, loan amount, interest rate, and repayment terms are determined solely by the individual lending partner based on their own underwriting criteria, and may differ significantly from any example shown.
        </p>
      </LegalSection>

      <LegalSection title="5. Consent to Be Contacted">
        <p>
          By submitting a pre-qualification request, you consent to be contacted by {COMPANY_NAME} and participating lending partners by phone, email, and SMS regarding your request and related loan offers, including through automated systems. This consent is not a condition of obtaining credit. You may revoke this consent at any time by contacting us.
        </p>
      </LegalSection>

      <LegalSection title="6. No Fees">
        <p>
          {COMPANY_NAME} does not charge a fee to submit a pre-qualification request or to review matched offers. Fees associated with an actual loan, if any, are set independently by the lending partner and disclosed to you before you accept an offer.
        </p>
      </LegalSection>

      <LegalSection title="7. Intellectual Property">
        <p>
          All content on this website, including text, graphics, logos, and design elements, is the property of {COMPANY_NAME} or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from this content without our written permission.
        </p>
      </LegalSection>

      <LegalSection title="8. Limitation of Liability">
        <p>
          {COMPANY_NAME} is not responsible for the actions, offers, terms, or conduct of any third-party lender or lending partner. To the fullest extent permitted by law, {COMPANY_NAME} disclaims liability for any damages arising from your use of our website or reliance on information provided by our lending partners.
        </p>
      </LegalSection>

      <LegalSection title="9. Governing Law">
        <p>
          These Terms of Service are governed by the laws of the State of Texas, without regard to its conflict of law principles, except where superseded by applicable federal law.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to These Terms">
        <p>
          We may revise these Terms of Service from time to time. Continued use of our website after changes are posted constitutes acceptance of the updated terms.
        </p>
      </LegalSection>

      <LegalSection title="11. Contact Us">
        <p>
          Questions about these Terms of Service can be directed to {CONTACT_INFO.email} or {CONTACT_INFO.phone}.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
