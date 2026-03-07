import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

import { AppModule } from "./app.module";
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter";
import { ResponseInterceptor } from "./common/interceptors/response.interceptor";
// import { AuthGuard } from "./common/guards/auth.guard";
import { MoviesModule } from "./movies/movies.module";
import { ReviewModule } from "./review/review.module";
import { TaskModule } from "./task/task.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new ResponseInterceptor()); // Apply the response interceptor globally
  app.useGlobalFilters(new AllExceptionsFilter()); // Apply the global exception filter
  // app.use(loggerMiddleware); // Apply the logger middleware globally
  // app.useGlobalGuards(new AuthGuard()); // Apply global guards if needed

  const config = new DocumentBuilder()
    .setTitle("Tea Coder Nest API")
    .setDescription("API documentation for Tea Coder Nest")
    .setVersion("1.0")
    .setContact(
      "Valentyn",
      "https://github.com/valentyn ",
      "valentyn@example.com",
    )
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    include: [MoviesModule, TaskModule, ReviewModule],
  });
  SwaggerModule.setup("/api-docs", app, document, {
    jsonDocumentUrl: "/api-docs-json.json",
    yamlDocumentUrl: "/api-docs-yaml.yaml",
  });

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
