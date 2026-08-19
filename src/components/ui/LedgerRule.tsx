export default function LedgerRule({ className = "" }: { className?: string }) {
  return <div className={`ledger-rule ${className}`} aria-hidden="true" />;
}

export function LedgerRuleAccent({ className = "" }: { className?: string }) {
  return <div className={`ledger-rule-accent ${className}`} aria-hidden="true" />;
}
