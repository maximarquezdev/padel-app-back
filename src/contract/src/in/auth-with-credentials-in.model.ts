import { IsNotEmpty, IsString } from 'class-validator';

export class AuthWithCredentialsInModel {
  @IsNotEmpty()
  @IsString()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}
