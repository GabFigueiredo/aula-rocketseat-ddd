import type { Optional } from "../../../core/types/optional.js";
import type { Client } from "../../entities/client.js";
import { Order } from "../../entities/order.js";
import { Product } from "../../entities/product.js";
import {
  StockMovement,
  type StockMovementProps,
} from "../../entities/StockMovement.js";
import type { OrderRepository } from "../../repositories/order-repository.js";

export class BuyProductUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(Product: Product, Client: Client, quantity: number) {
    const orderProps = {
      product_id: Product.id,
      client_id: Client.id,
      quantity: quantity,
      price: quantity * Product.price,
    };

    Product.quantity -= quantity;

    const newOrder = Order.create(orderProps);
    this.orderRepository.create(newOrder);

    this.createBuyStockMovement(Product, newOrder);

    return newOrder;
  }

  createBuyStockMovement(product: Product, order: Order, observation?: string) {
    const stockMovementProps: Optional<StockMovementProps, "created_at"> = {
      product_id: product.id,
      origin_id: order.id,
      quantity_before: (product.quantity -= order.quantity),
      current_quantity: product.quantity,
      price_before: product.price,
      current_price: product.price,
      type: "sale",
      observation: observation ?? "",
    };

    StockMovement.create(stockMovementProps);

    // Depois salvaria no banco
  }
}
