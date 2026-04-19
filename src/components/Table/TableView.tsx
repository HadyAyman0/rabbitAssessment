import { TableHeader } from "./TableHeader";
import { TableRow } from "./TableRow";
import { EmptyState } from "./EmptyState";
import type { Column } from "../../types/types/orders.types";

interface TableViewProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading: boolean;
  emptyMessage: string;
}

export function TableView<T>({ columns, data, isLoading, emptyMessage }: TableViewProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <TableHeader columns={columns} />
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={columns.length} className="py-16 text-center text-sm text-[var(--text-muted)]">
                Loading...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>
                <EmptyState message={emptyMessage} />
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <TableRow key={i} row={row} columns={columns} index={i} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
