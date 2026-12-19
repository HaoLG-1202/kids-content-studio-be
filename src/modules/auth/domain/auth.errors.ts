import {
  ConflictError,
  UnauthorizedError,
} from '../../../core/domain/errors/domain.error';

export class EmailAlreadyRegisteredError extends ConflictError {
  constructor() {
    super('Email is already registered');
  }
}

export class InvalidCredentialsError extends UnauthorizedError {
  constructor() {
    super('Invalid email or password');
  }
}
