import type { INestApplication } from "@nestjs/common";
import { SwaggerModule } from "@nestjs/swagger";
import { getSwaggerConfig } from "src/auth/config/swagger.config";

export const setupSwagger = (app: INestApplication) => {
  const config = getSwaggerConfig();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup("/api-docs", app, document, {
    jsonDocumentUrl: "/api-docs-json.json",
    yamlDocumentUrl: "/api-docs-yaml.yaml",
  });
};
