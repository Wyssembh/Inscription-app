import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
  }));

  const config = new DocumentBuilder()
    .setTitle('API d\'Inscription Étudiant')
    .setVersion('1.0.0')
    .setContact('Support', 'https://github.com', 'support@example.com')
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .addServer('http://localhost:3000', 'Développement')
    .addTag('Etudiants', 'Gestion des étudiants')
    .addTag('Cours', 'Gestion des cours')
    .addTag('Inscriptions', 'Gestion des inscriptions et QueryBuilder')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'list',
      filter: true,
      showRequestHeaders: true,
      displayOperationId: false,
      displayRequestDuration: true,
      deepLinking: true,
      tagsSorter: 'alpha',
      tryItOutEnabled: true,
    },
  });

  await app.listen(process.env.PORT ?? 3000, () => {
    console.log(`Serveur démarré sur: http://localhost:3000`);
  });
}
await bootstrap();
