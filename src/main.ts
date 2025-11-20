/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configurar CORS para permitir peticiones desde el frontend
  app.enableCors({
    origin: true, // En producción, especifica los orígenes permitidos
    credentials: true,
  });

  // Añadir esta línea para configurar el prefijo global
  app.setGlobalPrefix('api');

  // Configuración para preservar el cuerpo raw para las solicitudes de webhook
  app.use(
    bodyParser.json({
      verify: (req: any, res, buf) => {
        if (req.originalUrl === '/api/payments/webhook') {
          req.rawBody = buf;
        }
        return true;
      },
    }),
  );

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );

  // Escuchar en todas las interfaces (0.0.0.0) para permitir conexiones desde otros dispositivos
  await app.listen(3000, '0.0.0.0');
}
bootstrap();
