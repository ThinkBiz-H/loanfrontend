import { Bell, FileStack, FolderOpen, Wallet, User, MessageSquare } from "lucide-react";
import Card from "@/components/ui/Card";
import { useApiData } from "@/lib/useFetch";
import type { NotificationItem } from "@/types";
import { EmptyState, ErrorState, SectionSkeleton } from "@/components/dashboard/DashboardStates";
import Seo from "@/components/shared/Seo";
import { api } from "@/lib/api";

const CATEGORY_META: Record<NotificationItem["category"], { icon: typeof Bell; className: string }> = {
  application: { icon: FileStack, className: "bg-[var(--color-navy-50)] text-[var(--color-navy)]" },
  document: { icon: FolderOpen, className: "bg-[var(--color-blue-50)] text-[var(--color-blue-700)]" },
  wallet: { icon: Wallet, className: "bg-[var(--color-green-50)] text-[var(--color-green-700)]" },
  profile: { icon: User, className: "bg-slate-100 text-[var(--color-ink-soft)]" },
  admin_message: { icon: MessageSquare, className: "bg-[var(--color-blue-50)] text-[var(--color-blue-700)]" },
};

export default function DashboardNotifications() {
  const { data, isLoading, error, refetch } = useApiData<{ notifications: NotificationItem[] }>("/notifications");

  const markRead = async (id: number) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      refetch();
    } catch {
      // best-effort; the notification remains visible either way
    }
  };

  return (
    <>
      <Seo title="Notifications | Clearpath Lending" description="Your Clearpath Lending notifications." path="/dashboard/notifications" />
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-navy)]">Notifications</h1>
          <p className="mt-1 text-sm text-[var(--color-ink-soft)]">Updates about your applications, documents, wallet, and account.</p>
        </div>

        <Card className="p-4 md:p-6">
          {isLoading ? (
            <SectionSkeleton rows={5} />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : data && data.notifications.length > 0 ? (
            <div className="flex flex-col gap-2">
              {data.notifications.map((n) => {
                const meta = CATEGORY_META[n.category];
                return (
                  <button
                    key={n.id}
                    onClick={() => !n.isRead && markRead(n.id)}
                    className={`flex w-full items-start gap-4 rounded-xl px-4 py-4 text-left transition-colors ${
                      n.isRead ? "hover:bg-[var(--color-bg)]" : "bg-[var(--color-green-50)]/40 hover:bg-[var(--color-green-50)]"
                    }`}
                  >
                    <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ${meta.className}`}>
                      <meta.icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-[var(--color-navy)]">{n.title}</p>
                        {!n.isRead && <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-green)] flex-shrink-0" />}
                      </div>
                      <p className="text-sm text-[var(--color-ink-soft)] mt-1 leading-relaxed">{n.message}</p>
                      <p className="text-xs text-[var(--color-ink-faint)] mt-1.5 font-tabular">{n.createdAt}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <EmptyState
              icon={<Bell className="h-5 w-5 text-[var(--color-navy)]" />}
              title="No notifications"
              description="You'll see updates about your applications, documents, and wallet here as they happen."
            />
          )}
        </Card>
      </div>
    </>
  );
}
