import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  MaxLength,
  IsEnum,
} from 'class-validator';

export class CreateUserDto {
  @IsOptional()
  @IsEnum(['user', 'admin'])
  role?: string;

  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  password: string;
  
  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  confirmPassword: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(10)
  phone_number: string;

  @IsOptional()
  @IsString()
  profile_picture?: string;

  @IsOptional()
  @IsString()
  preferred_branch?: string;

  @IsOptional()
  @IsString()
  preferred_language?: string;
}
