
import { GenericTable } from "../../components/Table";
import { SearchFilter, DropdownFilter } from "../../components/filters";
import { ORDER_STATUSES } from "../../constants/orderStatuses";
import { useFetch } from "../../hooks";
import { getOrders } from "../../services";
import { ordersColumns } from "./ordersColumns";
import { useOrdersList } from "./useOrdersTable";
export function OrdersPage() {
  const { data, isLoading } = useFetch(getOrders);
  const Ordersdata = useOrdersList(data ?? []);

  return (
    <div className="min-h-screen bg-[var(--bg)] p-4 md:p-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        {/* Table */}
        <GenericTable
          columns={ordersColumns}
          data={Ordersdata.paginated}
          isLoading={isLoading || Ordersdata.isLoading}
          emptyMessage="No orders found"
          page={Ordersdata.page}
          totalPages={Ordersdata.totalPages}
          onPageChange={Ordersdata.setPage}
          title="Orders"
          count={Ordersdata.count}
        >
          <SearchFilter
            placeholder="Search by name or ID..."
            value={Ordersdata.filters.search}
            onChange={(v) => Ordersdata.setFilter("search", v)}
          />
          <DropdownFilter
            label="Status"
            options={ORDER_STATUSES}
            value={Ordersdata.filters.status}
            onChange={(v) => Ordersdata.setFilter("status", v)}
          />
        </GenericTable>
      </div>
    </div>
  );
}
