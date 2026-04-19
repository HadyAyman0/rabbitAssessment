import { mockOrders } from "../data/data";
import type { Order } from "../types/types/orders.types";


export async function getOrders(): Promise<Order[]> {
  return mockOrders;
}
