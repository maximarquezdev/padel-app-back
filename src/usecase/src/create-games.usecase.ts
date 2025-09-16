import { GamesRepository } from 'src/repository/games.repository';
import { CreateGameIn } from 'src/contract/src/in/create-game-in.model';
import { GamesOut } from 'src/contract/src/out/games-out.model';

export class CreateGamesUC {
  private static instance: CreateGamesUC;

  async exec(
    repository: GamesRepository,
    id: string,
    body: CreateGameIn,
  ): Promise<GamesOut> {
    return repository.createGame(id, body);
  }

  static getInstance(): CreateGamesUC {
    if (this.instance == null) return new CreateGamesUC();
    return this.instance;
  }
}
