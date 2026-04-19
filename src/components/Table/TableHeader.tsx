import type { Column } from "../../types/types/orders.types";

interface TableHeaderProps<T> {
  columns: Column<T>[];
}

export function TableHeader<T>({ columns }: TableHeaderProps<T>) {
  return (
    <thead>
      <tr className="border-b border-[var(--border)] bg-[var(--bg-alt)]">
        {columns.map((col) => (
          <th
            key={col.key as string}
            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]"
          >
            {col.label}
          </th>
        ))}
      </tr>
    </thead>
  );
}
