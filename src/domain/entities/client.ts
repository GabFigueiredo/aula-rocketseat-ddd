import { Entity } from "../../core/entities/entity.js";

interface ClientProps {
  name: string;
  email: string;
  phone: string;
}

export class Client extends Entity<ClientProps> {
  static create(clientProps: ClientProps) {
    return new Client(clientProps);
  }
}
