import { Inbox } from "lucide-react";

interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-[var(--text-muted)]">
      <Inbox size={28} strokeWidth={1.5} />
      <p className="text-sm">{message}</p>
    </div>
  );
}
