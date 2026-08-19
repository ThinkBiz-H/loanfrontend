import type { ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center gap-3 py-12 px-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-navy-50)]">{icon}</span>
      <h3 className="font-semibold text-[var(--color-navy)]">{title}</h3>
      <p className="text-sm text-[var(--color-ink-soft)] max-w-sm leading-relaxed">{description}</p>
      {action}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center text-center gap-3 py-12 px-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-red-50)]">
        <AlertCircle className="h-5 w-5 text-[var(--color-red)]" />
      </span>
      <h3 className="font-semibold text-[var(--color-navy)]">Something went wrong</h3>
      <p className="text-sm text-[var(--color-ink-soft)] max-w-sm leading-relaxed">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RefreshCw className="h-3.5 w-3.5" /> Try Again
        </Button>
      )}
    </div>
  );
}

export function SectionSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-3 p-6">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-4 w-full animate-pulse rounded bg-[var(--color-border)]" />
      ))}
    </div>
  );
}
