import { Entity } from "../../core/entities/entity.js";
import { UniqueEntityID } from "../../core/entities/unique-entity-id.js";
import { type Optional } from "../../core/types/optional.js";

export interface ProductProps {
  name: string;
  min_quantity: number;
  quantity: number;
  size: string;
  color: string;
  price: number;
  created_at: Date;
  updated_at?: Date;
}

export class Product extends Entity<ProductProps> {
  static create(
    props: Optional<ProductProps, "created_at">,
    id?: UniqueEntityID
  ) {
    const product = new Product(
      {
        ...props,
        created_at: new Date(),
      },
      id
    );

    return product;
  }

  get name(): string {
    return this.props.name;
  }

  get quantity(): number {
    return this.props.quantity;
  }

  get color(): string {
    return this.props.color;
  }

  get price(): number {
    return this.props.price;
  }

  set name(name: string) {
    this.props.name = name;
    this.touch();
  }

  set quantity(quantity: number) {
    this.props.quantity = quantity;
    this.touch();
  }

  set size(size: string) {
    this.props.size = size;
    this.touch();
  }

  set color(color: string) {
    this.props.color = color;
    this.touch();
  }

  set price(price: number) {
    this.props.price = price;
    this.touch();
  }

  private touch() {
    this.props.updated_at = new Date();
  }
}
