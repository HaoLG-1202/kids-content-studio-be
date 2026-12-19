export abstract class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class ConflictError extends DomainError {}

export class UnauthorizedError extends DomainError {}

export class NotFoundError extends DomainError {}
