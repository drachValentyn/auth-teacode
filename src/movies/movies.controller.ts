import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";

import { MovieDto } from "./dto/movie.dto";
import { MoviesService } from "./movies.service";

@Controller("movies")
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Get()
  async findAll() {
    return await this.moviesService.findAll();
  }

  @Post("create")
  async create(@Body() dto: MovieDto) {
    return await this.moviesService.create(dto);
  }

  @Put("update/:id")
  async update(@Param("id") id: string, @Body() dto: MovieDto) {
    return await this.moviesService.update(+id, dto);
  }

  @Get(":id")
  async findById(@Param("id") id: string) {
    return await this.moviesService.findById(+id);
  }

  @Delete("delete/:id")
  async delete(@Param("id") id: string) {
    return await this.moviesService.delete(+id);
  }
}
