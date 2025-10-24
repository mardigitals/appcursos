import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);

  // Habilita validación global de DTOs
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,        // elimina campos no declarados en DTO
    forbidNonWhitelisted: true, // lanza error si llegan campos extra
    transform: true,        // transforma tipos automáticamente (string -> number, etc)
  }));
}
bootstrap();
