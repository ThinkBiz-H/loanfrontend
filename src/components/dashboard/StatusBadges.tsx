import Badge from "@/components/ui/Badge";
import type { LoanStatus, DocumentStatus } from "@/types";

const LOAN_STATUS_MAP: Record<LoanStatus, { label: string; tone: "navy" | "green" | "blue" | "neutral" }> = {
  pending: { label: "Pending", tone: "neutral" },
  under_review: { label: "Under Review", tone: "blue" },
  documents_required: { label: "Documents Required", tone: "navy" },
  approved: { label: "Approved", tone: "green" },
  rejected: { label: "Rejected", tone: "neutral" },
  funded: { label: "Funded", tone: "green" },
};

const DOCUMENT_STATUS_MAP: Record<DocumentStatus, { label: string; tone: "navy" | "green" | "blue" | "neutral" }> = {
  pending: { label: "Pending Review", tone: "neutral" },
  approved: { label: "Approved", tone: "green" },
  rejected: { label: "Rejected", tone: "neutral" },
  reupload_requested: { label: "Reupload Requested", tone: "navy" },
};

export function LoanStatusBadge({ status }: { status: LoanStatus }) {
  const { label, tone } = LOAN_STATUS_MAP[status];
  return <Badge tone={tone}>{label}</Badge>;
}

export function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  const { label, tone } = DOCUMENT_STATUS_MAP[status];
  return <Badge tone={tone}>{label}</Badge>;
}
