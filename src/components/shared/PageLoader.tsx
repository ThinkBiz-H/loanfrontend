export default function PageLoader() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3">
        <span className="h-8 w-8 rounded-full border-2 border-[var(--color-navy-100)] border-t-[var(--color-navy)] animate-spin" />
        <span className="text-sm text-[var(--color-ink-faint)]">Loading…</span>
      </div>
    </div>
  );
}
