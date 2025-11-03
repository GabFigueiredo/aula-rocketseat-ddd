import { Entity } from "../../core/entities/entity.js";
import type { UniqueEntityID } from "../../core/entities/unique-entity-id.js";
import type { Optional } from "../../core/types/optional.js";

export interface OrderProps {
  product_id: UniqueEntityID;
  client_id: UniqueEntityID;
  quantity: number;
  price: number;
  created_at: Date;
}

export class Order extends Entity<OrderProps> {
  get quantity(): number {
    return this.props.quantity;
  }

  get price(): number {
    return this.props.price;
  }

  static create(
    props: Optional<OrderProps, "created_at">,
    id?: UniqueEntityID
  ) {
    const order = new Order({ ...props, created_at: new Date() }, id);
    return order;
  }
}
