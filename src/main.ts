import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS 설정 - 프론트엔드와 통신을 위해 필요
  app.enableCors({
    origin: 'http://localhost:3000', // Next.js 개발 서버
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3001);
  console.log(`Application is running on: http://localhost:3001`);
  console.log('DB URL =>', process.env.DATABASE_URL);
}
bootstrap();
