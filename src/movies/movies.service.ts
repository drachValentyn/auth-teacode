import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm/repository/Repository.js";

import { MovieDto } from "./dto/create-movie.dto";
import { MovieEntity } from "./entities/movie.entity";

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(MovieEntity)
    private readonly movieRepository: Repository<MovieEntity>,
  ) {}

  async findAll(): Promise<MovieEntity[]> {
    return await this.movieRepository.find({
      // where: {
      //   isPublic: true,
      // },
      order: {
        createdAt: "DESC",
      },
    });
  }

  async findById(id: string): Promise<MovieEntity> {
    const movie = await this.movieRepository.findOne({ where: { id } });
    if (!movie) {
      throw new NotFoundException("Movie not found");
    }

    return movie;
  }

  async create(dto: MovieDto): Promise<MovieEntity> {
    const newMovie = this.movieRepository.create(dto);

    return await this.movieRepository.save(newMovie);
  }

  async update(id: string, dto: MovieDto): Promise<MovieEntity> {
    const movie = await this.findById(id);

    Object.assign(movie, dto);

    return await this.movieRepository.save(movie);
  }

  async delete(id: string): Promise<string> {
    const movie = await this.findById(id);
    await this.movieRepository.remove(movie);

    return movie.title;
  }
}
