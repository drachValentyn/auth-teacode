import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  UseGuards,
  UseInterceptors,
  UsePipes,
} from "@nestjs/common";
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { UserAgent } from "src/common/decorators/user-agent.decorator";
import { AuthGuard } from "src/common/guards/auth.guard";
import { ResponseInterceptor } from "src/common/interceptors/response.interceptor";
import { StringToLowercasePipe } from "src/common/pipes/string-to-lowercase.pipe";

import { MovieDto } from "./dto/create-movie.dto";
import { MovieResponseDto } from "./dto/movie.dto";
import { MoviesService } from "./movies.service";

@ApiTags("Movies")
@Controller("movies")
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @ApiOperation({
    summary: "Get all movies",
    description: "Retrieve a list of all movies",
  })
  @ApiOkResponse({
    description: "A list of all movies",
    type: [MovieResponseDto],
  })
  @Get()
  async findAll(@UserAgent() userAgent: string) {
    // Example of using a custom decorator to get the user agent
    return await this.moviesService.findAll();
  }

  @ApiOperation({
    summary: "Get movie by ID",
    description: "Retrieve a movie by its ID",
  })
  @ApiParam({
    name: "id",
    description: "The ID of the movie to retrieve",
    type: String,
  })
  @ApiOkResponse({
    description: "The requested movie",
    type: MovieResponseDto,
  })
  @ApiNotFoundResponse({ description: "Movie not found" })
  @Get(":id")
  async findById(@Param("id") id: string) {
    return await this.moviesService.findById(id);
  }

  @UsePipes(StringToLowercasePipe)
  @Post("create")
  async create(@Body() dto: MovieDto) {
    return await this.moviesService.create(dto);
  }

  @UseGuards(AuthGuard) // Apply the authentication guard to this route
  // @UseInterceptors(ResponseInterceptor) // Apply the response interceptor to this route
  @Put("update/:id")
  async update(@Param("id") id: string, @Body() dto: MovieDto) {
    return await this.moviesService.update(id, dto);
  }

  @Delete("delete/:id")
  async delete(@Param("id") id: string) {
    return await this.moviesService.delete(id);
  }
}
