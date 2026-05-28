import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

import { join } from 'path';

import express from 'express';

async function bootstrap() {

  const app =
    await NestFactory.create(AppModule);

  // ENABLE CORS
  app.enableCors({

    origin: "*",

    methods:
      "GET,HEAD,PUT,PATCH,POST,DELETE",

    credentials: true,
  });

  // STATIC UPLOAD FOLDER
  app.use(

    '/uploads',

    express.static(

      join(__dirname, '..', 'uploads'),
    ),
  );

  // START SERVER
  await app.listen(

    process.env.PORT ?? 3000,
  );

  console.log(

    `Server running on:
     http://localhost:3000`,
  );
}

bootstrap();
