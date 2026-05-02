import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CustomerDto {
  @IsEmail()
  @IsNotEmpty()
  readonly email: string;

  @IsString()
  @IsNotEmpty()
  readonly name: string;
}
