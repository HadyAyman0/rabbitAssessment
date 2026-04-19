import type { Column } from "../../types/types/orders.types";
import { CardItem } from "./CardItem";
import { EmptyState } from "./EmptyState";

interface CardViewProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading: boolean;
  emptyMessage: string;
}

export function CardView<T>({ columns, data, isLoading, emptyMessage }: CardViewProps<T>) {
  if (isLoading) {
    return (
      <div className="py-16 text-center text-sm text-[var(--text-muted)]">
        Loading...
      </div>
    );
  }
  if (data.length === 0) return <EmptyState message={emptyMessage} />;
  return (
    <div className="flex flex-col gap-3">
      {data.map((row, i) => (
        <CardItem key={i} row={row} columns={columns} />
      ))}
    </div>
  );
}
