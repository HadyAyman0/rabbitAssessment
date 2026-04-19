export type OrderStatus = "New" | "Picking" | "Delivering" | "Delivered" ;

export interface Order {
  id: number;
  customerName: string;
  status: OrderStatus;
  items: string[];
  createdAt: string;
}

export interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
}

export interface FilterFn<T> {
  key: string;
  fn: (row: T, value: string) => boolean;
}

export type TableFiltersState = Record<string, string>;
