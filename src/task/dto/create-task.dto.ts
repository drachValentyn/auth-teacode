import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from "class-validator";

import { StartsWith } from "../decorators/starts-with.decorator";

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 20)
  @StartsWith("Task", { message: "Title must start with 'Task'" })
  title!: string;

  @IsString({ message: "Description must be a string" })
  @IsOptional()
  description!: string;

  @IsInt({ message: "Priority must be an integer" })
  @IsOptional()
  @IsPositive({ message: "Priority must be a positive integer" })
  priority!: number;
}
