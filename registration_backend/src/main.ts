import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);

    // Enable CORS for frontends
    app.enableCors({
      origin: [
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176", // Registration Frontend likely here
        "*", // Allow all for dev simplicity
      ],
      credentials: true,
    });

    // Global validation pipe
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.listen(5001);
    console.log("Registration Backend running on: http://localhost:5001");
  } catch (error) {
    console.error("Error starting the application:", error);
    process.exit(1);
  }
}
bootstrap();
