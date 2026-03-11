import { DocumentBuilder } from "@nestjs/swagger";

export function getSwaggerConfig() {
  return new DocumentBuilder()
    .setTitle("Auth Nest API")
    .setDescription("API documentation for Auth Nest")
    .setVersion("1.0")
    .addBearerAuth()
    .build();
}
