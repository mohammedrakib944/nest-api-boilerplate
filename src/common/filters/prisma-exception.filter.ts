import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';
import { Response } from 'express';
import {
  UniqueConstraintException,
  RecordNotFoundException,
  ForeignKeyConstraintException,
} from '../exceptions/prisma.exceptions';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    // Map Prisma error to custom exception
    const mappedException = this.mapException(exception);

    const status = mappedException.getStatus();
    const exceptionResponse = mappedException.getResponse();

    return response.status(status).json({
      statusCode: status,
      message:
        typeof exceptionResponse === 'string'
          ? exceptionResponse
          : (exceptionResponse as any).message,
      timestamp: new Date().toISOString(),
      error: mappedException.name,
    });
  }

  private mapException(
    exception: Prisma.PrismaClientKnownRequestError,
  ): HttpException {
    switch (exception.code) {
      case 'P2002':
        return new UniqueConstraintException(exception);
      case 'P2025':
        return new RecordNotFoundException(exception);
      case 'P2003':
        return new ForeignKeyConstraintException(exception);
      default:
        return new HttpException(
          exception.message ?? 'Database error!',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
    }
  }
}
