import { useState, useEffect } from "react";
import type { Order } from "../../types/types/orders.types";
import { useTableFilters } from "../../hooks";


const PER_PAGE = 5;

export function useOrdersList(rawData: Order[]) {
  const { filters, setFilter, filtered, isLoading } = useTableFilters(rawData);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return {
    filters,
    setFilter,
    isLoading,
    page,
    setPage,
    totalPages,
    paginated,
    count: filtered.length,
  };
}
