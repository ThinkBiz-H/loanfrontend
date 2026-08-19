import {
  Wallet as WalletIcon,
  ArrowDownCircle,
  ArrowUpCircle,
  Info,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { useApiData } from "@/lib/useFetch";
import type { WalletSummary } from "@/types";
import {
  EmptyState,
  ErrorState,
  SectionSkeleton,
} from "@/components/dashboard/DashboardStates";
import Seo from "@/components/shared/Seo";

const TYPE_LABELS: Record<
  WalletSummary["transactions"][number]["type"],
  string
> = {
  bonus: "Bonus",
  loan_amount: "Loan Amount",
  adjustment: "Adjustment",
  refund: "Refund",
  manual_credit: "Manual Credit",
  manual_debit: "Manual Debit",
};

export default function DashboardWallet() {
  const { data, isLoading, error, refetch } =
    useApiData<WalletSummary>("/wallet");

  return (
    <>
      <Seo
        title="Wallet | Clearpath Lending"
        description="View your Clearpath Lending wallet balance and transaction history."
        path="/dashboard/wallet"
      />
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-navy)]">
            Wallet
          </h1>
          <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
            Your wallet is managed by Clearpath Lending and updates
            automatically.
          </p>
        </div>

        {isLoading ? (
          <Card>
            <SectionSkeleton rows={5} />
          </Card>
        ) : error ? (
          <Card>
            <ErrorState message={error} onRetry={refetch} />
          </Card>
        ) : (
          <>
            <Card className="p-7 md:p-8 bg-[var(--color-navy)] border-none">
              <div className="flex items-center justify-between">
                <div>
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-black/60">
                    <WalletIcon className="h-3.5 w-3.5 text-[var(--color-green)]" />{" "}
                    Current Balance
                  </span>
                  <p className="mt-3 font-tabular text-4xl font-semibold text-black">
                    ${data?.balance ?? "0.00"}
                  </p>
                </div>
                <Badge
                  tone={data?.status === "active" ? "green" : "neutral"}
                  className="!bg-white/10 !text-black"
                >
                  {data?.status === "active" ? "Active" : "Frozen"}
                </Badge>
              </div>
            </Card>

            <Card className="p-5 flex items-start gap-3 bg-[var(--color-blue-50)] border-[var(--color-blue-100)]">
              <Info className="h-4.5 w-4.5 text-[var(--color-blue-700)] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[var(--color-blue-700)] leading-relaxed">
                Your wallet is informational and managed entirely by Clearpath
                Lending. Balances cannot be withdrawn or edited directly — only
                an administrator can credit or debit your wallet.
              </p>
            </Card>

            <Card className="p-4 md:p-6">
              <h2 className="font-semibold text-[var(--color-navy)] mb-4 px-2">
                Transaction History
              </h2>
              {data && data.transactions.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {data.transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 hover:bg-[var(--color-bg)] transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ${
                            tx.direction === "credit"
                              ? "bg-[var(--color-green-50)]"
                              : "bg-[var(--color-red-50)]"
                          }`}
                        >
                          {tx.direction === "credit" ? (
                            <ArrowDownCircle className="h-4.5 w-4.5 text-[var(--color-green-700)]" />
                          ) : (
                            <ArrowUpCircle className="h-4.5 w-4.5 text-[var(--color-red)]" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[var(--color-navy)]">
                            {TYPE_LABELS[tx.type]}
                          </p>
                          <p className="text-xs text-[var(--color-ink-faint)] truncate">
                            {tx.note}
                          </p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p
                          className={`font-tabular text-sm font-semibold ${tx.direction === "credit" ? "text-[var(--color-green-700)]" : "text-[var(--color-red)]"}`}
                        >
                          {tx.direction === "credit" ? "+" : "−"}${tx.amount}
                        </p>
                        <p className="text-xs text-[var(--color-ink-faint)] mt-0.5">
                          {tx.createdAt}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={
                    <WalletIcon className="h-5 w-5 text-[var(--color-navy)]" />
                  }
                  title="No transactions yet"
                  description="Wallet credits and debits from Clearpath Lending will appear here as they happen."
                />
              )}
            </Card>
          </>
        )}
      </div>
    </>
  );
}
