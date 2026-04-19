import { TableView } from "./TableView";
import { CardView } from "./CardView";
import { TablePagination } from "./TablePagination";
import type { ReactNode } from "react";
import type { Column } from "../../types/types/orders.types";
import { useMediaQuery } from "../../hooks/useMediaQuery";

interface GenericTableProps<T> {
  columns: Column<T>[];
  data: T[];
  children?: ReactNode;
  isLoading?: boolean;
  emptyMessage?: string;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  title?: string;
  count?: number;
  breakpoint?: string;
}

export function GenericTable<T>({
  columns,
  data,
  children,
  isLoading = false,
  emptyMessage = "No data found",
  page,
  totalPages,
  onPageChange,
  title,
  count,
  breakpoint = "(max-width: 768px)",
}: GenericTableProps<T>) {
  const isMobile = useMediaQuery(breakpoint);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-alt)]">
        <div className="flex items-center gap-2">
          {title && (
            <h2 className="text-base font-semibold text-[var(--text)]">{title}</h2>
          )}
          {count !== undefined && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--border)] text-[var(--text-muted)]">
              {count}
            </span>
          )}
        </div>
        {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
      </div>

      {/* Content */}
      <div className="p-4">
        {isMobile ? (
          <CardView columns={columns} data={data} isLoading={isLoading} emptyMessage={emptyMessage} />
        ) : (
          <TableView columns={columns} data={data} isLoading={isLoading} emptyMessage={emptyMessage} />
        )}

        {!isLoading && totalPages > 1 && (
          <TablePagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
        )}
      </div>
    </div>
  );
}
