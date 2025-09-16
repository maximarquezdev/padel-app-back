import { UpdateUserByIdIn } from './../../../contract/src/in/update-user-by-id-in.model';
import { UserRepository } from '../user.repository';
import { Injectable } from '@nestjs/common';
import { User } from '../../../entity/src/schema/user.schema';
import { CreateUserInModel } from '../../../contract/src/in/create-user-in.model';
import { UserOut } from '../../../contract/src/out/user-out.model';
import { PostgresRepository } from 'core/repository/posgresql/common';
import { EntityManager, Repository } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';

@Injectable()
export class UserPostgresRepository implements UserRepository {
  private readonly repo: Repository<User>;
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
    private readonly posgresRepository: PostgresRepository,
  ) {
    this.repo = this.entityManager.getRepository(User);
  }

  async createUser(body: CreateUserInModel): Promise<UserOut> {
    const user = await this.posgresRepository.upsertOne<User>(
      this.repo,
      { email: body.email },
      body,
    );
    return this.parseUserOut(user);
  }

  async findUserByEmail(email: string): Promise<UserOut> {
    const user = await this.posgresRepository.findOne(
      this.repo,
      { email },
      false,
    );
    return this.parseUserOut(user);
  }

  async updateUserById(id: string, body: UpdateUserByIdIn): Promise<UserOut> {
    await this.posgresRepository.updateOneById(this.repo, id, body);
    const user = await this.repo.findOne({ where: { id } });
    return this.parseUserOut(user);
  }

  async findUserById(id: string): Promise<UserOut> {
    const user = await this.repo.findOne({ where: { id } });
    return this.parseUserOut(user);
  }

  private parseUserOut(user: User): UserOut {
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      status: user.status,
      emailVerified: user.emailVerified,
      city: user.city,
      phone: user.phone,
      googleId: user.googleId,
      avatar: user.avatar,
      password: user.password,
      activationHash: user.activationHash,
    };
  }
}
