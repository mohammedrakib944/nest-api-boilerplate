import {
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';

export class UniqueConstraintException extends ConflictException {
  constructor(exception: Prisma.PrismaClientKnownRequestError) {
    const meta = exception.meta;

    // Prisma can return target as array or string depending on version
    let fields: string = 'Field';

    if (meta?.target) {
      if (Array.isArray(meta.target)) {
        fields = meta.target.join(', ');
      } else if (typeof meta.target === 'string') {
        fields = meta.target;
      }
    } else if (meta?.field_name) {
      fields = meta.field_name as string;
    } else if (meta?.modelName) {
      fields = meta.modelName as string;
    }

    super(`${fields} already exists!`);
  }
}

export class RecordNotFoundException extends NotFoundException {
  constructor(exception: Prisma.PrismaClientKnownRequestError) {
    const model =
      exception.meta?.modelName ?? exception.meta?.cause ?? 'Record';
    super(`${model} not found!`);
  }
}

export class ForeignKeyConstraintException extends BadRequestException {
  constructor(exception: Prisma.PrismaClientKnownRequestError) {
    const field =
      exception.meta?.field_name ?? exception.meta?.target ?? 'Related record';
    super(`${field} does not exist!`);
  }
}
