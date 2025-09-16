import { IsNotEmpty, IsOptional } from 'class-validator';

export class CreateGameIn {
  @IsNotEmpty()
  gameType: string;

  @IsNotEmpty()
  date: Date;

  @IsNotEmpty()
  timeStart: Date;

  @IsNotEmpty()
  timeEnd: Date;

  @IsNotEmpty()
  price: string;

  @IsNotEmpty()
  city: string;

  @IsNotEmpty()
  address: string;

  @IsNotEmpty()
  private: boolean;

  @IsOptional()
  description?: string;

  userId?: string;
}
