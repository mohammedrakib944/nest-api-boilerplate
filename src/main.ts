import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaExceptionFilter } from './common/filters/prisma-exception.filter';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(
    new GlobalExceptionFilter(), // 2️⃣ catches everything else
    new PrismaExceptionFilter(), // 1️⃣ catches Prisma errors first
  );

  await app.listen(process.env.PORT ?? 9000);
}
bootstrap();
