import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for the frontend running on localhost:3000
  app.enableCors({
    origin: 'http://localhost:3000', // Allow requests from front-end (localhost:3000)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Allow specific HTTP methods
    allowedHeaders: 'Content-Type, Authorization', // Allow Content-Type and Authorization headers
    credentials: true, // Allow cookies and other credentials like JWT tokens
  });

  // Swagger setup with Bearer authorization
  const config = new DocumentBuilder()
    .setTitle('My API')
    .setDescription('API documentation for my NestJS application')
    .setVersion('1.0')
    .addTag('api')
    // Add Bearer token authorization to Swagger UI
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT', // Optional, if you're using JWT tokens
      },
      'Authorization', // This is the name for the security scheme
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT ?? 5000);
}

bootstrap();
