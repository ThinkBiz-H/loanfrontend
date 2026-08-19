import type { BusinessLoanUse } from "@/types";

export const BUSINESS_LOAN_USES: BusinessLoanUse[] = [
  { title: "Working Capital", description: "Smooth out cash flow gaps between payables and receivables without slowing operations.", icon: "Wallet" },
  { title: "Equipment Purchase", description: "Finance machinery, vehicles, or technology needed to keep production or service moving.", icon: "Forklift" },
  { title: "Inventory Financing", description: "Stock up ahead of a busy season without tying up capital you need elsewhere.", icon: "PackageSearch" },
  { title: "Business Expansion", description: "Open a new location, hire additional staff, or scale into a new market.", icon: "TrendingUp" },
  { title: "Debt Refinancing", description: "Consolidate existing business debt into a single, more manageable monthly payment.", icon: "RefreshCcw" },
  { title: "Marketing & Growth", description: "Fund a campaign, website rebuild, or new sales channel to bring in more business.", icon: "Megaphone" },
  { title: "Payroll Coverage", description: "Bridge a short-term payroll gap during a slow stretch or seasonal transition.", icon: "Users" },
  { title: "Commercial Renovation", description: "Update or build out your storefront, office, or warehouse space.", icon: "Building2" },
];
