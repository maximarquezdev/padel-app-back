import { UserRepository } from '../../repository/src/user.repository';
import { CreateUserInModel } from '../../contract/src/in/create-user-in.model';
import { UserOut } from '../../contract/src/out/user-out.model';

export class CreateUserUC {
  private static instance: CreateUserUC;

  async exec(
    repository: UserRepository,
    body: CreateUserInModel,
  ): Promise<UserOut> {
    return repository.createUser(body);
  }

  static getInstance(): CreateUserUC {
    if (this.instance == null) return new CreateUserUC();
    return this.instance;
  }
}
