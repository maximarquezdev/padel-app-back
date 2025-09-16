import { CreateGameIn } from 'src/contract/src/in/create-game-in.model';
import { GamesOut } from 'src/contract/src/out/games-out.model';

export interface GamesRepository {
  createGame: (id: string, body: CreateGameIn) => Promise<GamesOut>;
}
