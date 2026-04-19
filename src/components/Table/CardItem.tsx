import type { Column } from "../../types/types/orders.types";

interface CardItemProps<T> {
  row: T;
  columns: Column<T>[];
}

export function CardItem<T>({ row, columns }: CardItemProps<T>) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col gap-2">
      {columns.map((col) => (
        <div key={col.key as string} className="flex justify-between items-start gap-4">
          <span className="text-xs text-[var(--text-muted)] shrink-0">{col.label}</span>
          <span className="text-sm text-[var(--text)] text-right">
            {col.render
              ? col.render(row)
              : String((row as Record<string, unknown>)[col.key as string] ?? "—")}
          </span>
        </div>
      ))}
    </div>
  );
}
