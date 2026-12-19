import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ConflictException,
  ExceptionFilter,
  HttpException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import type { Response } from 'express';
import {
  ConflictError,
  DomainError,
  NotFoundError,
  UnauthorizedError,
} from '../../domain/errors/domain.error';

@Catch(DomainError)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const httpException = this.toHttpException(exception);

    response
      .status(httpException.getStatus())
      .json(httpException.getResponse());
  }

  private toHttpException(exception: DomainError): HttpException {
    if (exception instanceof ConflictError) {
      return new ConflictException(exception.message);
    }
    if (exception instanceof UnauthorizedError) {
      return new UnauthorizedException(exception.message);
    }
    if (exception instanceof NotFoundError) {
      return new NotFoundException(exception.message);
    }
    return new BadRequestException(exception.message);
  }
}
