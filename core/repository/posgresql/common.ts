import { Injectable, NotFoundException } from '@nestjs/common';
import {
  Repository,
  FindOptionsWhere,
  DeepPartial,
  FindOptionsOrder,
  ObjectLiteral,
} from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';

@Injectable()
export class PostgresRepository {
  constructor() {}

  async findOne<T>(
    repo: Repository<T>,
    filter: FindOptionsWhere<T>,
    validateEmpty = true,
  ): Promise<T | null> {
    const entity = await repo.findOne({ where: filter });
    if (validateEmpty && !entity) throw new NotFoundException();
    return entity;
  }

  async findOneById<T extends { id: string }>(
    repo: Repository<T>,
    id: string,
    validateEmpty = true,
  ): Promise<T | null> {
    return this.findOne(repo, { id } as FindOptionsWhere<T>, validateEmpty);
  }

  async updateOneById<T extends { id: string }>(
    repo: Repository<T>,
    id: string,
    document: QueryDeepPartialEntity<T>,
  ): Promise<T> {
    await repo.update(id, document);
    const updated = await repo.findOne({
      where: { id } as FindOptionsWhere<T>,
    });
    if (!updated) throw new NotFoundException();
    return updated;
  }

  async upsertOne<T extends ObjectLiteral>(
    repo: Repository<T>,
    filter: FindOptionsWhere<T>,
    document: QueryDeepPartialEntity<T>,
  ): Promise<T> {
    let entity = await repo.findOne({ where: filter });

    if (entity) {
      await repo.update((entity as any).id, document);
      entity = await repo.findOne({
        where: { id: (entity as any).id } as FindOptionsWhere<T>,
      });
    } else {
      entity = repo.create(document as DeepPartial<T>);
      await repo.save(entity);
    }

    return entity!;
  }

  async insertMany<T>(
    repo: Repository<T>,
    documents: DeepPartial<T>[],
  ): Promise<T[]> {
    const entities = repo.create(documents);
    return repo.save(entities);
  }

  async deleteOne<T>(
    repo: Repository<T>,
    filter: FindOptionsWhere<T>,
    validateDeleted = true,
  ): Promise<boolean> {
    const entity = await repo.findOne({ where: filter });
    if (validateDeleted && !entity) throw new NotFoundException();
    if (entity) await repo.softRemove(entity as any);
    return true;
  }

  async count<T>(
    repo: Repository<T>,
    filter: FindOptionsWhere<T>,
  ): Promise<number> {
    return repo.count({ where: filter });
  }

  async findAll<T>(
    repo: Repository<T>,
    filter: FindOptionsWhere<T> = {} as FindOptionsWhere<T>,
    page = 1,
    limit: number | null = 15,
    sort: FindOptionsOrder<T> = {
      updatedAt: 'DESC',
    } as unknown as FindOptionsOrder<T>,
  ): Promise<{ objects: T[]; total: number }> {
    const [objects, total] = await repo.findAndCount({
      where: filter,
      skip: (page - 1) * (limit || 15),
      take: limit || 15,
      order: sort,
    });

    return { objects, total };
  }
}
