import shortUUID from "short-uuid";

export class UniqueEntityID {
  private value: string;

  constructor(value?: string, type?: string) {
    this.value = value ?? `${type}#${shortUUID()}`;
  }
}
