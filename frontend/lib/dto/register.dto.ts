import { IsEmail, IsNotEmpty, Matches, MinLength } from "class-validator";

import { Match } from "./match.decorator";

export class RegisterDto {
  // Name validation
  @IsNotEmpty({ message: "Please enter your name." })
  name: string = "";

  
  // Email validation
  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  // Nepali mobile number validation
  @Matches(/^(?:\+977)?9[678][0-9]{8}$/, {
    message: "Enter a valid Nepali mobile number.",
  })
  @IsNotEmpty({ message: "Please enter your mobile number." })
  mobile = "";

  // Password validation
  @IsNotEmpty({ message: "Please enter your password." })
  @MinLength(8, {
    message: "Password must contain at least 8 characters.",
  })
  password = "";

  // Confirm password validation
  @IsNotEmpty({ message: "Please confirm your password." })
  @Match("password", {
    message: "Passwords do not match.",
  })
  confirmPassword = "";
}
