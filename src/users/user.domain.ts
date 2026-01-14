import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UserDomain {
  @IsString({ message: 'Name must be a string' })
  @IsNotEmpty({ message: 'Name should not be empty' })
  @MaxLength(100, { message: 'Name is too long' })
  name: string;

  @IsString({ message: 'Email must be a string' })
  @IsEmail({}, { message: 'Email must be valid' })
  @IsNotEmpty({ message: 'Email should not be empty' })
  @MaxLength(100, { message: 'Email is too long' })
  email: string;

  @IsString({ message: 'Password must be a string' })
  @IsNotEmpty({ message: 'Password should not be empty' })
  @MaxLength(15, { message: 'Password is too long' })
  password: string;
}
