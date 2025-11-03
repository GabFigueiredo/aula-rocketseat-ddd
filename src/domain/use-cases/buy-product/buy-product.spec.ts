import { test, expect } from "vitest";
import { BuyProductUseCase } from "./buy-product.js";
import type { OrderRepository } from "../../repositories/order-repository.js";
import { Product, type ProductProps } from "../../entities/product.js";
import type { Optional } from "../../../core/types/optional.js";
import { Client } from "../../entities/client.js";
import type { Order } from "../../entities/order.js";

const fakeOrderRepository: OrderRepository = {
  create: async (order: Order) => {
    return;
  },
};

test("Buy a product", async () => {
  const buyProduct = new BuyProductUseCase(fakeOrderRepository);

  const productProps: Optional<ProductProps, "created_at"> = {
    name: "Mouse",
    color: "Preto",
    price: 242.2,
    size: "Pequeno",
    min_quantity: 10,
    quantity: 30,
  };
  const product = Product.create(productProps);

  const client = Client.create({
    name: "Gab",
    email: "gab@gab.com",
    phone: "123",
  });

  const order = await buyProduct.execute(product, client, 2);

  expect(order.quantity).toEqual(2);
});
