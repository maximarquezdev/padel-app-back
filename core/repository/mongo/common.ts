import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Module,
} from '@nestjs/common';
import { Connection, Model, Types, ClientSession, UpdateQuery } from 'mongoose';

@Module({
  exports: [MongoRepository],
})
export class MongoRepository {
  async findOne<T, LeanT>(
    Model: Model<T>,
    filter: Record<string, any>,
    lean = true,
    validateEmpty = true,
    session: ClientSession | null = null,
    sort: Record<string, any> = null,
  ): Promise<T | LeanT | null> {
    try {
      if (filter._id) filter._id = new Types.ObjectId(filter._id);
    } catch (e) {
      throw new BadRequestException('Invalid Id');
    }
    const request = Model.findOne(filter);
    if (sort) request.sort(sort);
    if (session) request.session(session);
    if (lean) request.lean();
    else request.exec();

    const document = await request.exec();
    if (validateEmpty && !document)
      throw new HttpException(
        'Precondition_failed',
        HttpStatus.PRECONDITION_FAILED,
      );
    if (!document) return null;
    if (lean) return document as LeanT;
    return document as T;
  }

  async findOneById<T, LeanT>(
    Model: Model<T>,
    _id: string,
    lean = true,
    validateEmpty = false,
    session: ClientSession | null = null,
  ): Promise<T | LeanT | null> {
    return this.findOne<T, LeanT>(
      Model,
      {
        _id,
      },
      lean,
      validateEmpty,
      session,
    );
  }

  async findOneByEmail<T, LeanT>(
    Model: Model<T>,
    email: string,
    lean = true,
    validateEmpty = false,
    session: ClientSession | null = null,
  ): Promise<T | LeanT | null> {
    return this.findOne<T, LeanT>(
      Model,
      {
        email,
      },
      lean,
      validateEmpty,
      session,
    );
  }

  async findOneByCode<T, LeanT>(
    Model: Model<T>,
    code: string,
    lean = true,
    validateEmpty = true,
    session: ClientSession | null = null,
  ): Promise<T | LeanT | null> {
    return this.findOne<T, LeanT>(
      Model,
      {
        code,
      },
      lean,
      validateEmpty,
      session,
    );
  }

  async updateOneById<T>(
    Model: Model<T>,
    uid: string,
    document: UpdateQuery<T>,
    session: ClientSession | null = null,
  ): Promise<T> {
    const updateRequest = Model.updateOne(
      { _id: new Types.ObjectId(uid) },
      { ...document },
    );
    if (session) updateRequest.session(session);
    await updateRequest.exec();

    const findRequest = Model.findById(new Types.ObjectId(uid));
    if (session) findRequest.session(session);
    findRequest.lean();
    return findRequest.exec() as Promise<T>;
  }

  async updateMany<T>(
    Model: Model<T>,
    filter: Record<string, any>,
    document: UpdateQuery<T>,
    returnDocs = false,
    session: ClientSession | null = null,
  ): Promise<any> {
    const updateRequest = Model.updateMany(filter, document);
    if (session) updateRequest.session(session);
    const result = await updateRequest.exec();

    if (returnDocs && result.modifiedCount > 0) {
      const findRequest = Model.find(filter);
      if (session) findRequest.session(session);
      findRequest.lean();
      return findRequest.exec();
    }

    return result;
  }

  async upsertOne<T>(
    Model: Model<T>,
    filter: Record<string, any>,
    document: UpdateQuery<T>,
    session: ClientSession | null = null,
  ): Promise<T> {
    const upsertRequest = Model.updateOne(
      filter,
      { ...document },
      { upsert: true },
    );
    if (session) upsertRequest.session(session);
    await upsertRequest.exec();

    const findRequest = Model.findOne(filter);
    if (session) findRequest.session(session);
    findRequest.lean();
    return findRequest.exec() as Promise<T>;
  }

  async insertMany<T>(
    Model: Model<T>,
    documents: Record<any, any>[],
    session: ClientSession | null = null,
  ): Promise<any> {
    return Model.insertMany(documents, { session });
  }

  async upsertOneById<T>(
    Model: Model<T>,
    uid: string,
    document: UpdateQuery<T>,
    session: ClientSession | null = null,
  ): Promise<T> {
    return this.upsertOne(
      Model,
      { _id: new Types.ObjectId(uid) },
      document,
      session,
    );
  }

  async upsertOneByCode<T>(
    Model: Model<T>,
    code: string,
    document: UpdateQuery<T>,
    session: ClientSession | null = null,
  ): Promise<T> {
    return this.upsertOne(Model, { code }, document, session);
  }

  async deleteOne<T>(
    Model: Model<T>,
    filter: Record<string, any>,
    session: ClientSession | null = null,
    validateDeleted = true,
  ): Promise<boolean> {
    if (filter._id) filter._id = new Types.ObjectId(filter._id);

    const request = Model.findOne(filter);
    if (session) request.session(session);
    const document = await request.exec();

    if (validateDeleted && !document)
      throw new HttpException(
        'Precondition_failed',
        HttpStatus.PRECONDITION_FAILED,
      );

    if (document) await document.deleteOne();
    return true;
  }

  async deleteMany<T>(
    Model: Model<T>,
    match: Record<string, any>,
    session: ClientSession | null = null,
  ) {
    const deleteRequest = Model.deleteMany(match);
    if (session) deleteRequest.session(session);
    return deleteRequest.exec();
  }

  async findAll<T>(
    Model: Model<T>,
    match: Record<string, any>,
    page = 1,
    limit: number | null = 15,
    sort: Record<string, any> = {},
    lookupOptions: any[] | null = null,
    projectOptions: Record<string, any> | null = null,
  ): Promise<{ objects: T[]; total?: number }> {
    const aggregatePipeline: any[] = [];
    let total = undefined;

    if (lookupOptions) lookupOptions.forEach((a) => aggregatePipeline.push(a));
    if (projectOptions) aggregatePipeline.push(projectOptions);

    if (!Object.keys(sort).length) sort = { updatedAt: -1 };

    if (Object.keys(match).length) {
      aggregatePipeline.push({ $match: { ...match } });
    }

    const countPipeline = [...aggregatePipeline];

    if (page >= 1) {
      countPipeline.push({ $count: 'total' });
      const totals = await Model.aggregate(countPipeline).exec();
      if (totals.length) total = totals[0].total;
    }

    if (Object.keys(sort).length) {
      aggregatePipeline.push({ $sort: sort });
    }

    if (limit) {
      const skip = (page - 1) * limit;
      aggregatePipeline.push({ $skip: skip });
      aggregatePipeline.push({ $limit: +limit });
    }

    const objects = await Model.aggregate(aggregatePipeline).exec();

    return { objects, total };
  }

  handleConnectionErrors(connection: Connection): void {
    ['disconnected', 'close', 'error'].forEach(function (name) {
      connection.on(name, (err) => {
        console.log(`Error in database connection - ${err}`);
        if (process.env.RESTART_MONGO_IN_EXEPTION) process.exit(1);
      });
    });
  }

  count<T>(Model: Model<T>, match: Record<string, any>): Promise<number> {
    return Model.countDocuments(match).exec();
  }

  async findOneWithDeleted<T, LeanT>(
    Model: any,
    filter: Record<string, any>,
    lean = true,
    validateEmpty = true,
    session: ClientSession | null = null,
  ): Promise<T | LeanT | null> {
    try {
      if (filter._id) filter._id = new Types.ObjectId(filter._id);
    } catch (e) {
      throw new BadRequestException('Invalid Id');
    }
    const request = Model.findOne(filter).withDeleted();
    if (session) request.session(session);
    if (lean) request.lean();

    const document = await request.exec();

    if (validateEmpty && !document)
      throw new HttpException(
        'Precondition_failed',
        HttpStatus.PRECONDITION_FAILED,
      );
    if (!document) return null;

    if (lean) return document as LeanT; // Mongoose retorna un objeto plano si se usa .lean()
    return document as T;
  }
}
