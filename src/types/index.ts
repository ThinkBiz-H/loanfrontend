export interface NavLink {
  label: string;
  path: string;
}

export interface LoanRange {
  min: string;
  max: string;
  label: string;
}

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  amount: string;
  purpose: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface LoanUse {
  title: string;
  description: string;
  icon: string;
}

export interface ApplicationData {
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  dateOfBirth: string;
  streetAddress: string;
  aptSuite: string;
  city: string;
  state: string;
  zipCode: string;
  timeAtAddress: string;
  loanAmount: string;
  loanPurpose: string;
  employmentStatus: string;
  employerName: string;
  monthlyIncome: string;
  incomeSource: string;
  creditScore: string;
  housingStatus: string;
  monthlyHousingPayment: string;
  hasCheckingAccount: string;
  hasDirectDeposit: string;
  isCitizenOrResident: string;
  isVeteran: string;
  bestTimeToContact: string;
  certifyTrue: boolean;
  agreeTerms: boolean;
  consentContact: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

/* ---------------------------------------------------------------- */
/* Business Loans                                                    */
/* ---------------------------------------------------------------- */

export interface BusinessLoanUse {
  title: string;
  description: string;
  icon: string;
}

export interface BusinessApplicationData {
  businessName: string;
  businessType: string;
  industry: string;
  yearsInBusiness: string;
  annualRevenue: string;
  monthlyRevenue: string;
  businessAddress: string;
  businessCity: string;
  businessState: string;
  businessZipCode: string;
  ein: string;
  numberOfEmployees: string;
  loanAmount: string;
  loanPurpose: string;
  existingBusinessDebt: string;
  hasBusinessBankAccount: string;
  ownerFirstName: string;
  ownerLastName: string;
  ownerEmail: string;
  ownerPhone: string;
  certifyTrue: boolean;
  agreeTerms: boolean;
  consentContact: boolean;
}

/* ---------------------------------------------------------------- */
/* Auth                                                               */
/* ---------------------------------------------------------------- */

export interface AuthUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: "pending" | "active" | "suspended" | "deactivated";
  kycStatus: "unverified" | "pending" | "verified" | "rejected";
  profileCompletion: number;
  createdAt: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptPrivacyPolicy: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string>;
}

/* ---------------------------------------------------------------- */
/* Dashboard                                                          */
/* ---------------------------------------------------------------- */

export type LoanStatus = "pending" | "under_review" | "documents_required" | "approved" | "rejected" | "funded";

export interface LoanApplicationSummary {
  id: number;
  applicationNumber: string;
  loanType: "personal" | "business";
  amountRequested: string;
  status: LoanStatus;
  submittedAt: string;
  updatedAt: string;
}

export interface TimelineEvent {
  id: number;
  label: string;
  description?: string;
  timestamp: string;
  status: "complete" | "current" | "upcoming";
}

export interface WalletTransaction {
  id: number;
  type: "bonus" | "loan_amount" | "adjustment" | "refund" | "manual_credit" | "manual_debit";
  direction: "credit" | "debit";
  amount: string;
  note: string;
  createdAt: string;
}

export interface WalletSummary {
  balance: string;
  status: "active" | "frozen";
  transactions: WalletTransaction[];
}

export type DocumentType =
  | "government_id" | "drivers_license" | "passport" | "address_proof"
  | "bank_statement" | "pay_stub" | "business_document" | "additional";

export type DocumentStatus = "pending" | "approved" | "rejected" | "reupload_requested";

export interface DocumentItem {
  id: number;
  type: DocumentType;
  fileName: string;
  status: DocumentStatus;
  remarks?: string;
  uploadedAt: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  category: "application" | "document" | "wallet" | "profile" | "admin_message";
  isRead: boolean;
  createdAt: string;
}

export interface DashboardSummary {
  profileCompletion: number;
  walletBalance: string;
  applications: LoanApplicationSummary[];
  recentNotifications: NotificationItem[];
  recentActivity: { id: number; label: string; timestamp: string }[];
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  dateOfBirth: string;
  employmentStatus: string;
  employerName: string;
  monthlyIncome: string;
  photoUrl?: string;
  kycStatus: "unverified" | "pending" | "verified" | "rejected";
  identityVerified: boolean;
  addressVerified: boolean;
  employmentVerified: boolean;
  incomeVerified: boolean;
  profileCompletion: number;
}
