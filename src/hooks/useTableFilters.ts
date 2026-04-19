import { useState, useMemo, useEffect, useRef } from "react";
import type { Order } from "../types/types/orders.types";

interface TableFiltersState {
  search: string;
  status: string;
}

interface UseTableFiltersReturn {
  filters: TableFiltersState;
  setFilter: (key: keyof TableFiltersState, value: string) => void;
  filtered: Order[];
  isLoading: boolean;
}

export function useTableFilters(data: Order[]): UseTableFiltersReturn {
  const [filters, setFilters] = useState<TableFiltersState>({
    search: "",
    status: "",
  });

  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setFilter = (key: keyof TableFiltersState, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  useEffect(() => {
    if (filters.search) {
      setIsLoading(true);

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setDebouncedSearchValue(filters.search);
        setIsLoading(false);
      }, 400);
    } else {
      
      setDebouncedSearchValue("");
      setIsLoading(false);

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [filters.search]);

  const filtered = useMemo(() => {
    return data.filter((row) => {
      if (filters.status && row.status !== filters.status) {
        return false;
      }
      if (debouncedSearchValue) {
        const searchLower = debouncedSearchValue.toLowerCase();
        const matchesName = row.customerName
          .toLowerCase()
          .includes(searchLower);
        const matchesId = String(row.id).includes(debouncedSearchValue);

        if (!matchesName && !matchesId) {
          return false;
        }
      }

      return true;
    });
  }, [data, filters.status, debouncedSearchValue]);

  return { filters, setFilter, filtered, isLoading };
}
