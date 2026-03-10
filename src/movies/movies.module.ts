import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { MovieEntity } from "./entities/movie.entity";
import { MoviesController } from "./movies.controller";
import { MoviesService } from "./movies.service";

@Module({
  controllers: [MoviesController],
  providers: [MoviesService],
})
export class MoviesModule {}
