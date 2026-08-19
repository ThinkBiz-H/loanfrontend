import type { NavLink, LoanRange } from "@/types";

export const COMPANY_NAME = "Clearpath Lending";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", path: "/" },
  { label: "Personal Loans", path: "/personal-loans" },
  { label: "Business Loans", path: "/business-loans" },
  { label: "How It Works", path: "/how-it-works" },
  { label: "FAQ", path: "/faq" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export const LOAN_RANGES: LoanRange[] = [
  { min: "1,000", max: "5,000", label: "$1K–$5K" },
  { min: "5,000", max: "10,000", label: "$5K–$10K" },
  { min: "10,000", max: "20,000", label: "$10K–$20K" },
  { min: "20,000", max: "35,000", label: "$20K–$35K" },
  { min: "35,000", max: "50,000", label: "$35K–$50K" },
  { min: "50,000", max: "100,000", label: "$50K–$100K" },
];

export const BUSINESS_LOAN_RANGES: LoanRange[] = [
  { min: "5,000", max: "25,000", label: "$5K–$25K" },
  { min: "25,000", max: "50,000", label: "$25K–$50K" },
  { min: "50,000", max: "100,000", label: "$50K–$100K" },
  { min: "100,000", max: "250,000", label: "$100K–$250K" },
  { min: "250,000", max: "500,000", label: "$250K–$500K" },
];

export const BUSINESS_TYPES = [
  "Sole Proprietorship", "LLC", "S-Corporation", "C-Corporation", "Partnership", "Nonprofit",
];

export const BUSINESS_INDUSTRIES = [
  "Retail", "Restaurant & Food Service", "Construction", "Healthcare", "Professional Services",
  "Technology", "Transportation", "Manufacturing", "E-commerce", "Real Estate", "Other",
];

export const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware",
  "Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky",
  "Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi",
  "Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico",
  "New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania",
  "Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont",
  "Virginia","Washington","West Virginia","Wisconsin","Wyoming","District of Columbia",
];

export const CONTACT_INFO = {
  phone: "(800) 555-0143",
  email: "support@clearpathlending.com",
  address: "4820 Meridian Business Court, Suite 220, Austin, TX 78759",
  hoursWeekday: "Mon–Fri: 7:00 AM – 9:00 PM CT",
  hoursWeekend: "Sat–Sun: 9:00 AM – 5:00 PM CT",
};
