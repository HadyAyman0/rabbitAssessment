import type { Column, Order, OrderStatus } from "../../types/types/orders.types";

const statusStyles: Record<OrderStatus, string> = {
  New: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-700",
  Picking:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-700",
  Delivering:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-700",
  Delivered:
    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-700",
};

export const ordersColumns: Column<Order>[] = [
  { key: "id", label: "Order ID" },
  { key: "customerName", label: "Customer Name" },
  {
    key: "status",
    label: "Status",
    render: (row) => (
      <span
        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
          statusStyles[row.status]
        }`}
      >
        {row.status}
      </span>
    ),
  },
  {
    key: "items",
    label: "Items",
    render: (row) => row.items.join(", "),
  },
  { key: "createdAt", label: "Created At" },
];
