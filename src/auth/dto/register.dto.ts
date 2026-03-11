import { ApiProperty } from "@nestjs/swagger";
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
} from "class-validator";

export class RegisterRequest {
  @ApiProperty({
    description: "Displayed name",
    example: "John Doe",
  })
  @IsString({ message: "Name must be a string" })
  @IsNotEmpty()
  @MaxLength(50, { message: "Name must be no more 50 symbols" })
  name: string;

  @ApiProperty({
    description: "Displayed email",
    example: "johndow@mail.com",
  })
  @IsString({ message: "Email must be a string" })
  @IsNotEmpty()
  @IsEmail({}, { message: "Incorrect email format" })
  email: string;

  @ApiProperty({
    description: "Password form account",
    example: "1234656pass",
    minLength: 6,
    maxLength: 128,
  })
  @IsString({ message: "Password must be a string" })
  @IsNotEmpty()
  @Length(6, 120, {
    message:
      "Password must contain more than 6 characters, but no more than 120",
  })
  password: string;
}
