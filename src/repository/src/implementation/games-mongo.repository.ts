import { InjectModel } from '@nestjs/mongoose';
import { InjectEntityManager, InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'core/repository/mongo/common';
import { PostgresRepository } from 'core/repository/posgresql/common';
import { Model, Types } from 'mongoose';
import { CreateGameIn } from 'src/contract/src/in/create-game-in.model';
import { GamesOut } from 'src/contract/src/out/games-out.model';
import { Games } from 'src/entity/src/schema/games.schema';
import { User } from 'src/entity/src/schema/user.schema';
import { GamesRepository } from 'src/repository/games.repository';
import { EntityManager, Repository } from 'typeorm';

export class GamesMongoRepository implements GamesRepository {
  private readonly repo: Repository<Games>;
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
    private readonly posgresRepository: PostgresRepository,
  ) {
    this.repo = this.entityManager.getRepository(Games);
  }

  async createGame(id: string, body: CreateGameIn): Promise<GamesOut> {
    const user = await this.entityManager.findOne(User, {
      where: { id },
    });

    // 2️⃣ Crear el juego con usuario asignado
    const game: Games = this.repo.create({
      ...body,
      users: [user], // aquí se asigna la relación
    });

    // 3️⃣ Guardar en la DB
    await this.repo.save(game);
    return this.parseGames(game);
  }

  private parseGames(game: Games): GamesOut {
    return {
      id: game.id.toString(),
      gameType: game.gameType,
      date: game.date,
      timeStart: game.timeStart,
      timeEnd: game.timeEnd,
      price: game.price,
      city: game.city,
      address: game.address,
      private: game.private,
      description: game.description,
    };
  }
}
