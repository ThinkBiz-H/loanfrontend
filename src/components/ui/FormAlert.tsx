import { AlertCircle, CheckCircle2 } from "lucide-react";

export default function FormAlert({ tone, message }: { tone: "error" | "success"; message: string }) {
  const isError = tone === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
        isError
          ? "border-[var(--color-red)]/25 bg-[var(--color-red-50)] text-[var(--color-red)]"
          : "border-[var(--color-green)]/25 bg-[var(--color-green-50)] text-[var(--color-green-700)]"
      }`}
    >
      {isError ? (
        <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
      ) : (
        <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" />
      )}
      <span>{message}</span>
    </div>
  );
}
