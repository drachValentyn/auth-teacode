import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import {
  IsDecimal,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  Min,
} from "class-validator";

export class MovieDto {
  @ApiProperty({
    description: "The title of the movie",
    example: "Inception",
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  description?: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(5)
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
