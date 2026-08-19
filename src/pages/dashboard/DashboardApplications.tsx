import { useState } from "react";
import { FileStack, PlusCircle, ChevronRight, ChevronDown } from "lucide-react";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { useApiData } from "@/lib/useFetch";
import type { LoanApplicationSummary, TimelineEvent } from "@/types";
import { LoanStatusBadge } from "@/components/dashboard/StatusBadges";
import { EmptyState, ErrorState, SectionSkeleton } from "@/components/dashboard/DashboardStates";
import Seo from "@/components/shared/Seo";
import { api } from "@/lib/api";
import { useEffect } from "react";

function ApplicationTimeline({ applicationId }: { applicationId: number }) {
  const [events, setEvents] = useState<TimelineEvent[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api
      .get<{ timeline: TimelineEvent[] }>(`/applications/${applicationId}/timeline`)
      .then((res) => !cancelled && setEvents(res.timeline))
      .catch(() => !cancelled && setEvents([]))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [applicationId]);

  if (loading) return <div className="py-4"><SectionSkeleton rows={3} /></div>;
  if (!events || events.length === 0) {
    return <p className="text-sm text-[var(--color-ink-faint)] py-4">No timeline events yet.</p>;
  }

  return (
    <ol className="flex flex-col gap-0 py-4 pl-1">
      {events.map((event, i) => (
        <li key={event.id} className="relative flex gap-4 pb-6 last:pb-0">
          {i < events.length - 1 && (
            <span
              className={`absolute left-[7px] top-4 h-full w-px ${
                event.status === "complete" ? "bg-[var(--color-green)]" : "bg-[var(--color-border)]"
              }`}
            />
          )}
          <span
            className={`relative z-10 mt-1 h-4 w-4 flex-shrink-0 rounded-full border-2 ${
              event.status === "complete"
                ? "bg-[var(--color-green)] border-[var(--color-green)]"
                : event.status === "current"
                ? "bg-white border-[var(--color-navy)]"
                : "bg-white border-[var(--color-border)]"
            }`}
          />
          <div>
            <p className="text-sm font-semibold text-[var(--color-navy)]">{event.label}</p>
            {event.description && <p className="text-xs text-[var(--color-ink-soft)] mt-0.5">{event.description}</p>}
            <p className="text-xs text-[var(--color-ink-faint)] font-tabular mt-1">{event.timestamp}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ApplicationRow({ app }: { app: LoanApplicationSummary }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="rounded-xl border border-[var(--color-border)] overflow-hidden">
      <button
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[var(--color-bg)] transition-colors"
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-4 min-w-0">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--color-navy-50)]">
            <FileStack className="h-4.5 w-4.5 text-[var(--color-navy)]" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[var(--color-navy)] capitalize">{app.loanType} Loan · {app.amountRequested}</p>
            <p className="text-xs text-[var(--color-ink-faint)] font-mono mt-0.5">{app.applicationNumber}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <LoanStatusBadge status={app.status} />
          {expanded ? <ChevronDown className="h-4 w-4 text-[var(--color-ink-faint)]" /> : <ChevronRight className="h-4 w-4 text-[var(--color-ink-faint)]" />}
        </div>
      </button>
      {expanded && (
        <div className="border-t border-[var(--color-border)] px-5">
          <ApplicationTimeline applicationId={app.id} />
        </div>
      )}
    </div>
  );
}

export default function DashboardApplications() {
  const { data, isLoading, error, refetch } = useApiData<{ applications: LoanApplicationSummary[] }>("/applications");

  return (
    <>
      <Seo title="Loan Applications | Clearpath Lending" description="Track your personal and business loan applications." path="/dashboard/applications" />
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-[var(--color-navy)]">Loan Applications</h1>
            <p className="mt-1 text-sm text-[var(--color-ink-soft)]">Every application you've started, with its own status and timeline.</p>
          </div>
          <div className="flex gap-3">
            <ButtonLink to="/apply" size="sm">
              <PlusCircle className="h-4 w-4" /> Personal
            </ButtonLink>
            <ButtonLink to="/business-loans/apply" size="sm" variant="outline">
              <PlusCircle className="h-4 w-4" /> Business
            </ButtonLink>
          </div>
        </div>

        <Card className="p-4 md:p-6">
          {isLoading ? (
            <SectionSkeleton rows={4} />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : data && data.applications.length > 0 ? (
            <div className="flex flex-col gap-3">
              {data.applications.map((app) => (
                <ApplicationRow key={app.id} app={app} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<FileStack className="h-5 w-5 text-[var(--color-navy)]" />}
              title="No applications yet"
              description="Start a personal or business loan application to see it tracked here, with its own status, documents, and timeline."
              action={
                <div className="flex gap-3 mt-2">
                  <ButtonLink to="/apply" size="sm">Personal Loan</ButtonLink>
                  <ButtonLink to="/business-loans/apply" size="sm" variant="outline">Business Loan</ButtonLink>
                </div>
              }
            />
          )}
        </Card>
      </div>
    </>
  );
}
