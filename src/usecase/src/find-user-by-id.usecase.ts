import { UserRepository } from '../../repository/src/user.repository';
import { UserOut } from '../../contract/src/out/user-out.model';

export class FindUserByIdUC {
  private static instance: FindUserByIdUC;

  async exec(repository: UserRepository, id: string): Promise<UserOut> {
    return repository.findUserById(id);
  }

  static getInstance(): FindUserByIdUC {
    if (this.instance == null) return new FindUserByIdUC();
    return this.instance;
  }
}
