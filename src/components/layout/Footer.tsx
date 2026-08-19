import { Link } from "react-router-dom";
import { ShieldCheck, Phone, Mail, MapPin, Clock, Lock } from "lucide-react";
import Container from "@/components/ui/Container";
import { COMPANY_NAME, CONTACT_INFO, NAV_LINKS } from "@/lib/constants";

const SOCIAL_ICONS: { label: string; path: string }[] = [
  { label: "Facebook", path: "M13.5 9H15.5V6.2C15.16 6.15 14.02 6.05 12.7 6.05C9.94 6.05 8.05 7.74 8.05 10.83V13.5H5V16.66H8.05V25H11.32V16.66H14.35L14.8 13.5H11.32V11.18C11.32 10.24 11.58 9.58 13.5 9Z" },
  { label: "Twitter / X", path: "M6 6L13.2 15.8L6.05 24H8.4L14.3 17.2L19.3 24H25L17.3 13.5L23.9 6H21.6L16.2 12.3L11.7 6H6ZM9.1 7.6H11.4L21.9 22.4H19.6L9.1 7.6Z" },
  { label: "LinkedIn", path: "M8.4 12H5.1V25H8.4V12ZM6.75 10.4C7.85 10.4 8.7 9.55 8.7 8.5C8.7 7.45 7.85 6.6 6.75 6.6C5.65 6.6 4.8 7.45 4.8 8.5C4.8 9.55 5.65 10.4 6.75 10.4ZM25 17.4C25 13.9 23.15 12.2 20.6 12.2C18.55 12.2 17.6 13.35 17.1 14.15V12H13.8C13.85 12.85 13.8 25 13.8 25H17.1V17.9C17.1 17.5 17.1 17.1 17.25 16.8C17.6 15.95 18.35 15.1 19.6 15.1C21.25 15.1 21.9 16.4 21.9 18.3V25H25V17.4Z" },
  { label: "Instagram", path: "M15 9.5C11.96 9.5 9.5 11.96 9.5 15C9.5 18.04 11.96 20.5 15 20.5C18.04 20.5 20.5 18.04 20.5 15C20.5 11.96 18.04 9.5 15 9.5ZM15 18.35C13.15 18.35 11.65 16.85 11.65 15C11.65 13.15 13.15 11.65 15 11.65C16.85 11.65 18.35 13.15 18.35 15C18.35 16.85 16.85 18.35 15 18.35ZM22.15 9.25C22.15 10.05 21.5 10.7 20.7 10.7C19.9 10.7 19.25 10.05 19.25 9.25C19.25 8.45 19.89 7.8 20.7 7.8C21.5 7.8 22.15 8.45 22.15 9.25ZM26.05 10.65C25.95 8.7 25.5 6.97 24.1 5.57C22.7 4.17 20.97 3.72 19.02 3.62C17.01 3.5 12.99 3.5 10.98 3.62C9.03 3.72 7.31 4.17 5.9 5.56C4.5 6.96 4.05 8.69 3.95 10.64C3.83 12.65 3.83 16.67 3.95 18.68C4.05 20.63 4.5 22.36 5.9 23.76C7.31 25.16 9.02 25.61 10.97 25.71C12.98 25.83 17 25.83 19.01 25.71C20.96 25.61 22.69 25.16 24.09 23.76C25.49 22.36 25.94 20.63 26.04 18.68C26.16 16.67 26.16 12.66 26.05 10.65Z" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms of Service", path: "/terms-of-service" },
  { label: "Disclaimer", path: "/disclaimer" },
  { label: "Cookie Policy", path: "/cookie-policy" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[var(--color-navy)] text-white/80">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <ShieldCheck className="h-5 w-5 text-white" strokeWidth={2.25} />
              </span>
              <span className="font-display text-lg font-semibold text-white">
                Clearpath<span className="text-[var(--color-green)]">Lending</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/60 max-w-xs">
              A free matching service that connects U.S. consumers with a trusted network of personal loan lenders. {COMPANY_NAME} is not a lender.
            </p>
            <div className="flex items-center gap-2 text-xs text-white/50">
              <Lock className="h-3.5 w-3.5" />
              <span>256-bit SSL encrypted &amp; secure</span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {SOCIAL_ICONS.map((icon) => (
                <a
                  key={icon.label}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  aria-label={icon.label}
                >
                  <svg viewBox="0 0 30 30" className="h-4 w-4 fill-current">
                    <path d={icon.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/apply" className="text-sm text-white/60 hover:text-white transition-colors">
                  Apply Now
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-4">Legal</h3>
            <ul className="flex flex-col gap-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-4">Contact</h3>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-white transition-colors">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{CONTACT_INFO.hoursWeekday}<br />{CONTACT_INFO.hoursWeekend}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col gap-4">
          <p className="text-xs leading-relaxed text-white/45 max-w-4xl">
            {COMPANY_NAME} is not a lender and does not make credit decisions. We are a lead generation and matching service that connects consumers who submit a pre-qualification request with participating third-party lenders and lending partners. Submitting a request does not guarantee approval, a loan offer, or specific loan terms. Loan terms, including rates, fees, and repayment periods, are determined solely by the participating lender and will vary based on your creditworthiness and other factors. Not all applicants will be matched with a lender or receive an offer. Any loan amounts referenced are provided for illustrative purposes only.
          </p>
          <p className="text-xs text-white/40">© {year} {COMPANY_NAME}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
