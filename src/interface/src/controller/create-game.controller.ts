import {
  Body,
  Controller,
  HttpCode,
  Inject,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { GameService } from 'src/service/src/games.service';
import { CreateGameIn } from 'src/contract/src/in/create-game-in.model';
import { GamesOut } from 'src/contract/src/out/games-out.model';

@Controller('games')
export class CreateGameController {
  constructor(
    @Inject('GameService') private readonly gameService: GameService,
  ) {}

  @Post(':id')
  @HttpCode(201)
  async createUser(
    @Body() body: CreateGameIn,
    @Param('id') id: string,
  ): Promise<GamesOut> {
    const item = await this.gameService.createGame(id, body);
    return item;
  }
}
