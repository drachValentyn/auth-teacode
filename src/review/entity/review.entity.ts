import { MovieEntity } from "src/movies/entities/movie.entity";
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

export enum Genre {
  ACTION = "action",
  COMEDY = "comedy",
  DRAMA = "drama",
  HORROR = "horror",
  SCI_FI = "sci-fi",
  ROMANCE = "romance",
  THRILLER = "thriller",
  FANTASY = "fantasy",
  ANIMATION = "animation",
  DOCUMENTARY = "documentary",
}

@Entity("reviews")
export class ReviewEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({
    type: "varchar",
    length: 100,
  })
  title: string;

  @Column({
    type: "text",
    nullable: true,
  })
  description: string;

  @Column({
    name: "release_year",
    type: "int",
  })
  releaseYear: number;

  @Column({ name: "movie_id", type: "uuid" })
  movieId: string;

  @ManyToOne(() => MovieEntity, movie => movie.reviews, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "movie_id" })
  movie: MovieEntity;

  @Column({
    type: "decimal",
    precision: 2,
    scale: 1,
    default: 0.0,
  })
  rating: number;

  @Column({
    type: "enum",
    enum: Genre,
    default: Genre.ACTION,
  })
  genre: Genre;

  @Column({ default: false })
  isPublic: boolean;

  @Column({
    name: "is_available",
    type: "boolean",
    default: true,
  })
  isAvailable: boolean;

  @CreateDateColumn({
    name: "created_at",
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: "updated_at",
  })
  updatedAt: Date;
}
