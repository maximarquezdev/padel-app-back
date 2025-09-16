import {
  IsEmail,
  IsOptional,
  IsNotEmpty,
  IsString,
  IsNumber,
  IsUrl,
  MinLength,
} from 'class-validator';

export class CreateUserInModel {
  @IsNotEmpty()
  @IsNotEmpty({ message: 'El email es obligatorio.' })
  email: string;

  @IsNotEmpty()
  @IsString({ message: 'El nombre debe ser una cadena de texto.' })
  firstName: string;

  @IsNotEmpty()
  @IsString({ message: 'El apellido debe ser una cadena de texto.' })
  lastName: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres.' })
  password?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString({ message: 'La ciudad debe ser una cadena de texto.' })
  city?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  @IsUrl({}, { message: 'El avatar debe ser una URL válida.' })
  avatar?: string;

  @IsOptional()
  @IsString()
  googleId?: string;
  activationHash?: string;
}
