import type { Order } from "../entities/order.js";

export interface OrderRepository {
  create(product: Order): Promise<void>;
}
