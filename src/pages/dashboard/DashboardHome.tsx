import { Link } from "react-router-dom";
import {
  FileStack,
  Wallet,
  Bell,
  Activity,
  ArrowRight,
  PlusCircle,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth";
import { useApiData } from "@/lib/useFetch";
import type { DashboardSummary } from "@/types";
import { LoanStatusBadge } from "@/components/dashboard/StatusBadges";
import {
  EmptyState,
  ErrorState,
  SectionSkeleton,
} from "@/components/dashboard/DashboardStates";
import Seo from "@/components/shared/Seo";

export default function DashboardHome() {
  const { user } = useAuth();
  const { data, isLoading, error, refetch } =
    useApiData<DashboardSummary>("/dashboard/summary");

  return (
    <>
      <Seo
        title="Dashboard | Clearpath Lending"
        description="Your Clearpath Lending dashboard."
        path="/dashboard"
      />
      <div className="flex flex-col gap-8">
        {/* Welcome */}
        <Card className="p-7 md:p-8 bg-[var(--color-navy)] border-none">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-green)]">
                Welcome back
              </span>
              <h1 className="mt-2 text-2xl md:text-3xl font-semibold text-black">
                {user ? `Hi, ${user.firstName}` : "Hi there"}
              </h1>
              <p className="mt-1 text-sm text-black/60">
                Here's what's happening with your account today.
              </p>
            </div>
            <div className="flex gap-3">
              <ButtonLink
                to="/apply"
                variant="outline"
                className="!border-white/25 !text-white hover:!bg-white/10"
              >
                <PlusCircle className="h-4 w-4" /> Personal Loan
              </ButtonLink>
              <ButtonLink to="/business-loans/apply">
                <PlusCircle className="h-4 w-4" /> Business Loan
              </ButtonLink>
            </div>
          </div>
        </Card>

        {isLoading ? (
          <Card>
            <SectionSkeleton rows={4} />
          </Card>
        ) : error ? (
          <Card>
            <ErrorState message={error} onRetry={refetch} />
          </Card>
        ) : (
          <>
            {/* Stat cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <Card className="p-6 flex flex-col gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-green-50)]">
                  <Activity className="h-4.5 w-4.5 text-[var(--color-green-700)]" />
                </span>
                <p className="text-xs font-medium text-[var(--color-ink-faint)] mt-1">
                  Profile Completion
                </p>
                <p className="font-tabular text-2xl font-semibold text-[var(--color-navy)]">
                  {data?.profileCompletion ?? 0}%
                </p>
                <div className="h-1.5 w-full rounded-full bg-[var(--color-border)] overflow-hidden mt-1">
                  <div
                    className="h-full rounded-full bg-[var(--color-green)] transition-all duration-500"
                    style={{ width: `${data?.profileCompletion ?? 0}%` }}
                  />
                </div>
              </Card>
              <Card className="p-6 flex flex-col gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-blue-50)]">
                  <Wallet className="h-4.5 w-4.5 text-[var(--color-blue-700)]" />
                </span>
                <p className="text-xs font-medium text-[var(--color-ink-faint)] mt-1">
                  Wallet Balance
                </p>
                <p className="font-tabular text-2xl font-semibold text-[var(--color-navy)]">
                  ${data?.walletBalance ?? "0.00"}
                </p>
                <Link
                  to="/dashboard/wallet"
                  className="text-xs font-medium text-[var(--color-blue-600)] hover:underline mt-1"
                >
                  View wallet
                </Link>
              </Card>
              <Card className="p-6 flex flex-col gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-navy-50)]">
                  <FileStack className="h-4.5 w-4.5 text-[var(--color-navy)]" />
                </span>
                <p className="text-xs font-medium text-[var(--color-ink-faint)] mt-1">
                  Active Applications
                </p>
                <p className="font-tabular text-2xl font-semibold text-[var(--color-navy)]">
                  {data?.applications.length ?? 0}
                </p>
                <Link
                  to="/dashboard/applications"
                  className="text-xs font-medium text-[var(--color-blue-600)] hover:underline mt-1"
                >
                  View applications
                </Link>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Applications */}
              <Card className="lg:col-span-2 p-6 md:p-7">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-semibold text-[var(--color-navy)]">
                    Loan Applications
                  </h2>
                  <Link
                    to="/dashboard/applications"
                    className="text-sm font-medium text-[var(--color-blue-600)] hover:underline flex items-center gap-1"
                  >
                    View all <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                {data && data.applications.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {data.applications.slice(0, 4).map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center justify-between rounded-xl border border-[var(--color-border)] px-4 py-3.5"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[var(--color-navy)] capitalize">
                            {app.loanType} Loan
                          </p>
                          <p className="text-xs text-[var(--color-ink-faint)] font-mono mt-0.5">
                            {app.applicationNumber}
                          </p>
                        </div>
                        <LoanStatusBadge status={app.status} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    icon={
                      <FileStack className="h-5 w-5 text-[var(--color-navy)]" />
                    }
                    title="No applications yet"
                    description="Start a personal or business loan application to see it tracked here."
                    action={
                      <div className="flex gap-3 mt-2">
                        <ButtonLink to="/apply" size="sm">
                          Personal Loan
                        </ButtonLink>
                        <ButtonLink
                          to="/business-loans/apply"
                          size="sm"
                          variant="outline"
                        >
                          Business Loan
                        </ButtonLink>
                      </div>
                    }
                  />
                )}
              </Card>

              {/* Notifications */}
              <Card className="p-6 md:p-7">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-semibold text-[var(--color-navy)]">
                    Notifications
                  </h2>
                  <Link
                    to="/dashboard/notifications"
                    className="text-sm font-medium text-[var(--color-blue-600)] hover:underline flex items-center gap-1"
                  >
                    <Bell className="h-3.5 w-3.5" />
                  </Link>
                </div>
                {data && data.recentNotifications.length > 0 ? (
                  <div className="flex flex-col gap-4">
                    {data.recentNotifications.slice(0, 5).map((n) => (
                      <div key={n.id} className="flex items-start gap-3">
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0 ${n.isRead ? "bg-[var(--color-border)]" : "bg-[var(--color-green)]"}`}
                        />
                        <div>
                          <p className="text-sm font-medium text-[var(--color-navy)]">
                            {n.title}
                          </p>
                          <p className="text-xs text-[var(--color-ink-faint)] mt-0.5">
                            {n.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[var(--color-ink-faint)] text-center py-6">
                    You're all caught up.
                  </p>
                )}
              </Card>
            </div>

            {/* Recent activity */}
            <Card className="p-6 md:p-7">
              <h2 className="font-semibold text-[var(--color-navy)] mb-5">
                Recent Activity
              </h2>
              {data && data.recentActivity.length > 0 ? (
                <ul className="flex flex-col gap-4">
                  {data.recentActivity.map((a) => (
                    <li key={a.id} className="flex items-center gap-3 text-sm">
                      <span className="h-2 w-2 rounded-full bg-[var(--color-navy-100)] flex-shrink-0" />
                      <span className="text-[var(--color-ink-soft)]">
                        {a.label}
                      </span>
                      <span className="ml-auto text-xs text-[var(--color-ink-faint)] font-tabular">
                        {a.timestamp}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[var(--color-ink-faint)] text-center py-6">
                  No recent activity to show.
                </p>
              )}
            </Card>
          </>
        )}
      </div>
    </>
  );
}
