import { Entity } from "../../core/entities/entity.js";
import type { UniqueEntityID } from "../../core/entities/unique-entity-id.js";
import type { Optional } from "../../core/types/optional.js";

export interface StockMovementProps {
  product_id: UniqueEntityID;
  origin_id?: UniqueEntityID;
  quantity_before: number;
  current_quantity: number;
  price_before: number;
  current_price: number;
  observation?: string;
  type: string;
  created_at: Date;
}

export class StockMovement extends Entity<StockMovementProps> {
  static create(
    props: Optional<StockMovementProps, "created_at">,
    id?: UniqueEntityID
  ) {
    const stockMovement = new StockMovement(
      { ...props, created_at: new Date() },
      id
    );

    return stockMovement;
  }
}
