import {
  type MiddlewareConsumer,
  Module,
  type NestModule,
} from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { ActorModule } from "./actor/actor.module";
// import { TypeOrmModule } from "@nestjs/typeorm";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { LoggerMiddleware } from "./common/middlewares/logger.middleware";
// import { getTypeOrmConfig } from "./config/typeorm.config";
import { MoviesModule } from "./movies/movies.module";
import { PrismaModule } from "./prisma/prisma.module";
import { ReviewModule } from "./review/review.module";
import { TaskModule } from "./task/task.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ".env" }),
    // TypeOrmModule.forRootAsync({
    //   imports: [ConfigModule],
    //   inject: [ConfigService],
    //   useFactory: getTypeOrmConfig,
    // }),
    // TaskModule,
    MoviesModule,
    // ReviewModule,
    PrismaModule,
    ActorModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes("*"); // Apply the logger middleware to all routes
  }
}
