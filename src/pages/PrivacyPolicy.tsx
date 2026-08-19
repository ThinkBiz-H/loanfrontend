import LegalLayout, { LegalSection } from "@/components/shared/LegalLayout";
import { CONTACT_INFO, COMPANY_NAME } from "@/lib/constants";

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="How Clearpath Lending collects, uses, and protects your personal information."
      path="/privacy-policy"
      updated="August 1, 2026"
    >
      <LegalSection title="1. Overview">
        <p>
          {COMPANY_NAME} ("we," "us," or "our") operates a personal loan pre-qualification matching service. This Privacy Policy explains what information we collect when you use our website, how we use it, and the choices available to you. By submitting a pre-qualification request or otherwise using our site, you agree to the practices described here.
        </p>
      </LegalSection>

      <LegalSection title="2. Information We Collect">
        <p>
          When you submit a pre-qualification request, we collect information such as your name, contact details, date of birth, address, employment and income details, estimated credit score, and financial preferences. We also automatically collect certain technical information, including your IP address, browser type, device information, and browsing behavior on our site through cookies and similar technologies.
        </p>
      </LegalSection>

      <LegalSection title="3. How We Use Your Information">
        <p>
          We use the information you provide to operate our matching service, including comparing your request against the eligibility criteria of lending partners in our network, communicating with you about your request, improving our website and services, and complying with legal obligations.
        </p>
      </LegalSection>

      <LegalSection title="4. Sharing Your Information">
        <p>
          We share your pre-qualification request with third-party lenders and lending partners in our network for the purpose of identifying potential loan matches. We may also share information with service providers who help us operate our website, and as required by law, regulation, or legal process. We do not sell your personal information to unrelated third parties for their own independent marketing purposes without your consent.
        </p>
      </LegalSection>

      <LegalSection title="5. Data Security">
        <p>
          We use industry-standard safeguards, including TLS/SSL encryption, to protect information transmitted through our website. While we work to protect your information, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="6. Your Choices">
        <p>
          You may request to review, update, or delete the personal information we hold about you, and you may opt out of marketing communications at any time by contacting us using the information below. Opting out of marketing does not withdraw consent already provided to a specific lending partner regarding your submitted request.
        </p>
      </LegalSection>

      <LegalSection title="7. Children's Privacy">
        <p>
          Our services are not directed to individuals under the age of 18, and we do not knowingly collect personal information from minors.
        </p>
      </LegalSection>

      <LegalSection title="8. Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. Material changes will be reflected by an updated "Last updated" date at the top of this page.
        </p>
      </LegalSection>

      <LegalSection title="9. Contact Us">
        <p>
          If you have questions about this Privacy Policy or how your information is handled, contact us at {CONTACT_INFO.email} or {CONTACT_INFO.phone}.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
