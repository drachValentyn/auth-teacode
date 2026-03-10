import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Movie, MoviePoster, Prisma } from "generated/prisma/client";
import { PrismaService } from "src/prisma/prisma.service";
import { Repository } from "typeorm/repository/Repository.js";

import { MovieDto } from "./dto/create-movie.dto";
import { MovieEntity } from "./entities/movie.entity";

@Injectable()
export class MoviesService {
  constructor(private readonly prismaService: PrismaService) {}

  async findAll(): Promise<Movie[]> {
    return await this.prismaService.movie.findMany({
      where: {
        isPublic: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id: string): Promise<Movie> {
    const movie = await this.prismaService.movie.findUnique({
      where: {
        id,
      }
    });

    if (!movie || !movie.isAvailable) {
      throw new NotFoundException("Movie not found");
    }

    return movie;
  }

  async create(dto: MovieDto): Promise<Movie> {
    const { title, description, rating, posterUrl, releaseYear, actorsIds } =
      dto;

    const actors = await this.prismaService.actor.findMany({
      where: {
        id: { in: actorsIds },
      },
    });

    if (!actors || !actors.length) {
      throw new NotFoundException("One or more actors not found");
    }

    const movie = await this.prismaService.movie.create({
      data: {
        title,
        releaseYear,
        description,
        rating,
        poster: posterUrl
          ? {
              create: {
                url: posterUrl,
              },
            }
          : undefined,
        actors: {
          connect: actors.map(actor => ({ id: actor.id })),
        },
      },
    });

    return movie;
  }

  async update(id: string, dto: MovieDto): Promise<Movie> {
    const movie = await this.findById(id);

    return await this.prismaService.movie.update({
      where: {
        id: movie.id,
      },
      data: {
        ...dto,
      },
    });
  }

  async delete(id: string): Promise<string> {
    const movie = await this.findById(id);
    await this.prismaService.movie.delete({ where: { id } });

    return movie.title;
  }
}
