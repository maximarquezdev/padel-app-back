import { Inject } from '@nestjs/common';
import { GameService } from '../games.service';
import { GamesRepository } from 'src/repository/games.repository';
import { CreateGameIn } from 'src/contract/src/in/create-game-in.model';
import { GamesOut } from 'src/contract/src/out/games-out.model';
import { CreateGamesUC } from 'src/usecase/src/create-games.usecase';

export class GameServiceImpl implements GameService {
  private createGameUC: CreateGamesUC;
  constructor(
    @Inject('GamesRepository')
    private readonly gamesRepository: GamesRepository,
  ) {
    this.createGameUC = CreateGamesUC.getInstance();
  }

  async createGame(id: string, body: CreateGameIn): Promise<GamesOut> {
    const game = await this.createGameUC.exec(this.gamesRepository, id, body);
    return game;
  }
}
