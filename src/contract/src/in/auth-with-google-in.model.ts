import { IsNotEmpty, IsString } from 'class-validator';

export class AuthWithGoogleInModel {
  @IsNotEmpty()
  @IsString({ message: 'El idToken debe ser una cadena de texto.' })
  idToken: string;
}
