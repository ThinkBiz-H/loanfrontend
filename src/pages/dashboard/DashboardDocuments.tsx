import { useRef, useState } from "react";
import { FolderOpen, UploadCloud, FileText, Trash2 } from "lucide-react";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FieldWrap } from "@/components/ui/FormFields";
import { inputClassName } from "@/lib/formStyles";
import FormAlert from "@/components/ui/FormAlert";
import { api, ApiRequestError } from "@/lib/api";
import { useApiData } from "@/lib/useFetch";
import type { DocumentItem, DocumentType } from "@/types";
import { DocumentStatusBadge } from "@/components/dashboard/StatusBadges";
import { EmptyState, ErrorState, SectionSkeleton } from "@/components/dashboard/DashboardStates";
import Seo from "@/components/shared/Seo";

const DOCUMENT_TYPES: { value: DocumentType; label: string }[] = [
  { value: "government_id", label: "Government ID" },
  { value: "drivers_license", label: "Driver's License" },
  { value: "passport", label: "Passport" },
  { value: "address_proof", label: "Address Proof" },
  { value: "bank_statement", label: "Bank Statement" },
  { value: "pay_stub", label: "Pay Stub" },
  { value: "business_document", label: "Business Document" },
  { value: "additional", label: "Additional Document" },
];

const ACCEPTED = ".pdf,.jpg,.jpeg,.png";
const MAX_SIZE_MB = 10;

export default function DashboardDocuments() {
  const { data, isLoading, error, refetch } = useApiData<{ documents: DocumentItem[] }>("/documents");
  const [docType, setDocType] = useState<DocumentType>("government_id");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (selected: File | null) => {
    setMessage(null);
    if (!selected) {
      setFile(null);
      return;
    }
    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      setMessage({ tone: "error", text: `File is too large. Maximum upload size is ${MAX_SIZE_MB}MB.` });
      setFile(null);
      return;
    }
    setFile(selected);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setMessage(null);
    try {
      const formData = new FormData();
      formData.append("type", docType);
      formData.append("file", file);
      await api.post("/documents", formData, { isForm: true });
      setMessage({ tone: "success", text: "Document uploaded successfully and is pending review." });
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      refetch();
    } catch (err) {
      setMessage({
        tone: "error",
        text: err instanceof ApiRequestError ? err.message : "Upload failed. Please try again.",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <Seo title="Documents | Clearpath Lending" description="Upload and manage documents for your loan applications." path="/dashboard/documents" />
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-navy)]">Document Center</h1>
          <p className="mt-1 text-sm text-[var(--color-ink-soft)]">Upload verification documents for your applications. Accepted formats: PDF, JPG, PNG. Max {MAX_SIZE_MB}MB.</p>
        </div>

        <Card className="p-6 md:p-7">
          <h2 className="font-semibold text-[var(--color-navy)] mb-5">Upload a Document</h2>
          {message && <div className="mb-4"><FormAlert tone={message.tone} message={message.text} /></div>}
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-4 items-end">
            <FieldWrap label="Document Type">
              <select className={inputClassName(false)} value={docType} onChange={(e) => setDocType(e.target.value as DocumentType)}>
                {DOCUMENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </FieldWrap>
            <FieldWrap label="File">
              <label className="flex items-center gap-2 rounded-xl border border-dashed border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-ink-faint)] cursor-pointer hover:border-[var(--color-blue-600)] transition-colors">
                <UploadCloud className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">{file ? file.name : "Choose a file to upload"}</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={ACCEPTED}
                  className="hidden"
                  onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)}
                />
              </label>
            </FieldWrap>
            <Button type="button" onClick={handleUpload} disabled={!file || uploading} className="whitespace-nowrap">
              {uploading ? "Uploading…" : "Upload"}
            </Button>
          </div>
        </Card>

        <Card className="p-4 md:p-6">
          <h2 className="font-semibold text-[var(--color-navy)] mb-4 px-2">Your Documents</h2>
          {isLoading ? (
            <SectionSkeleton rows={3} />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : data && data.documents.length > 0 ? (
            <div className="flex flex-col gap-2">
              {data.documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between rounded-xl px-4 py-3.5 hover:bg-[var(--color-bg)] transition-colors">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--color-navy-50)]">
                      <FileText className="h-4.5 w-4.5 text-[var(--color-navy)]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--color-navy)] truncate">{doc.fileName}</p>
                      <p className="text-xs text-[var(--color-ink-faint)] mt-0.5">{DOCUMENT_TYPES.find((t) => t.value === doc.type)?.label} · {doc.uploadedAt}</p>
                      {doc.remarks && <p className="text-xs text-[var(--color-red)] mt-1">{doc.remarks}</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <DocumentStatusBadge status={doc.status} />
                    <button className="text-[var(--color-ink-faint)] hover:text-[var(--color-red)]" aria-label="Remove document">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<FolderOpen className="h-5 w-5 text-[var(--color-navy)]" />}
              title="No documents uploaded"
              description="Upload your verification documents above to move your application forward."
            />
          )}
        </Card>
      </div>
    </>
  );
}
