import clsx from "clsx";
import type { Column } from "../../types/types/orders.types";

interface TableRowProps<T> {
  row: T;
  columns: Column<T>[];
  index: number;
}

export function TableRow<T>({ row, columns, index }: TableRowProps<T>) {
  return (
    <tr
      className={clsx(
        "border-b border-[var(--border)] transition-colors cursor-default",
        index % 2 === 0
          ? "bg-white dark:bg-slate-800"
          : "bg-gray-100 dark:bg-slate-900",
        "hover:bg-gray-200 dark:hover:bg-slate-700"
      )}
    >
      {columns.map((col) => (
        <td
          key={col.key as string}
          className="px-4 py-3 text-sm text-[var(--text)]"
        >
          {col.render
            ? col.render(row)
            : String(
                (row as Record<string, unknown>)[col.key as string] ?? "—"
              )}
        </td>
      ))}
    </tr>
  );
}
