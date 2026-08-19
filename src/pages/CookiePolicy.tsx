import LegalLayout, { LegalSection } from "@/components/shared/LegalLayout";
import { COMPANY_NAME, CONTACT_INFO } from "@/lib/constants";

export default function CookiePolicy() {
  return (
    <LegalLayout
      title="Cookie Policy"
      description="How Clearpath Lending uses cookies and similar technologies on our website."
      path="/cookie-policy"
      updated="August 1, 2026"
    >
      <LegalSection title="What Are Cookies">
        <p>
          Cookies are small text files placed on your device when you visit a website. They help the site function properly, remember your preferences, and provide information about how the site is used.
        </p>
      </LegalSection>

      <LegalSection title="How We Use Cookies">
        <p>
          {COMPANY_NAME} uses cookies for a few core purposes: to keep our pre-qualification form working correctly as you move between steps, to remember your preferences on return visits, to understand which pages are most useful through aggregated analytics, and to measure the performance of our marketing efforts.
        </p>
      </LegalSection>

      <LegalSection title="Types of Cookies We Use">
        <p><strong className="text-[var(--color-navy)]">Essential cookies</strong> are required for core site functionality, such as completing the multi-step application form, and cannot be disabled.</p>
        <p><strong className="text-[var(--color-navy)]">Performance cookies</strong> help us understand how visitors interact with our site so we can improve it over time.</p>
        <p><strong className="text-[var(--color-navy)]">Marketing cookies</strong> may be used by us or our partners to measure the effectiveness of advertising and to avoid showing you repetitive ads.</p>
      </LegalSection>

      <LegalSection title="Managing Cookies">
        <p>
          Most web browsers allow you to control cookies through their settings, including blocking or deleting them. Disabling essential cookies may affect your ability to complete the pre-qualification form or use certain features of our site.
        </p>
      </LegalSection>

      <LegalSection title="Changes to This Policy">
        <p>
          We may update this Cookie Policy periodically to reflect changes in the technologies we use or for other operational, legal, or regulatory reasons.
        </p>
      </LegalSection>

      <LegalSection title="Contact Us">
        <p>
          If you have questions about our use of cookies, contact us at {CONTACT_INFO.email}.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
