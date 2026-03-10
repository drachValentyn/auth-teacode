import { ApiProperty } from "@nestjs/swagger";
import {
  IsDecimal,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  Min,
} from "class-validator";

export class MovieResponseDto {
  @ApiProperty({
    description: "The unique identifier of the movie",
    example: "123e4567-e89b-12d3-a456-426614174000",
    type: String,
  })
  id: string;

  @ApiProperty({
    description: "The title of the movie",
    example: "Inception",
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  description: string;

  @IsDecimal()
  rating: number;

  @ApiProperty({
    description: "The release year of the movie",
    example: 2010,
    type: Number,
  })
  @IsNotEmpty()
  @IsInt()
  @Min(1888)
  @Max(new Date().getFullYear())
  releaseYear: number;

  @ApiProperty({
    description: "Url of the movie poster",
    example: "https://example.com/poster.jpg",
    type: String,
  })
  posterUrl?: string;

  @ApiProperty({
    description: "List of actors in the movie",
    example: ["123466-sds5-sdsd", "123466-sds5-sdsd"],
    type: [String],
  })
  actorsIds: string[];
}
