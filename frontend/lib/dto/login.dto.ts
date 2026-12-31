import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginDto {
  @IsNotEmpty({ message: "Please enter your email address." })
  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  @IsNotEmpty({ message: "Please enter your password." })
  @MinLength(8, {
    message: "Password must contain at least 8 characters.",
  })
  password = "";
}